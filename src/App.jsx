import React, { useState, useEffect, useRef } from "react";
import {
  LayoutDashboard,
  Car,
  ShieldCheck,
  History,
  HeartPulse,
  FlaskConical,
  BrainCircuit,
  Wrench,
  Radio,
  Settings,
  HelpCircle,
  ChevronDown,
  ChevronRight,
  Bell,
  Menu,
  X,
  ArrowUpRight,
  Check,
  Wifi,
  WifiOff,
  SlidersHorizontal,
  House,
  MoreHorizontal,
  Layers,
  ArrowRight,
} from "lucide-react";
import {
  loadState,
  persistState,
  initialState,
  STORAGE_KEY,
} from "./lib/store.js";
import {
  components,
  initialEvents,
  generateSessions,
  ASSET_ID,
} from "./lib/data.js";
import { trainModel, evaluateCandidate, nextRun } from "./lib/model.js";
import { Badge, Button } from "./components/UI.jsx";
import {
  Overview,
  MyCar,
  Protection,
  History as HistoryPage,
  Care,
} from "./pages/OwnerPages.jsx";
import { Workshop, Simulation, Learning } from "./pages/LearningPages.jsx";
import {
  Garage,
  Devices,
  Setup,
  Settings as SettingsPage,
  Help,
  Welcome,
} from "./pages/SystemPages.jsx";
const routes = {
  overview: "Overview",
  car: "My car",
  protection: "Protection",
  history: "History",
  care: "Care",
  simulation: "What if",
  learning: "My car’s model",
  workshop: "Workshop",
  garage: "Garage",
  devices: "My kit",
  setup: "Connect a kit",
  settings: "Settings",
  help: "Help & guide",
  welcome: "About Auralis",
};
const primary = [
  ["overview", "Overview", LayoutDashboard],
  ["car", "My car", Car],
  ["protection", "Protection", ShieldCheck],
  ["history", "History", History],
  ["care", "Care", HeartPulse],
];
const secondary = [
  ["simulation", "What if", FlaskConical],
  ["learning", "My car’s model", BrainCircuit],
];
class ErrorBoundary extends React.Component {
  constructor(p) {
    super(p);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error)
      return (
        <div className="fatal-error">
          <h1>Let’s restart the demo.</h1>
          <p>
            A local error interrupted the page. Your browser’s saved data
            remains available.
          </p>
          <pre>{this.state.error.message}</pre>
          <button
            onClick={() => {
              localStorage.removeItem(STORAGE_KEY);
              location.reload();
            }}
          >
            Reset local demo and reload
          </button>
        </div>
      );
    return this.props.children;
  }
}
export default function App() {
  return (
    <ErrorBoundary>
      <Application />
    </ErrorBoundary>
  );
}
function Application() {
  const [s, setS] = useState(loadState),
    [page, setPage] = useState(() => location.hash.slice(1) || "overview"),
    [drawer, setDrawer] = useState(false),
    [notices, setNotices] = useState(false),
    [demo, setDemo] = useState(false),
    [message, setMessage] = useState(""),
    [training, setTraining] = useState(false),
    [tick, setTick] = useState(0);
  const toastTimer = useRef(),
    trainingLock = useRef(false),
    content = useRef(),
    stateRef = useRef(s);
  stateRef.current = s;
  const toast = (m) => {
    setMessage(m);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setMessage(""), 5000);
  };
  const update = (patch) =>
    setS((prev) => ({
      ...prev,
      ...(typeof patch === "function" ? patch(prev) : patch),
    }));
  const go = (p) => {
    location.hash = p;
    setPage(p);
    setDrawer(false);
    setNotices(false);
    setDemo(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  useEffect(() => {
    const onHash = () => {
      setPage(location.hash.slice(1) || "overview");
      setDrawer(false);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  useEffect(() => {
    if (!persistState(s))
      toast("Browser storage is unavailable. Export your data before closing.");
  }, [s]);
  useEffect(() => {
    const t = setInterval(() => setTick((v) => v + 1), 5000);
    return () => {
      clearInterval(t);
      clearTimeout(toastTimer.current);
    };
  }, []);
  useEffect(() => {
    document.title = (routes[page] || "Page not found") + " · Auralis";
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [page]);
  useEffect(() => {
    function key(e) {
      if (e.key === "Escape") {
        setDrawer(false);
        setNotices(false);
        setDemo(false);
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  const status = {
    locked: s.scenario !== "unlocked",
    moving: s.scenario === "movement",
    quality: s.scenario !== "missing",
    online: s.connection === "online",
    coolingIssue: s.scenario !== "healthy",
    sample: tick,
  };
  function reading(c) {
    if (c.id === "cooling")
      return {
        ...c,
        value: !status.quality
          ? "—"
          : status.coolingIssue
            ? (
                2.2 +
                Math.sin(s.connection === "offline" ? 0 : tick) * 0.08
              ).toFixed(1)
            : "4.8",
        state: !status.quality
          ? "unknown"
          : status.coolingIssue
            ? "attention"
            : "good",
        description: !status.quality
          ? "Flow signal is missing. Check the sensor before diagnosing the system."
          : status.coolingIssue
            ? c.description
            : "Cooling flow is within the expected demo range.",
      };
    if (c.id === "doors" && !status.locked)
      return {
        ...c,
        value: "3 / 4",
        state: "attention",
        description: "The rear left door reports closed but unlocked.",
      };
    if (c.id === "imu" && status.moving)
      return {
        ...c,
        value: "Movement",
        state: "attention",
        description:
          "Movement was observed while parked. Check the situation; this is not proof of theft.",
      };
    if (c.id === "gateway" && !status.online)
      return {
        ...c,
        value: s.connection === "local" ? "Local only" : "Offline",
        state: "unknown",
        description:
          "Remote data is stale. Local observations can remain buffered.",
      };
    return c;
  }
  const champion = s.models.find((m) => m.id === s.championId) || s.models[0];
  const events = [
    ...s.notes.map((n) => ({
      id: "note-" + n.id,
      date: n.date.slice(0, 10),
      time: new Date(n.date).toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      title: n.outcome,
      type: "service",
      component: "cooling",
      detail: n.text,
      severity: "good",
      minute: 32,
    })),
    ...initialEvents,
  ];
  function runTraining(nextData = false, scheduled = false) {
    const current = stateRef.current;
    if (trainingLock.current) return;
    if (current.connection !== "online") {
      toast(
        "Model updates wait for backhaul. Existing local scenarios remain available.",
      );
      if (scheduled)
        update({
          nextRunAt: nextRun(current.cadence),
          runs: [
            {
              id: Date.now(),
              date: new Date().toISOString(),
              status: "skipped",
              detail: "Backhaul unavailable; active model retained.",
            },
            ...current.runs,
          ],
        });
      return;
    }
    if (scheduled && !nextData) {
      update({
        nextRunAt: nextRun(current.cadence),
        runs: [
          {
            id: Date.now(),
            date: new Date().toISOString(),
            status: "skipped",
            detail: "No new eligible sessions since the last check.",
          },
          ...current.runs,
        ],
      });
      return;
    }
    trainingLock.current = true;
    setTraining(true);
    setTimeout(() => {
      try {
        const extra = current.extraSessions + (nextData ? 2 : 0),
          version = Math.max(...current.models.map((m) => m.version)) + 1;
        const active = current.models.find((m) => m.id === current.championId);
        const candidate = trainModel(generateSessions(ASSET_ID, 60 + extra), {
          version,
          referenceModel: active,
        });
        const gate = evaluateCandidate(candidate, active),
          promote = gate.promote && current.autoPromote;
        update((prev) => ({
          extraSessions: extra,
          models: [...prev.models, candidate],
          championId: promote ? candidate.id : prev.championId,
          nextRunAt: nextRun(prev.cadence),
          runs: [
            {
              id: Date.now(),
              date: new Date().toISOString(),
              status: promote
                ? "promoted"
                : candidate.passed
                  ? "retained for review"
                  : "rejected",
              detail: gate.reason + " Candidate " + candidate.id + ".",
            },
            ...prev.runs,
          ],
        }));
        toast(
          promote
            ? "A validated new model is now active for Olive."
            : "Candidate checked. The active model has been retained.",
        );
      } catch (e) {
        update((prev) => ({
          runs: [
            {
              id: Date.now(),
              date: new Date().toISOString(),
              status: "failed",
              detail: e.message,
            },
            ...prev.runs,
          ],
          nextRunAt: nextRun(prev.cadence),
        }));
        toast(e.message);
      }
      setTraining(false);
      trainingLock.current = false;
    }, 900);
  }
  useEffect(() => {
    const timer = setInterval(() => {
      if (Date.now() >= new Date(stateRef.current.nextRunAt).getTime())
        runTraining(false, true);
    }, 30000);
    return () => clearInterval(timer);
  }, []);
  function reset() {
    const fresh = initialState();
    setS(fresh);
    go("overview");
    toast("Demo reset. Olive is ready for a fresh presentation.");
  }
  const ctx = {
    s,
    update,
    go,
    toast,
    status,
    reading,
    events,
    champion,
    runTraining,
    training,
    reset,
  };
  const pages = {
    overview: Overview,
    car: MyCar,
    protection: Protection,
    history: HistoryPage,
    care: Care,
    workshop: Workshop,
    simulation: Simulation,
    learning: Learning,
    garage: Garage,
    devices: Devices,
    setup: Setup,
    settings: SettingsPage,
    help: Help,
    welcome: Welcome,
  };
  const Page = pages[page];
  const navItem = ([id, label, Icon]) => (
    <button
      key={id}
      className={"nav-item " + (page === id ? "active" : "")}
      onClick={() => go(id)}
      aria-current={page === id ? "page" : undefined}
    >
      <Icon size={19} />
      <span>{label}</span>
      {id === "care" && status.coolingIssue && <small>1</small>}
      {page === id && <i />}
    </button>
  );
  return (
    <>
      <a
        className="skip-link"
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          content.current?.focus();
        }}
      >
        Skip to content
      </a>
      {drawer && (
        <button
          className="drawer-backdrop"
          aria-label="Close navigation"
          onClick={() => setDrawer(false)}
        />
      )}
      <aside
        className={"sidebar " + (drawer ? "open" : "")}
        aria-label="Main navigation"
      >
        <div className="brand">
          <button onClick={() => go("welcome")} aria-label="About Auralis">
            <img src="./mark.svg" alt="" />
            <span>
              auralis<span className="brand-dot">.</span>
            </span>
          </button>
          <button
            className="mobile-close icon-button"
            aria-label="Close navigation"
            onClick={() => setDrawer(false)}
          >
            <X size={20} />
          </button>
        </div>
        <button className="car-switch" onClick={() => go("garage")}>
          <span className="mini-car">
            <Car size={22} />
          </span>
          <span>
            <strong>Olive</strong>
            <small>Auralis One</small>
          </span>
          <ChevronDown size={15} />
        </button>
        <p className="nav-label">MY EVERYDAY</p>
        <nav>
          {primary.map(navItem)}
          <p className="nav-label">A LITTLE DEEPER</p>
          {secondary.map(navItem)}
          {s.role === "mechanic" && navItem(["workshop", "Workshop", Wrench])}
          {navItem(["devices", "My kit", Radio])}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <span className="small-spark">✦</span>
            <strong>Your car. Its own story.</strong>
            <p>Thoughtfully connected.</p>
          </div>
          {navItem(["settings", "Settings", Settings])}
          {navItem(["help", "Help & guide", HelpCircle])}
          <button className="profile" onClick={() => go("settings")}>
            <span className="avatar">{s.name.slice(0, 1).toUpperCase()}F</span>
            <span>
              <strong>{s.name}</strong>
              <small>
                {s.role === "owner" ? "Car owner" : "Mechanic workspace"}
              </small>
            </span>
            <ChevronRight size={15} />
          </button>
        </div>
      </aside>
      <div className="app-shell" inert={drawer ? true : undefined}>
        <div className="studio-masthead">
          <button className="studio-brand" onClick={() => go("overview")} aria-label="Auralis home"><img src="./mark.svg" alt=""/>auralis<span>®</span></button>
          <nav className="studio-nav" aria-label="Desktop navigation">
            {[["overview","Monitor"],["protection","Protect"],["history","History"],["care","Care"],["simulation","What if"]].map(([id,label])=><button key={id} onClick={()=>go(id)} aria-current={page===id?"page":undefined} className={page===id?"active":""}>{label}</button>)}
            <details className="studio-more" key={page}><summary>More <ChevronDown size={14}/></summary><div>{[["car","My car"],["garage","Garage"],["learning","My car’s model"],["workshop","Workshop"],["devices","My kit"],["setup","Connect a kit"],["settings","Settings"],["help","Help & guide"],["welcome","About Auralis"]].map(([id,label])=><button key={id} onClick={()=>go(id)}>{label}</button>)}<a href="./presentation/index.html">Project presentation</a></div></details>
          </nav>
          <button className="studio-profile" onClick={()=>go("settings")}><span className="avatar">AF</span><span><strong>{s.name}</strong><small>{s.role === "owner" ? "Car owner" : "Mechanic"}</small></span><ChevronDown size={14}/></button>
        </div>
        <header className="topbar">
          <button
            className="mobile-menu icon-button"
            onClick={() => setDrawer(true)}
            aria-label="Open navigation"
          >
            <Menu size={21} />
          </button>
          <div className="breadcrumb">
            <span>My garage</span>
            <ChevronRight size={13} />
            <strong>{routes[page] || "Not found"}</strong>
          </div>
          <span className="mobile-wordmark">auralis.</span>
          <div className="top-actions">
            <span className="demo-label">
              <i />
              Generated-data demo
            </span>
            <label className="role-switch">
              <Wrench size={15} />
              <select
                aria-label="Experience role"
                value={s.role}
                onChange={(e) => update({ role: e.target.value })}
              >
                <option value="owner">Owner view</option>
                <option value="mechanic">Mechanic view</option>
              </select>
            </label>
            <button
              className={"icon-button " + (demo ? "pressed" : "")}
              aria-label="Demo scenarios"
              onClick={() => {
                setDemo(!demo);
                setNotices(false);
              }}
            >
              <SlidersHorizontal size={19} />
            </button>
            <button
              className="notification-button icon-button"
              aria-label="Notifications"
              onClick={() => {
                setNotices(!notices);
                setDemo(false);
              }}
            >
              <Bell size={20} />
              {status.coolingIssue && <i />}
            </button>
          </div>
          {demo && (
            <div className="top-popover demo-popover">
              <div className="card-head">
                <h3>Explore a demo state</h3>
                <button
                  className="icon-button"
                  aria-label="Close demo scenarios"
                  onClick={() => setDemo(false)}
                >
                  <X size={17} />
                </button>
              </div>
              <p>Generated observations. No hardware changes.</p>
              <label className="field">
                Vehicle situation
                <select
                  value={s.scenario}
                  onChange={(e) => {
                    update({ scenario: e.target.value });
                    toast("Demo vehicle state updated.");
                  }}
                >
                  <option value="parked">Parked · cooling attention</option>
                  <option value="healthy">Normal readings</option>
                  <option value="unlocked">Parked · rear door unlocked</option>
                  <option value="movement">Unexpected movement</option>
                  <option value="missing">Missing flow sensor</option>
                </select>
              </label>
              <label className="field">
                Connection
                <select
                  value={s.connection}
                  onChange={(e) => update({ connection: e.target.value })}
                >
                  <option value="online">Cloud connected</option>
                  <option value="local">Local only</option>
                  <option value="offline">Disconnected</option>
                </select>
              </label>
              <Button variant="soft" onClick={() => go("protection")}>
                View protection state
              </Button>
            </div>
          )}
          {notices && (
            <div className="top-popover">
              <div className="card-head">
                <h3>Your updates</h3>
                <button
                  className="icon-button"
                  aria-label="Close notifications"
                  onClick={() => setNotices(false)}
                >
                  <X size={17} />
                </button>
              </div>
              {status.coolingIssue && s.notifications.care && (
                <button className="notice-item" onClick={() => go("care")}>
                  <HeartPulse size={20} />
                  <span>
                    <strong>Cooling needs a closer look</strong>
                    <small>Generated care observation · Olive</small>
                  </span>
                  <ChevronRight size={14} />
                </button>
              )}
              {!status.locked && s.notifications.locks && (
                <button
                  className="notice-item"
                  onClick={() => go("protection")}
                >
                  <ShieldCheck size={20} />
                  <span>
                    <strong>Rear left reports unlocked</strong>
                    <small>Monitoring only · no lock action</small>
                  </span>
                </button>
              )}
              {status.moving && s.notifications.movement && (
                <button
                  className="notice-item"
                  onClick={() => go("protection")}
                >
                  <Radio size={20} />
                  <span>
                    <strong>Unexpected movement</strong>
                    <small>Check the observation</small>
                  </span>
                </button>
              )}
              <button className="notice-item" onClick={() => go("learning")}>
                <BrainCircuit size={20} />
                <span>
                  <strong>Olive’s model is ready</strong>
                  <small>Inspect the active version and its limits</small>
                </span>
                <ChevronRight size={14} />
              </button>
              <p className="microcopy">
                In-app demo updates. No real push service.
              </p>
            </div>
          )}
        </header>
        <main id="main-content" ref={content} tabIndex={-1}>
          <div className="mobile-demo">
            <i />
            Interactive demo · generated data
          </div>
          {!status.online && (
            <div className="connection-banner">
              <WifiOff size={17} />
              <span>
                {s.connection === "local"
                  ? "Local view · remote notifications and model updates are unavailable."
                  : "Connection interrupted · showing last known readings. History remains buffered in the device scenario."}
              </span>
              <button onClick={() => go("devices")}>
                Connection details <ArrowRight size={14} />
              </button>
            </div>
          )}
          {Page ? (
            <Page {...ctx} />
          ) : (
            <div className="empty">
              <h1>That page isn’t here.</h1>
              <Button onClick={() => go("overview")}>Back to Olive</Button>
            </div>
          )}
          <footer className="app-footer">
            <span>
              auralis. <small>Your car, understood.</small>
            </span>
            <span>
              Original EV kit · Synthetic observations ·{" "}
              <button onClick={() => go("help")}>How this demo works</button>
            </span>
          </footer>
        </main>
      </div>
      <nav
        className="mobile-nav"
        aria-label="Mobile navigation"
        inert={drawer ? true : undefined}
      >
        {[
          ["overview", "Home", House],
          ["car", "My car", Car],
          ["protection", "Protect", ShieldCheck],
          ["care", "Care", HeartPulse],
        ].map(([id, name, Icon]) => (
          <button
            key={id}
            onClick={() => go(id)}
            aria-current={page === id ? "page" : undefined}
            className={page === id ? "active" : ""}
          >
            <Icon size={20} />
            <span>{name}</span>
          </button>
        ))}
        <button
          onClick={() => setDrawer(true)}
          className={!primary.some((r) => r[0] === page) ? "active" : ""}
        >
          <MoreHorizontal size={21} />
          <span>More</span>
        </button>
      </nav>
      {message && (
        <div className="toast" role="status">
          <Check size={18} />
          <span>{message}</span>
          <button aria-label="Dismiss message" onClick={() => setMessage("")}>
            <X size={15} />
          </button>
        </div>
      )}
    </>
  );
}
