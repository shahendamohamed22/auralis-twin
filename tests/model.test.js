import test from "node:test";
import assert from "node:assert/strict";
import { generateSessions, ASSET_ID, historyTrace } from "../src/lib/data.js";
import {
  trainModel,
  scenario,
  evaluateCandidate,
  diagnose,
  nextRun,
} from "../src/lib/model.js";
const sessions = generateSessions();
const model = trainModel(sessions);
const inputs = {
  flow: 4.8,
  load: 3.2,
  ambient: 28,
  inlet: 29,
  temperature: 42.1,
};
test("generated history is reproducible and belongs to one identified car", () => {
  assert.deepEqual(sessions, generateSessions());
  assert.equal(sessions.length, 60);
  assert.ok(
    sessions.every((s) => s.assetId === ASSET_ID && s.source === "synthetic"),
  );
});
test("chronological full-session holdout has no training overlap", () => {
  assert.equal(model.trainingSessions.length, 42);
  assert.equal(model.testSessions.length, 18);
  assert.ok(
    model.trainingSessions.every((id) => !model.testSessions.includes(id)),
  );
  const dates = new Map(sessions.map((s) => [s.id, s.date]));
  assert.ok(
    dates.get(model.trainingSessions.at(-1)) < dates.get(model.testSessions[0]),
  );
});
test("fitted model actually beats persistence and supports a bounded trajectory", () => {
  assert.ok(model.passed);
  assert.ok(model.mae < model.baselineMae);
  assert.ok(model.coefficients[1] > 0.04 && model.coefficients[1] < 0.05);
  assert.equal(scenario(model, inputs).values.length, 31);
});
test("restoring flow lowers predicted temperature under equal conditions", () => {
  const base = scenario(model, { ...inputs, flow: 2.2 });
  const repair = scenario(model, inputs);
  assert.ok(repair.final < base.final);
  assert.equal(repair.values[0].temperature, base.values[0].temperature);
});
test("unsupported bounds, NaN and another asset cannot produce a prediction", () => {
  assert.throws(() => scenario(model, { ...inputs, flow: 100 }), /between/);
  assert.throws(() => scenario(model, { ...inputs, flow: NaN }), /between/);
  assert.throws(() => scenario(model, inputs, "OTHER-CAR"), /compatible/);
});
test("too few sessions or foreign-only records fail readiness", () => {
  assert.throws(() => trainModel(sessions.slice(0, 10)), /20 complete/);
  assert.throws(() => trainModel(generateSessions("OTHER-CAR")), /20 complete/);
});
test("bad candidates cannot replace an active model", () => {
  assert.equal(
    evaluateCandidate({ ...model, passed: false }, model).promote,
    false,
  );
  assert.equal(
    evaluateCandidate({ ...model, mae: model.mae * 1.2 }, model).promote,
    false,
  );
  assert.equal(
    evaluateCandidate({ ...model, assetId: "OTHER" }, model).promote,
    false,
  );
});
test("eligible new history creates a new traceable candidate", () => {
  const next = trainModel(generateSessions(ASSET_ID, 62), { version: 2 });
  assert.equal(next.sessions, 62);
  assert.equal(next.id, "AUR-001-v2");
  assert.notDeepEqual(next.coefficients, model.coefficients);
  assert.equal(next.assetId, model.assetId);
});
test("missing flow gives a sensor-quality diagnosis rather than a faulty pump claim", () => {
  const result = diagnose({ quality: false });
  assert.equal(result[0].id, "quality");
  assert.equal(result.length, 1);
});
test("replay includes an explicit data gap and independent lock state", () => {
  const t = historyTrace();
  assert.equal(t.filter((p) => p.gap).length, 2);
  assert.equal(t[24].locked, false);
  assert.equal(t[25].locked, true);
});
test("daily and weekly schedule intervals remain distinct", () => {
  const now = Date.parse("2026-11-11T00:00:00Z");
  assert.equal(Date.parse(nextRun("daily", now)) - now, 86400000);
  assert.equal(Date.parse(nextRun("weekly", now)) - now, 7 * 86400000);
});
test("automatic promotion compares both models on the identical new holdout", () => {
  const candidate = trainModel(generateSessions(ASSET_ID, 62), {
    version: 2,
    referenceModel: model,
  });
  assert.equal(candidate.referenceModelId, model.id);
  assert.ok(Number.isFinite(candidate.referenceMae));
  const decision = evaluateCandidate(candidate, model);
  assert.equal(
    decision.promote,
    candidate.passed && candidate.mae <= candidate.referenceMae * 1.05,
  );
});
