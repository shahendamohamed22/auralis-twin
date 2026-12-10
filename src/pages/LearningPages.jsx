import React, { useState, useMemo } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  RefreshCw,
  Check,
  Clock,
  ShieldCheck,
  Download,
  FlaskConical,
  History,
  RotateCcw,
  Settings2,
  Play,
  Save,
  Wind,
  Activity,
  Info,
  AlertTriangle,
  GitCompareArrows,
  Database,
  BrainCircuit,
  ChevronRight,
  Trash2,
} from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardHead,
  PageTitle,
  Stat,
  LineChart,
  Toggle,
  Empty,
  Steps,
} from "../components/UI.jsx";
import { ASSET_ID, trace, downloadFile } from "../lib/data.js";
import { scenario, diagnose, nextRun } from "../lib/model.js";
import VehicleView from "../components/VehicleView.jsx";
export function Workshop({ s, update, go, status }) {
  const causes = diagnose({
    quality: status.quality,
    flow: status.coolingIssue ? 2.2 : 4.8,
    temperature: 42.1,
  });
  return (
    <>
      <PageTitle
        eyebrow="MECHANIC WORKSPACE · OLIVE / AUR-001"
        title="Follow the evidence."
        description="Move from a plausible explanation to a testable repair scenario."
        action={<Badge tone="neutral">Generated diagnostic case</Badge>}
      />
      <div className="two-grid">
        <Card>
          <CardHead title="What changed?" kicker="CASE C-001 · COOLING" />
          <div className="two-stats">
            <Stat
              icon={Wind}
              label="Cooling flow"
              value={
                status.quality ? (status.coolingIssue ? "2.2" : "4.8") : "—"
              }
              unit="L/min"
              detail="Catalog expectation 4.2–5.2"
            />
            <Stat
              icon={Activity}
              label="Surface temperature"
              value="42.1"
              unit="°C"
              detail="Up during the recorded journey"
            />
          </div>
          <LineChart
            series={[
              {
                name: "Flow",
                color: "#cc9557",
                values: trace.map((p) => (p.gap ? null : p.flow)),
              },
            ]}
            unit="L/min"
            height={165}
            labels={["10:06", "10:15", "10:24", "10:33", "10:42", "10:51"]}
          />
          <LineChart
            series={[
              {
                name: "Temperature",
                color: "#377d69",
                values: trace.map((p) => (p.gap ? null : p.temperature)),
              },
            ]}
            height={165}
            labels={["10:06", "10:15", "10:24", "10:33", "10:42", "10:51"]}
          />
          <button className="text-link" onClick={() => go("history")}>
            Inspect recorded history <ArrowUpRight size={15} />
          </button>
        </Card>
        <Card className="hypotheses">
          <CardHead
            title="Possible explanations"
            action={<Badge tone="blue">Rule-based</Badge>}
          />
          <p className="muted">
            Ranked by this rule’s evidence, not by a calibrated failure
            probability.
          </p>
          {causes.map((c, i) => (
            <div className="hypothesis" key={c.id}>
              <div className="hypothesis-title">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{c.title}</h3>
                  <small>{c.likelihood}</small>
                </div>
              </div>
              <p>{c.detail}</p>
              <div className="note">{c.next}</div>
              {c.flow && (
                <Button
                  variant={i === 0 ? "primary" : "secondary"}
                  icon={FlaskConical}
                  onClick={() => {
                    update({ repairPreset: { flow: c.flow, title: c.title } });
                    go("simulation");
                  }}
                >
                  Test this explanation
                </Button>
              )}
            </div>
          ))}
        </Card>
      </div>
      <Card className="inline-callout">
        <ShieldCheck size={28} />
        <div>
          <h3>A better prediction is not a confirmed repair.</h3>
          <p>
            Inspect the vehicle and record the actual result. Assumptions and
            sensor errors can change the scenario outcome.
          </p>
        </div>
        <Button variant="secondary" onClick={() => go("care")}>
          Record findings
        </Button>
      </Card>
    </>
  );
}
const DEFAULT_INPUTS = {
  flow: 4.8,
  load: 3.2,
  ambient: 28,
  inlet: 29,
  temperature: 42.1,
};
export function Simulation({ s, update, toast, go, champion }) {
  const [inputs, setInputs] = useState({
    ...DEFAULT_INPUTS,
    flow: s.repairPreset?.flow ?? 4.8,
  });
  const [assumption, setAssumption] = useState(true),
    [result, setResult] = useState(null),
    [error, setError] = useState(""),
    [name, setName] = useState(s.repairPreset?.title || "Restore cooling flow"),
    [busy, setBusy] = useState(false),
    [view, setView] = useState("components");
  const baselineInputs = {
    ...DEFAULT_INPUTS,
    temperature: inputs.temperature,
    flow: 2.2,
  };
  function run() {
    setError("");
    setBusy(true);
    setTimeout(() => {
      try {
        const baseline = scenario(champion, baselineInputs),
          candidate = scenario(champion, inputs);
        setResult({
          baseline,
          candidate,
          inputs: { ...inputs },
          name,
          model: champion.id,
          at: new Date().toISOString(),
        });
      } catch (e) {
        setResult(null);
        setError(e.message);
      }
      setBusy(false);
    }, 450);
  }
  function save() {
    if (!result) return;
    update({
      savedScenarios: [
        { ...result, name, id: Date.now(), assetId: ASSET_ID },
        ...s.savedScenarios,
      ],
    });
    toast("Comparison saved for Olive. The physical car was not changed.");
  }
  const changed =
    result && JSON.stringify(result.inputs) !== JSON.stringify(inputs);
  return (
    <>
      <PageTitle
        eyebrow="WHAT IF · ONLY FOR OLIVE"
        title="Try a change. See the difference."
        description="Explore a possible repair with the model learned from this car."
        action={<Badge tone="blue">Simulation · no vehicle commands</Badge>}
      />
      <div className="simulation-grid">
        <Card className="scenario-settings">
          <CardHead title="Your scenario" action={<FlaskConical size={20} />} />
          <label className="field">
            Scenario name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={70}
            />
          </label>
          <div className="preset-list">
            <button
              onClick={() => {
                setInputs({ ...DEFAULT_INPUTS, flow: 4.8 });
                setName("Restore cooling flow");
              }}
            >
              Restore flow
            </button>
            <button
              onClick={() => {
                setInputs({ ...DEFAULT_INPUTS, flow: 2.2, load: 1.8 });
                setName("Lower heat load");
              }}
            >
              Lower heat load
            </button>
            <button
              onClick={() => {
                setInputs({ ...DEFAULT_INPUTS, flow: 2.2 });
                setName("Keep current condition");
              }}
            >
              Current condition
            </button>
          </div>
          {[
            ["flow", "Coolant flow", "L/min", 1.5, 6, 0.1],
            ["load", "Heat load", "kW", 0.8, 4, 0.1],
            ["ambient", "Outside temperature", "°C", 19, 34, 0.5],
            ["inlet", "Coolant inlet", "°C", 21, 40, 0.5],
            ["temperature", "Starting temperature", "°C", 25, 60, 0.1],
          ].map(([key, label, unit, min, max, step]) => (
            <label className="parameter" key={key}>
              <span>
                {label}
                <small>{unit}</small>
              </span>
              <div>
                <input
                  type="range"
                  aria-label={label + " slider"}
                  min={min}
                  max={max}
                  step={step}
                  value={Math.max(min, Math.min(max, inputs[key]))}
                  onChange={(e) =>
                    setInputs({ ...inputs, [key]: +e.target.value })
                  }
                />
                <input
                  aria-label={label}
                  type="number"
                  step={step}
                  value={inputs[key]}
                  onChange={(e) =>
                    setInputs({
                      ...inputs,
                      [key]: e.target.value === "" ? "" : +e.target.value,
                    })
                  }
                />
              </div>
              <small>
                Validated demo range: {min}–{max} {unit}
              </small>
            </label>
          ))}
          <label className="check-label">
            <input
              type="checkbox"
              checked={assumption}
              onChange={(e) => setAssumption(e.target.checked)}
            />
            <span>
              I understand these are assumed inputs, not new sensor readings.
            </span>
          </label>
          <Button icon={Play} onClick={run} disabled={!assumption || busy}>
            {busy ? "Calculating…" : "Compare outcomes"}
          </Button>
          <p className="microcopy">
            5 minute horizon · equal starting temperature · model {champion.id}.
            Reference: 2.2 L/min, 3.2 kW heat, 28 °C ambient and 29 °C inlet.
            Out-of-range inputs are rejected.
          </p>
        </Card>
        <div className="stack">
          <Card className="simulation-result">
            <CardHead
              title={
                result
                  ? "A clearer view of the possible outcome."
                  : "What could change for Olive?"
              }
              action={
                <Badge tone="blue">Personal model v{champion.version}</Badge>
              }
            />
            <VehicleView
              mode={view}
              onMode={setView}
              selected="cooling"
              onSelect={() => {}}
              compact
              coolingIssue={
                !result || result.candidate.final >= result.baseline.final
              }
            />
            {error && (
              <div className="error-box" role="alert">
                <AlertTriangle size={18} />
                {error}
              </div>
            )}
            {!result && !error ? (
              <div className="simulation-empty">
                <div className="compare-symbol">
                  <GitCompareArrows size={28} />
                </div>
                <h3>Start with a question.</h3>
                <p>
                  Would restoring coolant flow improve the next five minutes?
                  Adjust the inputs, then compare with the current flow.
                </p>
              </div>
            ) : (
              result && (
                <>
                  <div className="two-stats">
                    <Stat
                      label="Current condition"
                      value={result.baseline.final.toFixed(1)}
                      unit="°C"
                      detail="Predicted after 5 minutes"
                    />
                    <Stat
                      label="Your scenario"
                      value={result.candidate.final.toFixed(1)}
                      unit="°C"
                      detail={
                        (
                          result.baseline.final - result.candidate.final
                        ).toFixed(2) + " °C lower than comparison"
                      }
                    />
                  </div>
                  <LineChart
                    series={[
                      {
                        name: "Current condition",
                        color: "#c99156",
                        values: result.baseline.values.map(
                          (v) => v.temperature,
                        ),
                        dashed: true,
                      },
                      {
                        name: "Proposed scenario",
                        color: "#2d7d65",
                        values: result.candidate.values.map(
                          (v) => v.temperature,
                        ),
                      },
                    ]}
                    ariaLabel="Predicted thermal trajectories for baseline and repair scenario"
                  />
                  <p className="microcopy">
                    Result model: {result.model} ·{" "}
                    {new Date(result.at).toLocaleString()}
                  </p>
                  <div className="result-insight">
                    <Info size={19} />
                    <p>
                      {result.candidate.final < result.baseline.final - 0.1
                        ? "The model predicts a lower temperature with this flow. Inspect the cooling loop to test whether this explanation matches the real fault."
                        : "The predicted temperature is similar or higher. This comparison does not support a cooling benefit under these assumptions."}
                    </p>
                  </div>
                  <p className="microcopy">
                    Illustrative error band ±{result.candidate.band.toFixed(2)}{" "}
                    °C, not calibrated probability. Synthetic training data
                    cannot validate a real vehicle repair.
                  </p>
                  {changed && (
                    <div className="note amber-note">
                      Inputs changed. Run the comparison again to update these
                      results.
                    </div>
                  )}
                  <div className="button-row">
                    <Button
                      variant="secondary"
                      icon={Save}
                      onClick={save}
                      disabled={changed}
                    >
                      Save comparison
                    </Button>
                    <Button
                      variant="ghost"
                      icon={Download}
                      onClick={() =>
                        downloadFile(
                          "Olive-scenario.json",
                          JSON.stringify(result, null, 2),
                        )
                      }
                    >
                      Export result
                    </Button>
                  </div>
                </>
              )
            )}
          </Card>
          <Card className="model-source-card">
            <BrainCircuit size={27} />
            <div>
              <strong>This model belongs to Olive.</strong>
              <p>
                {champion.sessions} complete generated sessions · held-out error{" "}
                {champion.mae.toFixed(3)} °C · exact asset {champion.assetId}
              </p>
            </div>
            <button
              aria-label="View model details"
              className="icon-button"
              onClick={() => go("learning")}
            >
              <ArrowUpRight size={18} />
            </button>
          </Card>
        </div>
      </div>
      {s.savedScenarios.length > 0 && (
        <Card>
          <CardHead
            title="Saved explorations"
            action={<Badge tone="neutral">{s.savedScenarios.length}</Badge>}
          />
          {s.savedScenarios.map((x) => (
            <div className="saved-row" key={x.id}>
              <FlaskConical size={20} />
              <div>
                <strong>{x.name}</strong>
                <small>
                  {x.model} · {x.candidate.final.toFixed(1)} °C at 5 minutes
                </small>
              </div>
              <Button
                variant="ghost"
                onClick={() => {
                  setInputs(x.inputs);
                  setName(x.name);
                  setResult(x);
                }}
              >
                Open
              </Button>
              <button
                className="icon-button"
                aria-label={"Delete " + x.name}
                onClick={() =>
                  update({
                    savedScenarios: s.savedScenarios.filter(
                      (v) => v.id !== x.id,
                    ),
                  })
                }
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </Card>
      )}
    </>
  );
}
export function Learning({
  s,
  update,
  champion,
  runTraining,
  training,
  toast,
}) {
  const [detail, setDetail] = useState(false);
  return (
    <>
      <PageTitle
        eyebrow="A MODEL THAT KNOWS YOUR CAR"
        title="Learning Olive, journey by journey."
        description="Your car’s history becomes a better understanding of its own patterns."
        action={
          <Badge tone="good" dot>
            Active model · v{champion.version}
          </Badge>
        }
      />
      <Card className="learning-hero">
        <div className="learning-copy">
          <span className="eyebrow">PERSONAL. CONTINUOUS. CHECKED.</span>
          <h2>
            One car.
            <br />
            An evolving understanding.
          </h2>
          <p>
            Every update is tested on later journeys before it can replace
            Olive’s current model. A failed candidate never takes over.
          </p>
          <div className="button-row">
            <Button
              icon={RefreshCw}
              onClick={() => runTraining(false)}
              disabled={training}
            >
              {training ? "Fitting and checking…" : "Train with available data"}
            </Button>
            <Button
              variant="secondary"
              onClick={() => runTraining(true)}
              disabled={training}
            >
              Demo: next data cycle
            </Button>
          </div>
        </div>
        <div className="learning-orbit">
          <svg viewBox="0 0 300 250" aria-hidden="true">
            <circle cx="150" cy="125" r="98" />
            <circle cx="150" cy="125" r="70" />
            <circle cx="150" cy="125" r="40" />
            <path d="M52 125H248M150 27V223" />
            <g className="orbit-satellite">
              <circle cx="150" cy="27" r="8" />
              <circle cx="150" cy="223" r="5" />
            </g>
          </svg>
          <div>
            <BrainCircuit size={33} />
            <strong>Olive</strong>
            <small>{champion.assetId}</small>
          </div>
        </div>
      </Card>
      <div className="four-grid">
        <Card>
          <Stat
            label="Learning history"
            value={champion.sessions}
            unit="sessions"
            detail="This car only · generated"
          />
        </Card>
        <Card>
          <Stat
            label="Validation error"
            value={champion.mae.toFixed(3)}
            unit="°C"
            detail="Chronological held-out sessions"
          />
        </Card>
        <Card>
          <Stat
            label="Baseline error"
            value={champion.baselineMae.toFixed(2)}
            unit="°C"
            detail="Compared with keeping start temperature"
          />
        </Card>
        <Card>
          <Stat
            label="Prediction horizon"
            value="5"
            unit="min"
            detail="Within the supported thermal range"
          />
        </Card>
      </div>
      {training && (
        <Card>
          <div className="training-progress">
            <span className="spinner" />
            <div>
              <strong>Preparing candidate, fitting and validating…</strong>
              <p>These calculations run locally against generated sessions.</p>
            </div>
          </div>
        </Card>
      )}
      <div className="two-grid">
        <Card>
          <CardHead
            title="A rhythm that suits your car"
            action={<Clock size={20} />}
          />
          <label className="field">
            Check for new learning data
            <select
              value={s.cadence}
              onChange={(e) => {
                update({
                  cadence: e.target.value,
                  nextRunAt: nextRun(e.target.value),
                });
                toast("Learning schedule updated.");
              }}
            >
              <option value="daily">Every day</option>
              <option value="weekly">Every week</option>
            </select>
          </label>
          <div className="schedule-box">
            <CalendarIcon />
            <div>
              <strong>Next local check</strong>
              <span>{new Date(s.nextRunAt).toLocaleString()}</span>
            </div>
          </div>
          <Toggle
            label="Use an eligible improvement automatically"
            description="Only if the validation and regression checks pass."
            checked={s.autoPromote}
            onChange={(autoPromote) => update({ autoPromote })}
          />
          <div className="note">
            Demo scheduling runs while this app is open. “Next data cycle” adds
            two generated sessions and runs a candidate immediately. Unattended
            daily or weekly jobs need the production backend.
          </div>
        </Card>
        <Card>
          <CardHead
            title="An update has to earn its place."
            action={<ShieldCheck size={22} />}
          />
          <ol className="model-gates">
            <li>
              <Check size={16} />
              <span>Only Olive’s matching configuration and sessions</span>
            </li>
            <li>
              <Check size={16} />
              <span>Later sessions held out from training</span>
            </li>
            <li>
              <Check size={16} />
              <span>Lower error than the simple baseline</span>
            </li>
            <li>
              <Check size={16} />
              <span>
                No more than 5% regression on the same holdout sessions
              </span>
            </li>
            <li>
              <Check size={16} />
              <span>Previous model retained for rollback</span>
            </li>
          </ol>
          <button className="text-link" onClick={() => setDetail(!detail)}>
            {detail ? "Hide" : "Show"} the model card <ChevronRight size={15} />
          </button>
          {detail && (
            <div className="model-card-detail">
              <p>
                <strong>Recipe:</strong> regularized linear thermal step model
              </p>
              <p>
                <strong>Inputs:</strong> start temperature, inlet, ambient,
                flow, heat load
              </p>
              <p>
                <strong>Train / holdout:</strong>{" "}
                {champion.trainingSessions.length} /{" "}
                {champion.testSessions.length} complete sessions
              </p>
              {champion.referenceMae !== undefined && (
                <p>
                  <strong>Previous model on the same holdout:</strong>{" "}
                  {champion.referenceMae.toFixed(4)} °C
                </p>
              )}
              <p>
                <strong>Coefficients:</strong>{" "}
                {champion.coefficients.map((v) => v.toFixed(6)).join(", ")}
              </p>
              <p>
                <strong>Limits:</strong> synthetic data; 5 minute horizon; no
                battery-life or fault-cause prediction.
              </p>
            </div>
          )}
        </Card>
      </div>
      <Card>
        <CardHead
          title="Model history"
          action={
            <Button
              variant="ghost"
              icon={Download}
              onClick={() =>
                downloadFile(
                  "Olive-model-registry.json",
                  JSON.stringify(s.models, null, 2),
                )
              }
            >
              Export registry
            </Button>
          }
        />
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Version</th>
                <th>Sessions</th>
                <th>Holdout error</th>
                <th>Result</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {[...s.models].reverse().map((m) => (
                <tr key={m.id}>
                  <td>
                    <strong>v{m.version}</strong>
                    <small>{m.assetId}</small>
                  </td>
                  <td>{m.sessions}</td>
                  <td>{m.mae.toFixed(3)} °C</td>
                  <td>
                    <Badge
                      tone={
                        m.id === s.championId
                          ? "good"
                          : m.passed
                            ? "neutral"
                            : "attention"
                      }
                    >
                      {m.id === s.championId
                        ? "Active"
                        : m.passed
                          ? "Validated"
                          : "Rejected"}
                    </Badge>
                  </td>
                  <td>
                    {m.id !== s.championId && m.passed ? (
                      <Button
                        variant="ghost"
                        icon={RotateCcw}
                        onClick={() => {
                          update({
                            championId: m.id,
                            runs: [
                              {
                                id: Date.now(),
                                date: new Date().toISOString(),
                                status: "manual selection",
                                detail:
                                  "Selected " +
                                  m.id +
                                  " from retained validated versions.",
                              },
                              ...s.runs,
                            ],
                          });
                          toast("Active demo model changed to v" + m.version);
                        }}
                      >
                        Use version
                      </Button>
                    ) : (
                      <span className="muted">
                        {m.id === s.championId ? "Current" : "Unavailable"}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {s.runs.length > 0 && (
          <div className="run-log">
            <h3>Recent pipeline activity</h3>
            {s.runs.slice(0, 5).map((r) => (
              <div key={r.id}>
                <Badge tone={r.status === "promoted" ? "good" : "neutral"}>
                  {r.status}
                </Badge>
                <p>{r.detail}</p>
                <small>{new Date(r.date).toLocaleTimeString()}</small>
              </div>
            ))}
          </div>
        )}
      </Card>
    </>
  );
}
function CalendarIcon() {
  return <Clock size={22} />;
}
