import React, { useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  BatteryMedium,
  ShieldCheck,
  MapPin,
  LockKeyhole,
  UnlockKeyhole,
  ChevronRight,
  Activity,
  Wind,
  Radio,
  Check,
  Download,
  Search,
  Play,
  Pause,
  Clock,
  Navigation,
  Wifi,
  WifiOff,
  Satellite,
  HeartPulse,
  CheckCheck,
  BookOpen,
  Plus,
  CalendarDays,
  Route,
  FileText,
  Zap,
  AlertTriangle,
  Settings2,
} from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardHead,
  PageTitle,
  Stat,
  Progress,
  LineChart,
  ParkingMap,
  Toggle,
  Empty,
} from "../components/UI.jsx";
import VehicleView from "../components/VehicleView.jsx";
import { vehicle, components, trace, downloadFile } from "../lib/data.js";
export function Overview({ s, update, go, status, reading }) {
  return (
    <>
      <PageTitle
        eyebrow="A little peace of mind"
        title={"Good morning, " + s.name + "."}
        description="A clearer connection with your car."
        action={
          <Badge tone={status.online ? "good" : "neutral"} dot>
            {status.online ? "Car connected" : "Last known state"}
          </Badge>
        }
      />
      <div className="overview-grid">
        <Card className="hero-car">
          <div className="hero-heading">
            <div>
              <span className="eyebrow">YOUR EVERYDAY COMPANION</span>
              <h2>
                Olive<span>Auralis One · 2026</span>
              </h2>
            </div>
            <button className="text-link" onClick={() => go("car")}>
              Explore car <ArrowUpRight size={16} />
            </button>
          </div>
          <VehicleView
            mode={s.mode}
            onMode={(mode) => update({ mode })}
            selected={null}
            onSelect={(selected) => {
              update({ selected });
              go("car");
            }}
            unlocked={!status.locked}
            coolingIssue={status.quality ? status.coolingIssue : null}
          />
          <div className="hero-stats">
            <Stat
              icon={BatteryMedium}
              label="Battery"
              value="78"
              unit="%"
              detail="Ready for your next trip"
            />
            <Stat
              icon={Route}
              label="Estimated range"
              value="274"
              unit="km"
              detail="Generated estimate"
            />
            <Stat
              icon={LockKeyhole}
              label="Protection"
              value={status.locked ? "Locked" : "Check locks"}
              detail={
                status.locked
                  ? "All 4 doors report locked"
                  : "Rear left reports unlocked"
              }
            />
          </div>
        </Card>
        <div className="overview-side">
          <Card className="protection-summary">
            <span className="round-icon">
              <ShieldCheck size={24} />
            </span>
            <Badge
              tone={status.locked && !status.moving ? "good" : "attention"}
            >
              {status.moving
                ? "Movement detected"
                : status.locked
                  ? "Looking out for Olive"
                  : "One door is unlocked"}
            </Badge>
            <h2>
              {status.locked && !status.moving
                ? "Parked. Protected."
                : "Worth a quick look."}
            </h2>
            <p>
              Your extension stays awake,
              <br />
              even when your car is off.
            </p>
            <div className="inline-detail">
              <span>Independent power</span>
              <strong>84%</strong>
            </div>
            <Progress value={84} />
            <button className="text-link" onClick={() => go("protection")}>
              View protection <ArrowUpRight size={16} />
            </button>
          </Card>
          <Card className="care-summary">
            <div className="card-head">
              <span className="round-icon amber">
                <Wind size={21} />
              </span>
              <Badge tone={status.coolingIssue ? "attention" : "good"}>
                {status.coolingIssue ? "1 care item" : "All caught up"}
              </Badge>
            </div>
            <h2>
              {status.coolingIssue
                ? "A little care goes a long way."
                : "A good day for your car."}
            </h2>
            <p>
              {status.coolingIssue
                ? "Cooling flow is lower than Olive’s usual pattern. A check can help explain why."
                : "No cooling rule is active in this demo state. Keep up your regular inspections."}
            </p>
            <Button variant="soft" onClick={() => go("care")} icon={ArrowRight}>
              See what needs attention
            </Button>
          </Card>
        </div>
      </div>
      <div className="three-grid home-lower">
        <Card className="week-card">
          <CardHead
            kicker="THE PAST 7 DAYS"
            title="Small journeys. Big picture."
          />
          <div className="metric-line">
            <strong>
              128.6 <small>km</small>
            </strong>
            <Badge tone="neutral">7 journeys</Badge>
          </div>
          <div
            className="bar-chart"
            role="img"
            aria-label="Illustrative daily distance: 14, 28, 7, 23, 18, 20, 18 kilometers"
          >
            {[14, 28, 7, 23, 18, 20, 18].map((v, i) => (
              <div key={i}>
                <span style={{ height: v * 3 }} />
                <small>{["T", "F", "S", "S", "M", "T", "W"][i]}</small>
              </div>
            ))}
          </div>
          <button className="text-link" onClick={() => go("history")}>
            Open your timeline <ArrowUpRight size={15} />
          </button>
        </Card>
        <Card className="map-card">
          <ParkingMap />
          <div className="map-caption">
            <span className="round-icon small">
              <MapPin size={18} />
            </span>
            <div>
              <strong>Right where you left it.</strong>
              <small>Garden parking · Zone B</small>
            </div>
            <button
              className="icon-button"
              aria-label="Find my parked car"
              onClick={() => go("protection")}
            >
              <ArrowUpRight size={20} />
            </button>
          </div>
        </Card>
        <Card className="learning-card">
          <div className="orbit-art" aria-hidden="true">
            <svg viewBox="0 0 220 120">
              <ellipse
                cx="110"
                cy="60"
                rx="75"
                ry="26"
                transform="rotate(-22 110 60)"
              />
              <ellipse
                cx="110"
                cy="60"
                rx="75"
                ry="26"
                transform="rotate(22 110 60)"
              />
              <circle cx="110" cy="60" r="18" />
              <circle className="satellite-dot" cx="178" cy="32" r="5" />
              <path d="m104 63 6-12 6 12m-10-3h8" />
            </svg>
          </div>
          <span className="eyebrow">A MODEL THAT KNOWS OLIVE</span>
          <h2>
            A little smarter,
            <br />
            with every journey.
          </h2>
          <p>Personal history helps us understand this car’s patterns.</p>
          <button className="text-link" onClick={() => go("learning")}>
            Meet your car’s model <ArrowUpRight size={15} />
          </button>
        </Card>
      </div>
    </>
  );
}
export function MyCar({ s, update, go, status, reading }) {
  const c = reading(
    components.find((c) => c.id === s.selected) || components[0],
  );
  return (
    <>
      <PageTitle
        eyebrow="YOUR CAR, UNDERSTOOD"
        title="Get to know Olive."
        description="Explore what is happening, one part at a time."
        action={<Badge tone="neutral">{vehicle.plate}</Badge>}
      />
      <div className="car-detail-grid">
        <Card className="explorer-card">
          <VehicleView
            mode={s.mode}
            onMode={(mode) => update({ mode })}
            selected={s.selected}
            onSelect={(selected) => update({ selected })}
            unlocked={!status.locked}
            coolingIssue={status.quality ? status.coolingIssue : null}
            showParts
          />
          <div className="legend-row">
            <span>
              <i className="status-dot good" />
              No issue detected
            </span>
            <span>
              <i className="status-dot attention" />
              Needs attention
            </span>
            <span>
              <i className="status-dot unknown" />
              Not monitored
            </span>
          </div>
        </Card>
        <Card className="component-inspector">
          <Badge tone={c.state}>
            {c.state === "attention"
              ? "Needs attention"
              : c.state === "unknown"
                ? "Not available"
                : "Within observed range"}
          </Badge>
          <h2>{c.name}</h2>
          <div className="big-reading">
            {c.value}
            <small>{c.unit}</small>
          </div>
          <p>{c.description}</p>
          <dl>
            <div>
              <dt>Where it is</dt>
              <dd>{c.position}</dd>
            </div>
            <div>
              <dt>What we can see</dt>
              <dd>{c.coverage}</dd>
            </div>
            <div>
              <dt>Source</dt>
              <dd>{c.sensor}</dd>
            </div>
            <div>
              <dt>Reading freshness</dt>
              <dd>
                {status.online || s.connection === "local"
                  ? "Demo stream · updating every 5 seconds"
                  : "Last sample · connection interrupted"}
              </dd>
            </div>
          </dl>
          {c.id === "cooling" && (
            <Button
              icon={ArrowRight}
              onClick={() => go(s.role === "mechanic" ? "workshop" : "care")}
            >
              Understand this alert
            </Button>
          )}
          <button className="text-link" onClick={() => go("history")}>
            See this car’s history <ArrowUpRight size={15} />
          </button>
        </Card>
      </div>
      <div className="two-grid">
        <Card>
          <CardHead
            title="Your extension, thoughtfully placed."
            kicker="ONE KIT. ONE CONNECTED STORY."
          />
          <p className="muted">
            Inside view reveals the floor battery, motor, cooling loop and the
            sensors that connect Olive to her digital twin.
          </p>
          <div className="sensor-summary">
            <span>
              <Radio />
              Gateway + zone node
            </span>
            <span>
              <Satellite />
              GPS & movement
            </span>
            <span>
              <BatteryMedium />
              Independent power
            </span>
            <span>
              <LockKeyhole />
              Lock-position sensors
            </span>
          </div>
          <button className="text-link" onClick={() => go("devices")}>
            Explore the kit <ArrowUpRight size={15} />
          </button>
        </Card>
        <Card>
          <CardHead title="What the colors mean" />
          <p className="muted">
            A green component has no detected issue in its available signals.
            Gray means we don’t have a measurement. A model never fills in
            missing health data just to make the car look complete.
          </p>
          <div className="note">
            Original concept geometry. Generated readings. Wheel and brake
            health are intentionally unmonitored.
          </div>
        </Card>
      </div>
    </>
  );
}
export function Protection({ s, update, status, toast }) {
  const [route, setRoute] = useState(false);
  return (
    <>
      <PageTitle
        eyebrow="PEACE OF MIND, EVEN WHEN PARKED"
        title="Looking out for Olive."
        description="Lock readings, parked location and independent power in one place."
        action={
          <Badge
            tone={status.locked && !status.moving ? "good" : "attention"}
            dot
          >
            {status.moving
              ? "Unexpected movement"
              : status.locked
                ? "All doors report locked"
                : "Rear left is unlocked"}
          </Badge>
        }
      />
      <div className="protection-grid">
        <Card className="parking-large">
          <ParkingMap large route={route} />
          <div className="parking-info">
            <div>
              <p className="eyebrow">LAST PARKED LOCATION</p>
              <h2>Garden parking</h2>
              <p>Zone B · illustrative Cairo location</p>
              <small>
                Demo fix 10:31 · ±8 m · location is not live navigation
              </small>
            </div>
            <Button
              icon={Navigation}
              onClick={() => setRoute(!route)}
              variant="soft"
            >
              {route ? "Hide walking preview" : "Find my car"}
            </Button>
          </div>
          {route && (
            <div className="note">
              Illustrative walking route shown. In the connected product this
              opens a navigation provider using the last valid fix.
            </div>
          )}
        </Card>
        <div className="stack">
          <Card>
            <CardHead
              title="Doors & locks"
              action={<LockKeyhole size={19} />}
            />
            <div className="door-grid">
              {["Front left", "Front right", "Rear left", "Rear right"].map(
                (n, i) => (
                  <div
                    key={n}
                    className={!status.locked && i === 2 ? "unlocked" : ""}
                  >
                    {!status.locked && i === 2 ? (
                      <UnlockKeyhole size={20} />
                    ) : (
                      <LockKeyhole size={20} />
                    )}
                    <strong>{n}</strong>
                    <span>
                      {!status.locked && i === 2 ? "Unlocked" : "Locked"}
                    </span>
                    <small>Door closed</small>
                  </div>
                ),
              )}
            </div>
            <p className="microcopy">
              Readings only. A closed door and a locked door are different
              signals.
            </p>
          </Card>
          <Card>
            <CardHead
              title="Awake while the car rests."
              action={<BatteryMedium size={22} />}
            />
            <div className="power-reading">
              <strong>
                84<small>%</small>
              </strong>
              <span>
                About 67 hours
                <br />
                <small>at the example parked load</small>
              </span>
            </div>
            <Progress value={84} />
            <p className="microcopy">
              Dedicated supply · car ignition off · 0.30 W example average.
              Estimated reserve, not a tested battery rating.
            </p>
            <Badge tone={status.online ? "good" : "neutral"}>
              {status.online
                ? "Remote demo connection available"
                : "No backhaul · remote alerts unavailable"}
            </Badge>
          </Card>
        </div>
      </div>
      <div className="two-grid">
        <Card>
          <CardHead title="Notify me when…" />
          {[
            [
              "locks",
              "A parked door reports unlocked",
              "Use actual lock-position readings.",
            ],
            [
              "movement",
              "Unexpected movement is detected",
              "An observation to investigate, not proof of theft.",
            ],
            [
              "power",
              "The extension needs power",
              "Get a warning before the reserve runs low.",
            ],
          ].map(([k, l, d]) => (
            <Toggle
              key={k}
              label={l}
              description={d}
              checked={s.notifications[k]}
              onChange={(v) => {
                update({ notifications: { ...s.notifications, [k]: v } });
                toast("Notification preference saved for this demo.");
              }}
            />
          ))}
        </Card>
        <Card className="soft-card">
          <ShieldCheck size={32} />
          <h2>
            A clear picture.
            <br />
            No remote controls.
          </h2>
          <p>
            Olive’s extension observes and notifies. It never locks, unlocks or
            immobilizes your car.
          </p>
          <p className="muted">
            Remote notifications need power and an internet connection. During
            an outage, observations stay in the local buffer and upload later.
          </p>
        </Card>
      </div>
    </>
  );
}
export function History({ s, update, go, events, status }) {
  const [q, setQ] = useState(""),
    [filter, setFilter] = useState("all"),
    [date, setDate] = useState(""),
    [cursor, setCursor] = useState(32),
    [playing, setPlaying] = useState(false),
    [selected, setSelected] = useState("e1"),
    [selectedPart, setSelectedPart] = useState("cooling"),
    [replayMode, setReplayMode] = useState("components");
  React.useEffect(() => {
    if (!playing) return;
    const timer = setInterval(
      () =>
        setCursor((c) => {
          if (c >= 45) {
            setPlaying(false);
            return 45;
          }
          return c + 1;
        }),
      450,
    );
    return () => clearInterval(timer);
  }, [playing]);
  const filtered = events.filter(
    (e) =>
      (filter === "all" || e.type === filter) &&
      (!date || e.date === date) &&
      (!q ||
        (e.title + " " + e.detail).toLowerCase().includes(q.toLowerCase())),
  );
  const point = trace[cursor],
    event = events.find((e) => e.id === selected);
  const exportHistory = () =>
    downloadFile(
      "Olive-history.csv",
      "date,time,type,title,detail\n" +
        filtered
          .map((e) =>
            [e.date, e.time, e.type, e.title, e.detail]
              .map((v) => '"' + v.replaceAll('"', '""') + '"')
              .join(","),
          )
          .join("\n"),
      "text/csv",
    );
  return (
    <>
      <PageTitle
        eyebrow="EVERY JOURNEY HAS A STORY"
        title="Olive’s timeline."
        description="Find a journey, revisit an alert, or see what changed."
        action={
          <Button variant="secondary" icon={Download} onClick={exportHistory}>
            Export history
          </Button>
        }
      />
      <div className="history-toolbar">
        <label className="search-field">
          <Search size={18} />
          <input
            aria-label="Search history"
            placeholder="Search your car’s history"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
        <label className="field-inline">
          Date
          <input
            aria-label="Filter history by date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
        <select
          aria-label="Filter history type"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All activity</option>
          <option value="trip">Journeys</option>
          <option value="care">Care alerts</option>
          <option value="protection">Protection</option>
          <option value="learning">Model updates</option>
          <option value="service">Service</option>
          <option value="device">Connection</option>
        </select>
      </div>
      <div className="history-grid">
        <Card className="timeline-card">
          <CardHead
            title="Your recent activity"
            action={<Badge tone="neutral">{filtered.length} events</Badge>}
          />
          {filtered.length === 0 ? (
            <Empty title="No matching moments">
              Try another date or search term.
            </Empty>
          ) : (
            <div className="timeline-list">
              {filtered.map((e) => (
                <button
                  key={e.id}
                  className={
                    "timeline-item " + (selected === e.id ? "selected" : "")
                  }
                  onClick={() => {
                    setSelected(e.id);
                    setSelectedPart(e.component);
                    setCursor(e.minute);
                    setPlaying(false);
                  }}
                >
                  <span className={"event-icon " + e.severity}>
                    {e.type === "care" ? (
                      <Wind size={17} />
                    ) : e.type === "protection" ? (
                      <LockKeyhole size={17} />
                    ) : e.type === "trip" ? (
                      <Route size={17} />
                    ) : (
                      <Activity size={17} />
                    )}
                  </span>
                  <span>
                    <small>
                      {e.date.slice(5)} · {e.time}
                    </small>
                    <strong>{e.title}</strong>
                    <p>{e.detail}</p>
                  </span>
                  <ChevronRight size={16} />
                </button>
              ))}
            </div>
          )}
        </Card>
        <div className="stack">
          <Card className="replay-card">
            <CardHead
              kicker="NOVEMBER 11 · MORNING JOURNEY"
              title="Revisit the moment."
              action={<Badge tone="blue">Replay · {point.time}</Badge>}
            />
            {event?.date !== "2026-11-11" && (
              <div className="note">
                This event has a summary only. The replay below is the November
                11 recorded demo trip.
              </div>
            )}
            <div className="replay-vehicle">
              {point.gap ? (
                <Empty title="No recorded vehicle state">
                  The connection gap stays empty. Move along the timeline to
                  continue.
                </Empty>
              ) : (
                <VehicleView
                  mode={replayMode}
                  onMode={setReplayMode}
                  selected={selectedPart}
                  onSelect={setSelectedPart}
                  compact
                  coolingIssue={cursor >= 26}
                  unlocked={!point.locked}
                />
              )}
            </div>
            <div className="replay-readings">
              <span>
                Battery <strong>{point.gap ? "—" : point.battery + "%"}</strong>
              </span>
              <span>
                Cooling{" "}
                <strong>{point.gap ? "—" : point.flow + " L/min"}</strong>
              </span>
              <span>
                Temperature{" "}
                <strong>{point.gap ? "—" : point.temperature + " °C"}</strong>
              </span>
            </div>
            {point.gap && (
              <div className="note amber-note">
                Data gap at {point.time}. Values are unavailable; the geometry
                does not reconstruct the missing state.
              </div>
            )}
            <div className="replay-controls">
              <button
                className="play-button"
                onClick={() => {
                  if (cursor === 45) setCursor(0);
                  setPlaying(!playing);
                }}
                aria-label={playing ? "Pause replay" : "Play replay"}
              >
                {playing ? <Pause size={18} /> : <Play size={18} />}
              </button>
              <input
                type="range"
                aria-label="Replay time"
                min="0"
                max="45"
                value={cursor}
                onChange={(e) => {
                  setCursor(+e.target.value);
                  setPlaying(false);
                }}
              />
              <span>{point.time}</span>
            </div>
            <div className="range-labels">
              <span>10:06</span>
              <span>Gap 10:23–10:24</span>
              <span>10:51</span>
            </div>
          </Card>
          <Card>
            <CardHead title="Temperature through the journey" />
            <LineChart
              series={[
                {
                  name: "Recorded demo temperature",
                  color: "#377c68",
                  values: trace.map((p) => (p.gap ? null : p.temperature)),
                },
              ]}
              labels={["10:06", "10:15", "10:24", "10:33", "10:42", "10:51"]}
              height={160}
            />
            <p className="microcopy">
              Gaps remain visible. These are generated observations, not a
              reconstructed accident.
            </p>
          </Card>
        </div>
      </div>
    </>
  );
}
export function Care({ s, update, go, toast, status }) {
  const [note, setNote] = useState(""),
    [outcome, setOutcome] = useState("Inspection requested");
  function save(e) {
    e.preventDefault();
    if (!note.trim()) return;
    update({
      notes: [
        {
          id: Date.now(),
          text: note.trim(),
          outcome,
          date: new Date().toISOString(),
        },
        ...s.notes,
      ],
    });
    setNote("");
    toast("Service note saved to Olive’s history.");
  }
  return (
    <>
      <PageTitle
        eyebrow="A LITTLE ATTENTION TODAY"
        title="Care that makes sense."
        description="Understand the observation, then decide what to do next."
        action={
          <Button
            variant="secondary"
            icon={BookOpen}
            onClick={() => go("history")}
          >
            Service history
          </Button>
        }
      />
      <div className="care-layout">
        <Card className="care-main">
          <Badge tone={s.alertStatus === "resolved" ? "good" : "attention"}>
            {s.alertStatus === "resolved"
              ? "Inspection recorded"
              : "Cooling · attention"}
          </Badge>
          <h2>
            Coolant flow is below
            <br />
            Olive’s usual range.
          </h2>
          <p className="lead">
            During the last trip, the cooling loop reported lower flow alongside
            a temperature rise. Arrange an inspection to understand the cause.
          </p>
          <div className="two-stats">
            <Stat
              label="Observed flow"
              value={status.quality ? "2.2" : "—"}
              unit="L/min"
              detail="Usual at this load: 4.2–5.2"
            />
            <Stat
              label="Surface temperature"
              value="42.1"
              unit="°C"
              detail="Last trip · generated sample"
            />
          </div>
          <div className="explanation-block">
            <h3>What this might mean</h3>
            <p>
              A restricted coolant path, reduced pump output or an inaccurate
              sensor can produce a similar pattern. These readings do not
              confirm which part is faulty.
            </p>
          </div>
          <div className="explanation-block">
            <h3>Your next step</h3>
            <p>
              Ask a qualified technician to check the loop and verify flow.
              Follow the vehicle manufacturer’s instructions and warnings.
            </p>
          </div>
          <div className="button-row">
            <Button
              onClick={() => {
                update({ alertStatus: "acknowledged" });
                toast(
                  "Care item acknowledged. It stays visible until inspection.",
                );
              }}
              icon={CheckCheck}
              disabled={s.alertStatus !== "new"}
            >
              {s.alertStatus === "new" ? "I’ve seen this" : "Acknowledged"}
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                update({ role: "mechanic" });
                go("workshop");
              }}
              icon={ArrowUpRight}
            >
              Open mechanic view
            </Button>
          </div>
        </Card>
        <div className="stack">
          <Card>
            <CardHead title="A practical care plan" />
            <ol className="care-steps">
              <li>
                <span>1</span>
                <div>
                  <strong>Review the evidence</strong>
                  <p>Compare flow and temperature on the timeline.</p>
                  <button className="text-link" onClick={() => go("history")}>
                    Open timeline <ArrowRight size={14} />
                  </button>
                </div>
              </li>
              <li>
                <span>2</span>
                <div>
                  <strong>Test a possible explanation</strong>
                  <p>
                    A mechanic can compare a repair scenario using Olive’s own
                    model.
                  </p>
                  <button
                    className="text-link"
                    onClick={() => go("simulation")}
                  >
                    Explore a scenario <ArrowRight size={14} />
                  </button>
                </div>
              </li>
              <li>
                <span>3</span>
                <div>
                  <strong>Record what was found</strong>
                  <p>Confirmed outcomes help the car’s model learn.</p>
                </div>
              </li>
            </ol>
          </Card>
          <Card>
            <CardHead title="Add an inspection note" />
            <form onSubmit={save}>
              <label className="field">
                Outcome
                <select
                  value={outcome}
                  onChange={(e) => setOutcome(e.target.value)}
                >
                  <option>Inspection requested</option>
                  <option>Restricted flow confirmed</option>
                  <option>Pump issue confirmed</option>
                  <option>Sensor issue confirmed</option>
                  <option>No fault found</option>
                  <option>Repair completed</option>
                </select>
              </label>
              <label className="field">
                What happened?
                <textarea
                  required
                  placeholder="Add the technician’s findings…"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </label>
              <Button type="submit" icon={Plus}>
                Save note
              </Button>
            </form>
          </Card>
        </div>
      </div>
      {s.notes.length > 0 && (
        <Card>
          <CardHead title="Inspection journal" />
          {s.notes.map((n) => (
            <div className="journal-row" key={n.id}>
              <FileText size={19} />
              <div>
                <strong>{n.outcome}</strong>
                <p>{n.text}</p>
                <small>{new Date(n.date).toLocaleString()}</small>
              </div>
            </div>
          ))}
        </Card>
      )}
    </>
  );
}
