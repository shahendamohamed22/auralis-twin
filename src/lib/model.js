import { ASSET_ID, generateSessions } from "./data.js";
export const MODEL_VERSION = "thermal-v2";
const features = (p) => [
  1,
  p.load,
  p.flow * (p.temperature - p.inlet),
  p.temperature - p.ambient,
];
function solve(A, b) {
  const n = b.length,
    m = A.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < n; c++) {
    let max = c;
    for (let i = c + 1; i < n; i++)
      if (Math.abs(m[i][c]) > Math.abs(m[max][c])) max = i;
    [m[c], m[max]] = [m[max], m[c]];
    if (Math.abs(m[c][c]) < 1e-12)
      throw new Error("Insufficient independent conditions to fit a model.");
    const v = m[c][c];
    for (let j = c; j <= n; j++) m[c][j] /= v;
    for (let i = 0; i < n; i++)
      if (i !== c) {
        const f = m[i][c];
        for (let j = c; j <= n; j++) m[i][j] -= f * m[c][j];
      }
  }
  return m.map((r) => r[n]);
}
export function step(model, p) {
  return (
    p.temperature +
    features(p).reduce((a, x, i) => a + x * model.coefficients[i], 0)
  );
}
export function trainModel(
  sessions,
  { assetId = ASSET_ID, version = 1, referenceModel = null } = {},
) {
  const eligible = sessions
    .filter(
      (s) =>
        s.assetId === assetId &&
        s.configuration === "KIT-EV-01 / r2" &&
        s.source === "synthetic",
    )
    .sort((a, b) => a.date.localeCompare(b.date));
  if (eligible.length < 20)
    throw new Error("At least 20 complete sessions from this car are needed.");
  if (
    eligible.some((s) =>
      s.points.some((p) =>
        Object.values(p).some(
          (v) => typeof v === "number" && !Number.isFinite(v),
        ),
      ),
    )
  )
    throw new Error("Invalid sensor values in training data.");
  const train = eligible.slice(0, Math.floor(eligible.length * 0.7)),
    test = eligible.slice(Math.floor(eligible.length * 0.7));
  const A = Array.from({ length: 4 }, () => Array(4).fill(0)),
    b = Array(4).fill(0);
  for (const s of train)
    for (const p of s.points) {
      const x = features(p),
        y = p.next - p.temperature;
      for (let i = 0; i < 4; i++) {
        b[i] += x[i] * y;
        for (let j = 0; j < 4; j++) A[i][j] += x[i] * x[j];
      }
    }
  for (let i = 0; i < 4; i++) A[i][i] += 0.0001;
  const model = {
    id: `${assetId}-v${version}`,
    version,
    assetId,
    configuration: "KIT-EV-01 / r2",
    recipe: MODEL_VERSION,
    coefficients: solve(A, b),
    trainedAt: new Date().toISOString(),
    source: "synthetic",
    sessions: eligible.length,
    trainingSessions: train.map((s) => s.id),
    testSessions: test.map((s) => s.id),
    from: eligible[0].date,
    to: eligible.at(-1).date,
    validRange: {
      flow: [1.5, 6],
      load: [0.8, 4],
      ambient: [19, 34],
      inlet: [21, 40],
      temperature: [25, 60],
    },
    horizon: 5,
  };
  let err = 0,
    baseline = 0,
    n = 0;
  for (const s of test) {
    let t = s.points[0].temperature;
    const initial = t;
    for (let i = 0; i < 30; i++) {
      const p = s.points[i];
      t = step(model, { ...p, temperature: t });
      err += Math.abs(t - p.next);
      baseline += Math.abs(initial - p.next);
      n++;
    }
  }
  model.mae = err / n;
  model.baselineMae = baseline / n;
  if (referenceModel && referenceModel.assetId === assetId) {
    let referenceError = 0;
    for (const session of test) {
      let t = session.points[0].temperature;
      for (let i = 0; i < 30; i++) {
        const point = session.points[i];
        t = step(referenceModel, { ...point, temperature: t });
        referenceError += Math.abs(t - point.next);
      }
    }
    model.referenceModelId = referenceModel.id;
    model.referenceMae = referenceError / n;
  }
  model.passed = model.mae <= 2 && model.mae < model.baselineMae;
  model.reason = model.passed
    ? "Passed chronological holdout and baseline checks."
    : "Validation gate did not pass; keep the current model.";
  return model;
}
export function scenario(model, inputs, assetId = ASSET_ID) {
  if (
    !model ||
    model.assetId !== assetId ||
    model.configuration !== "KIT-EV-01 / r2"
  )
    throw new Error("No compatible model for this car.");
  for (const key of Object.keys(model.validRange)) {
    const v = inputs[key],
      r = model.validRange[key];
    if (!Number.isFinite(v) || v < r[0] || v > r[1])
      throw new Error(
        `${key} must be between ${r[0]} and ${r[1]}. This model cannot support that scenario.`,
      );
  }
  let t = inputs.temperature;
  const values = [{ minute: 0, temperature: t }];
  for (let k = 0; k < 30; k++) {
    t = step(model, { ...inputs, temperature: t });
    values.push({ minute: (k + 1) / 6, temperature: t });
  }
  return {
    values,
    final: t,
    peak: Math.max(...values.map((v) => v.temperature)),
    band: Math.max(0.25, model.mae * 2),
    bandLabel: "Illustrative error band; not calibrated probability",
  };
}
export function evaluateCandidate(candidate, champion) {
  if (!candidate.passed) return { promote: false, reason: candidate.reason };
  if (champion && candidate.assetId !== champion.assetId)
    return { promote: false, reason: "Different vehicle identity." };
  if (champion && candidate.referenceModelId !== champion.id)
    return {
      promote: false,
      reason: "No same-cohort champion comparison; retain for review.",
    };
  if (champion && candidate.mae > candidate.referenceMae * 1.05)
    return {
      promote: false,
      reason: "Candidate regressed more than the demo policy allows.",
    };
  return {
    promote: true,
    reason:
      "Within error limit, better than baseline, and no material regression.",
  };
}
export function diagnose({
  flow = 2.2,
  temperature = 42.1,
  quality = true,
} = {}) {
  if (!quality)
    return [
      {
        id: "quality",
        title: "Check the sensor first",
        likelihood: "Insufficient evidence",
        detail:
          "A missing or invalid signal cannot establish a component fault.",
        next: "Restore a valid flow reading before testing a cooling repair.",
      },
    ];
  if (flow < 3 && temperature > 38)
    return [
      {
        id: "restriction",
        title: "Restricted coolant flow",
        likelihood: "Supported by readings",
        detail:
          "Low measured flow accompanies a rise in temperature after the trip.",
        next: "Inspect the loop for a restriction or trapped air; confirm actual flow.",
        flow: 4.8,
      },
      {
        id: "pump",
        title: "Pump operating below expectation",
        likelihood: "Also possible",
        detail: "The same readings could be caused by reduced pump output.",
        next: "Check pump supply, command and measured delivery.",
        flow: 4,
      },
      {
        id: "sensor",
        title: "Flow sensor reading low",
        likelihood: "Needs an independent check",
        detail: "A biased sensor can resemble a hydraulic fault.",
        next: "Compare with a reference measurement before replacing parts.",
        flow: 2.2,
      },
    ];
  return [
    {
      id: "normal",
      title: "No cooling rule triggered",
      likelihood: "Within observed range",
      detail: "This rule found no persistent low-flow pattern.",
      next: "Continue monitoring; this does not rule out every fault.",
    },
  ];
}
export function createInitialModel() {
  return trainModel(generateSessions(), { version: 1 });
}
export function nextRun(cadence, from = Date.now()) {
  return new Date(
    from + (cadence === "daily" ? 1 : 7) * 86400000,
  ).toISOString();
}
