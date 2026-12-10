import React, { useState } from "react";
import {
  Wifi,
  WifiOff,
  Radio,
  BatteryMedium,
  HardDrive,
  ArrowUpRight,
  ArrowRight,
  Check,
  Plus,
  QrCode,
  ShieldCheck,
  Download,
  RefreshCw,
  LockKeyhole,
  BookOpen,
  HelpCircle,
  ChevronDown,
  ChevronRight,
  Car,
  Satellite,
  MapPin,
  Layers,
  ScanLine,
  Settings2,
  Mail,
  ExternalLink,
  AlertTriangle,
} from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardHead,
  PageTitle,
  Progress,
  Toggle,
  Steps,
  Stat,
  Empty,
} from "../components/UI.jsx";
import { downloadFile, generateSessions, components } from "../lib/data.js";
import VehicleView from "../components/VehicleView.jsx";
export function Garage({ s, go, update }) {
  return (
    <>
      <PageTitle
        eyebrow="YOUR GARAGE"
        title="Every car has its own story."
        description="Keep each vehicle, its history and its learning model together."
        action={
          <Button icon={Plus} onClick={() => go("setup")}>
            Connect a kit
          </Button>
        }
      />
      <div className="two-grid">
        <Card className="garage-vehicle">
          <div className="card-head">
            <div>
              <Badge tone="good" dot>
                Selected vehicle
              </Badge>
              <h2>Olive</h2>
              <p>Auralis One · 2026 · AUR-001</p>
            </div>
            <Car size={26} />
          </div>
          <VehicleView
            mode="exterior"
            onMode={(mode) => {
              update({ mode });
              go("car");
            }}
            selected={null}
            onSelect={(selected) => {
              update({ selected });
              go("car");
            }}
            compact
          />
          <div className="garage-stats">
            <span>
              <strong>12,842</strong>km
            </span>
            <span>
              <strong>60+</strong>learning sessions
            </span>
            <span>
              <strong>78%</strong>charge
            </span>
          </div>
          <Button onClick={() => go("overview")} icon={ArrowRight}>
            Open Olive
          </Button>
        </Card>
        <Card className="add-vehicle">
          <div className="add-circle">
            <Plus size={32} />
          </div>
          <h2>A home for your next car.</h2>
          <p>
            Each supported vehicle gets a private identity, a separate history
            and its own model. This presentation includes one original demo
            vehicle.
          </p>
          <Button variant="secondary" icon={QrCode} onClick={() => go("setup")}>
            Try kit setup
          </Button>
          <p className="microcopy">
            No production account or physical kit is connected.
          </p>
        </Card>
      </div>
      <Card>
        <CardHead title="Three ways to connect" />
        <div className="three-grid edition-grid">
          <div>
            <span>01</span>
            <h3>Ready-to-use kit</h3>
            <p>
              A prepared extension for a supported car. An installer places and
              verifies its labeled sensors.
            </p>
          </div>
          <div>
            <span>02</span>
            <h3>Manufacturer platform</h3>
            <p>
              Approved catalogs and secure commissioning across a vehicle
              family.
            </p>
          </div>
          <div>
            <span>03</span>
            <h3>Development studio</h3>
            <p>
              Controlled sensor and model experiments, with reviewed packages
              before release.
            </p>
          </div>
        </div>
      </Card>
    </>
  );
}
export function Devices({ s, update, toast }) {
  const [syncing, setSyncing] = useState(false),
    [progress, setProgress] = useState(0),
    [catalog, setCatalog] = useState(null);
  function sync() {
    if (s.connection !== "online") {
      toast("Reconnect to cloud backhaul before uploading the local buffer.");
      return;
    }
    setSyncing(true);
    setProgress(0);
    let p = 0;
    const t = setInterval(() => {
      p += 20;
      setProgress(p);
      if (p >= 100) {
        clearInterval(t);
        setSyncing(false);
        update({ connection: "online" });
        toast("Demo buffer synchronized. Original sample times preserved.");
      }
    }, 220);
  }
  return (
    <>
      <PageTitle
        eyebrow="THE CONNECTION BEHIND THE EXPERIENCE"
        title="Your Auralis kit."
        description="See what is connected, powered and safely stored."
        action={
          <Badge tone={s.connection === "offline" ? "neutral" : "good"} dot>
            {s.connection === "offline" ? "Local only" : "Cloud connected"}
          </Badge>
        }
      />
      <div className="three-grid">
        <Card>
          <Stat
            icon={Radio}
            label="Gateway"
            value="Ready"
            detail="ESP gateway · KIT-EV-01 / r2"
          />
          <div className="device-illustration">
            <svg
              viewBox="0 0 240 100"
              role="img"
              aria-label="Illustration of the extension gateway"
            >
              <rect
                x="57"
                y="17"
                width="124"
                height="69"
                rx="14"
                fill="#234d40"
              />
              <rect
                x="67"
                y="27"
                width="104"
                height="49"
                rx="9"
                fill="#3c6857"
              />
              <path d="M86 62 99 37h8l11 25h-9l-7-16-8 16Z" fill="#cee5b6" />
              <circle cx="151" cy="43" r="4" fill="#cde3a9" />
              <path d="M22 50h35m124 0h35" stroke="#8aa18e" strokeWidth="7" />
              <path d="M35 50v35m168-35V15" stroke="#8aa18e" strokeWidth="3" />
            </svg>
          </div>
          <Badge tone="neutral">One gateway + one zone node</Badge>
        </Card>
        <Card>
          <Stat
            icon={BatteryMedium}
            label="Independent power"
            value="84"
            unit="%"
            detail="Ignition off · monitoring stays powered"
          />
          <Progress value={84} />
          <p className="muted">
            24 Wh illustrative usable energy store. Estimated reserve depends on
            actual radio and GNSS usage.
          </p>
          <p className="microcopy">
            Protection, safe charging and voltage regulation belong to the
            production power module.
          </p>
        </Card>
        <Card>
          <Stat
            icon={HardDrive}
            label="Offline buffer"
            value={progress === 100 ? "0" : "14"}
            unit="MB"
            detail="72 hour design target at the commissioned profile"
          />
          <Progress value={syncing ? progress : progress === 100 ? 0 : 18} />
          <Button
            variant="soft"
            icon={RefreshCw}
            onClick={sync}
            disabled={syncing}
          >
            {syncing ? "Uploading " + progress + "%" : "Sync demo buffer"}
          </Button>
          <p className="microcopy">
            A demonstration of resumable synchronization, not a physical SD-card
            transfer.
          </p>
        </Card>
      </div>
      <div className="two-grid">
        <Card>
          <CardHead title="Connection" />
          <div className="connection-options">
            {[
              [
                "online",
                "Cloud connected",
                "Remote viewing and model updates available.",
                Wifi,
              ],
              [
                "local",
                "Local connection",
                "Nearby app connection; no remote backhaul.",
                Radio,
              ],
              [
                "offline",
                "Disconnected",
                "Show last known state and preserve history.",
                WifiOff,
              ],
            ].map(([id, title, desc, Icon]) => (
              <button
                className={s.connection === id ? "selected" : ""}
                onClick={() => {
                  update({ connection: id });
                  toast(
                    "Demo connection changed to " + title.toLowerCase() + ".",
                  );
                }}
                key={id}
              >
                <Icon size={22} />
                <span>
                  <strong>{title}</strong>
                  <small>{desc}</small>
                </span>
                {s.connection === id && <Check size={18} />}
              </button>
            ))}
          </div>
          <div className="note">
            These controls simulate device states. Browser hardware discovery
            and real local authentication are backend/device integration work.
          </div>
        </Card>
        <Card>
          <CardHead
            title="Signal checklist"
            action={<Badge tone="good">9 groups available</Badge>}
          />
          <div className="signal-list">
            {components
              .filter((c) => c.state !== "unknown")
              .map((c) => (
                <div key={c.id}>
                  <Check size={15} />
                  <span>{c.name}</span>
                  <small>Demo signal</small>
                </div>
              ))}
          </div>
        </Card>
      </div>
      <Card>
        <CardHead
          title="Approved catalog"
          action={<Badge tone="good">KIT-EV-01 / r2</Badge>}
        />
        <div className="catalog-grid">
          {[
            [
              "KIT-EV-01",
              "Auralis One demonstrator",
              "Full low-voltage thermal and protection kit.",
            ],
            [
              "RETRO-P01",
              "Parked protection",
              "GPS, lock position, motion and independent power.",
            ],
          ].map(([id, name, desc]) => (
            <div className="catalog-card" key={id}>
              <Layers size={24} />
              <div>
                <h3>{name}</h3>
                <small>{id}</small>
                <p>{desc}</p>
              </div>
              <Button
                variant="secondary"
                onClick={() => setCatalog(catalog === id ? null : id)}
              >
                Review package
              </Button>
            </div>
          ))}
        </div>
        {catalog && (
          <div className="catalog-details">
            <h3>
              {catalog === "KIT-EV-01"
                ? "Installed package contents"
                : "Alternative package · compatibility review required"}
            </h3>
            <p>
              {catalog === "KIT-EV-01"
                ? "Gateway, zone node, temperature probes, current and voltage channels, flow meter, encoder, IMU, GNSS, door-closure and lock-position sensors, protected dedicated supply."
                : "The protection-only package cannot provide battery or cooling measurements. Switching requires a new validated binding and would make the current thermal model incompatible."}
            </p>
            <p className="microcopy">
              Catalog changes preserve the old vehicle history. No arbitrary
              firmware is flashed from this demo.
            </p>
          </div>
        )}
      </Card>
    </>
  );
}
export function Setup({ s, update, go, toast }) {
  const [step, setStep] = useState(0),
    [code, setCode] = useState(""),
    [error, setError] = useState(""),
    [checks, setChecks] = useState({}),
    [name, setName] = useState("Olive");
  function claim() {
    if (code.trim().toUpperCase() !== "AUR-001-DEMO") {
      setError("That demo code was not recognized. Use AUR-001-DEMO.");
      return;
    }
    setError("");
    setStep(1);
  }
  const ready = Object.values(checks).filter(Boolean).length === 4;
  return (
    <>
      <PageTitle
        eyebrow="A SIMPLE START"
        title="Let’s meet your car."
        description="A guided preview of connecting a supported Auralis kit."
      />
      <Card className="setup-card">
        <Steps
          items={["Identify", "Check", "Personalize", "Ready"]}
          current={step}
        />
        {step === 0 ? (
          <div className="setup-step">
            <div className="qr-illustration">
              <ScanLine size={68} />
            </div>
            <h2>Find the code on your kit.</h2>
            <p>
              Your code identifies the extension. Real activation also requires
              account authentication and private proof of ownership.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                claim();
              }}
            >
              <label className="field">
                Demo activation code
                <input
                  autoComplete="off"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="AUR-001-DEMO"
                />
              </label>
              {error && (
                <p className="field-error" role="alert">
                  {error}
                </p>
              )}
              <div className="button-row">
                <Button type="submit" icon={ArrowRight}>
                  Continue
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setCode("AUR-001-DEMO")}
                >
                  Fill demo code
                </Button>
              </div>
            </form>
            <p className="microcopy">
              Camera scanning is not connected. This form demonstrates the claim
              and error states.
            </p>
          </div>
        ) : step === 1 ? (
          <div className="setup-step">
            <ShieldCheck size={40} />
            <h2>A quick check, before we begin.</h2>
            <p>Confirm each installation requirement in this guided demo.</p>
            {[
              ["power", "The independent supply is fitted and powered"],
              ["locks", "Lock position and door closure are separate signals"],
              ["gps", "The GPS has a valid, timestamped fix"],
              ["sensors", "Each sensor matches its labeled location"],
            ].map(([k, l]) => (
              <label className="check-label large" key={k}>
                <input
                  type="checkbox"
                  checked={!!checks[k]}
                  onChange={(e) =>
                    setChecks({ ...checks, [k]: e.target.checked })
                  }
                />
                {l}
              </label>
            ))}
            <div className="button-row">
              <Button onClick={() => setStep(2)} disabled={!ready}>
                Continue
              </Button>
              <Button variant="ghost" onClick={() => setStep(0)}>
                Back
              </Button>
            </div>
          </div>
        ) : step === 2 ? (
          <div className="setup-step">
            <h2>Make it feel like yours.</h2>
            <label className="field">
              Vehicle nickname
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={30}
              />
            </label>
            <div className="note">
              This presentation’s vehicle is Olive, AUR-001. Your nickname is
              saved as kit metadata; the seeded vehicle identity and its history
              remain unchanged.
            </div>
            <p>
              Archive history and weekly model checks are included in this
              setup.
            </p>
            <div className="button-row">
              <Button
                onClick={() => {
                  update({
                    onboarded: true,
                    claimedKit: {
                      id: "AUR-001",
                      nickname: name || "Olive",
                      date: new Date().toISOString(),
                    },
                  });
                  setStep(3);
                }}
              >
                Finish demo setup
              </Button>
              <Button variant="ghost" onClick={() => setStep(1)}>
                Back
              </Button>
            </div>
          </div>
        ) : (
          <div className="setup-step success-step">
            <span className="success-mark">
              <Check size={36} />
            </span>
            <h2>You’re ready to explore.</h2>
            <p>
              The demo kit is now bound to AUR-001. The same car identity
              connects monitoring, history and its personal model.
            </p>
            <Button icon={ArrowRight} onClick={() => go("overview")}>
              Meet Olive
            </Button>
          </div>
        )}
      </Card>
    </>
  );
}
export function Settings({ s, update, toast, reset }) {
  const [name, setName] = useState(s.name),
    [confirm, setConfirm] = useState(false);
  return (
    <>
      <PageTitle
        eyebrow="MAKE YOURSELF AT HOME"
        title="Your preferences."
        description="Simple controls for the experience and your data."
      />
      <div className="two-grid">
        <Card>
          <CardHead title="Your profile" />
          <form
            onSubmit={(e) => {
              e.preventDefault();
              update({ name: name.trim() || "Abdullah" });
              toast("Profile name saved.");
            }}
          >
            <label className="field">
              First name
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={40}
              />
            </label>
            <Button type="submit" variant="secondary">
              Save profile
            </Button>
          </form>
          <div className="divider" />
          <label className="field">
            Workspace
            <select
              value={s.role}
              onChange={(e) => update({ role: e.target.value })}
            >
              <option value="owner">Car owner · simple everyday view</option>
              <option value="mechanic">
                Mechanic · evidence and model tools
              </option>
            </select>
          </label>
          <p className="microcopy">
            Demo role switching changes the presentation. Production permissions
            must be enforced by a backend.
          </p>
        </Card>
        <Card>
          <CardHead title="Notifications" />
          {[
            ["care", "Care reminders"],
            ["locks", "Parked lock observations"],
            ["movement", "Unexpected movement"],
            ["power", "Independent supply warnings"],
          ].map(([k, label]) => (
            <Toggle
              key={k}
              label={label}
              checked={s.notifications[k]}
              onChange={(v) =>
                update({ notifications: { ...s.notifications, [k]: v } })
              }
            />
          ))}
          <p className="microcopy">
            Preferences are saved locally. This project does not send push
            notifications.
          </p>
        </Card>
        <Card>
          <CardHead
            title="Your history belongs to you"
            action={<ShieldCheck size={23} />}
          />
          <p className="muted">
            Core archive: 12 months of configured raw observations, with
            summaries and model lineage retained under the ownership policy.
            This demo stores generated records in your browser.
          </p>
          <div className="button-row">
            <Button
              variant="secondary"
              icon={Download}
              onClick={() =>
                downloadFile(
                  "Auralis-demo-export.json",
                  JSON.stringify(
                    {
                      exportedAt: new Date().toISOString(),
                      state: s,
                      sessions: generateSessions(
                        "AUR-001",
                        60 + s.extraSessions,
                      ),
                    },
                    null,
                    2,
                  ),
                )
              }
            >
              Export my demo data
            </Button>
            <Button variant="ghost" onClick={() => setConfirm(true)}>
              Reset demo
            </Button>
          </div>
          {confirm && (
            <div className="confirm-box">
              <strong>Delete this browser’s demo changes?</strong>
              <p>
                Saved scenarios, notes, settings and trained versions will be
                reset. Export first if you want to keep them.
              </p>
              <div className="button-row">
                <Button variant="danger" onClick={reset}>
                  Reset everything
                </Button>
                <Button variant="secondary" onClick={() => setConfirm(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </Card>
        <Card>
          <CardHead title="Designed to feel at home" />
          <div className="preference-row">
            <span>Appearance</span>
            <Badge tone="neutral">Light</Badge>
          </div>
          <div className="preference-row">
            <span>Language in this deliverable</span>
            <Badge tone="neutral">English</Badge>
          </div>
          <div className="preference-row">
            <span>Motion</span>
            <span>Follows device accessibility preference</span>
          </div>
          <p className="microcopy">
            Arabic and full RTL localization remain a production task. Touch
            targets, keyboard focus, responsive layouts and reduced-motion
            styles are included.
          </p>
        </Card>
      </div>
    </>
  );
}
const faqs = [
  [
    "Is this connected to a real car?",
    "No. Every reading, journey and location is generated for this presentation. Training and scenario calculations execute locally, but they use synthetic sessions.",
  ],
  [
    "Can I lock the car from Auralis?",
    "No. Auralis reads lock position and door closure and can notify in the connected product. It never sends lock, unlock or immobilizer commands.",
  ],
  [
    "Does the extension work when the car is off?",
    "The product requires a dedicated protected energy store and independent supply path. The demo shows an estimated reserve. Actual runtime must be sized and tested using measured loads.",
  ],
  [
    "How does my car’s model improve?",
    "Eligible new sessions create a candidate model on a daily or weekly schedule. Later sessions are held out for validation. The current model stays active if the candidate fails or regresses.",
  ],
  [
    "Does a successful repair scenario prove the cause?",
    "No. A prediction tests an assumption within model limits. A mechanic must inspect the vehicle, confirm the cause and record the result.",
  ],
  [
    "What happens without internet?",
    "The device stores observations locally and supports an authenticated nearby view. Remote alerts and cloud training wait for backhaul. The demo lets you explore these states without connecting hardware.",
  ],
  [
    "Can it predict battery failure or every future problem?",
    "No. This demonstration supports a bounded five-minute thermal trajectory. Battery aging, remaining life and other components require their own inputs, labels and validated models.",
  ],
  [
    "Can it learn while this demo is closed?",
    "No. Browsers cannot guarantee unattended model jobs. The demo checks the schedule while open; production needs server scheduling, durable storage and workers.",
  ],
];
export function Help({ go }) {
  const [open, setOpen] = useState(0);
  return (
    <>
      <PageTitle
        eyebrow="WE’LL KEEP IT SIMPLE"
        title="A little clarity goes a long way."
        description="What Auralis does, what it means, and where the demonstration ends."
      />
      <div className="two-grid">
        <Card>
          <CardHead title="A quick tour" />
          <div className="help-tour">
            {[
              [
                "car",
                "Explore the car",
                "Switch between exterior, inside and digital views.",
              ],
              [
                "protection",
                "Check parked protection",
                "Read locks, location and independent power.",
              ],
              [
                "history",
                "Revisit a moment",
                "Search history and play the morning trip.",
              ],
              [
                "workshop",
                "Follow a care item",
                "Compare evidence and choose a plausible cause.",
              ],
              [
                "simulation",
                "Try a repair scenario",
                "Run and save a five-minute thermal comparison.",
              ],
              [
                "learning",
                "Update Olive’s model",
                "Add demo sessions, fit a candidate and inspect validation.",
              ],
            ].map(([id, title, desc], i) => (
              <button key={id} onClick={() => go(id)}>
                <span>{i + 1}</span>
                <div>
                  <strong>{title}</strong>
                  <small>{desc}</small>
                </div>
                <ArrowUpRight size={17} />
              </button>
            ))}
          </div>
        </Card>
        <Card>
          <CardHead title="Good questions" />
          {faqs.map(([q, a], i) => (
            <div className="faq" key={q}>
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
              >
                {q}
                <ChevronDown size={17} />
              </button>
              {open === i && <p>{a}</p>}
            </div>
          ))}
        </Card>
      </div>
      <Card className="inline-callout">
        <BookOpen size={28} />
        <div>
          <h3>Built for your team to continue.</h3>
          <p>
            The project README includes launch commands, presentation steps,
            testing notes and the production integration map.
          </p>
        </div>
        <Button variant="secondary" onClick={() => go("welcome")}>
          About Auralis
        </Button>
      </Card>
    </>
  );
}
export function Welcome({ go }) {
  return (
    <div className="welcome">
      <span className="eyebrow">INTRODUCING AURALIS</span>
      <h1>
        Your car.
        <br />A little more understood.
      </h1>
      <p>
        A calm companion for the journeys, the quiet moments,
        <br />
        and everything your car can teach you along the way.
      </p>
      <div className="button-row">
        <Button onClick={() => go("overview")} icon={ArrowRight}>
          Explore the experience
        </Button>
        <Button variant="secondary" onClick={() => go("setup")} icon={QrCode}>
          Connect a demo kit
        </Button>
      </div>
      <div className="welcome-model">
        <VehicleView
          mode="exterior"
          onMode={() => go("car")}
          selected={null}
          onSelect={() => go("car")}
        />
      </div>
      <div className="three-grid">
        <div>
          <ShieldCheck size={25} />
          <h3>Peace of mind, parked.</h3>
          <p>
            Lock observations, your last parked location and a supply that stays
            awake.
          </p>
        </div>
        <div>
          <HistoryIcon />
          <h3>A story worth keeping.</h3>
          <p>
            Connected history that makes the next inspection easier to
            understand.
          </p>
        </div>
        <div>
          <Layers size={25} />
          <h3>Learning your car.</h3>
          <p>
            An individual model, checked before every update, with clear limits.
          </p>
        </div>
      </div>
      <p className="microcopy">
        Interactive concept · original 3D kit · generated data
      </p>
    </div>
  );
}
function HistoryIcon() {
  return <RefreshCw size={25} />;
}
