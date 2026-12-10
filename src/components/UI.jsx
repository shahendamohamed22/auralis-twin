import React, { useId } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  MapPin,
  Navigation,
  ShieldCheck,
  Car,
  AlertCircle,
} from "lucide-react";
export const IconButton = ({ icon: Icon, label, ...props }) => (
  <button className="icon-button" aria-label={label} {...props}>
    <Icon size={19} />
  </button>
);
export function Button({
  children,
  icon: Icon,
  variant = "primary",
  className = "",
  ...props
}) {
  return (
    <button className={"button " + variant + " " + className} {...props}>
      {Icon && <Icon size={16} />}
      <span>{children}</span>
    </button>
  );
}
export function Badge({ children, tone = "good", dot = false }) {
  return (
    <span className={"badge " + tone}>
      {dot && <i />}
      {children}
    </span>
  );
}
export function PageTitle({ eyebrow, title, description, action }) {
  return (
    <div className="page-title">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {action}
    </div>
  );
}
export function Card({ children, className = "", ...props }) {
  return (
    <section className={"card " + className} {...props}>
      {children}
    </section>
  );
}
export function CardHead({ title, kicker, action }) {
  return (
    <div className="card-head">
      <div>
        {kicker && <p className="eyebrow">{kicker}</p>}
        <h2>{title}</h2>
      </div>
      {action}
    </div>
  );
}
export function Empty({ title, children, icon: Icon = AlertCircle }) {
  return (
    <div className="empty">
      <Icon size={30} />
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}
export function Progress({ value, tone = "" }) {
  return (
    <div
      className={"progress " + tone}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <i style={{ width: Math.min(100, Math.max(0, value)) + "%" }} />
    </div>
  );
}
export function Toggle({ label, description, checked, onChange }) {
  return (
    <label className="toggle-row">
      <span>
        <strong>{label}</strong>
        {description && <small>{description}</small>}
      </span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className="switch" aria-hidden="true" />
    </label>
  );
}
export function Stat({ icon: Icon, label, value, unit, detail, tone }) {
  return (
    <div className={"stat " + (tone || "")}>
      <div className="stat-label">
        {Icon && <Icon size={16} />}
        <span>{label}</span>
      </div>
      <p>
        <strong>{value}</strong>
        {unit && <span>{unit}</span>}
      </p>
      {detail && <small>{detail}</small>}
    </div>
  );
}
export function LineChart({
  series,
  labels = ["Start", "1 min", "2 min", "3 min", "4 min", "5 min"],
  unit = "°C",
  height = 210,
  ymin,
  ymax,
  ariaLabel = "Data chart",
  legend = true,
}) {
  const id = useId().replaceAll(":", "");
  const W = 650,
    H = height,
    P = 35;
  const all = series.flatMap((s) => s.values.filter((v) => v !== null));
  const lo = ymin ?? Math.floor(Math.min(...all) - 1),
    hi = ymax ?? Math.ceil(Math.max(...all) + 1),
    range = hi - lo || 1;
  const x = (i, n) => P + (i * (W - P * 1.6)) / Math.max(1, n - 1),
    y = (v) => H - 30 - ((v - lo) / range) * (H - 48);
  return (
    <div className="chart">
      <svg viewBox={"0 0 " + W + " " + H} role="img" aria-label={ariaLabel}>
        <defs>
          {series.map((s, i) => (
            <linearGradient id={id + i} key={i} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={s.color} stopOpacity=".15" />
              <stop offset="100%" stopColor={s.color} stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>
        {[0, 1, 2, 3].map((n) => {
          const v = lo + (range * n) / 3;
          return (
            <g key={n}>
              <line
                x1={P}
                x2={W - 14}
                y1={y(v)}
                y2={y(v)}
                stroke="#e4ebe7"
                strokeDasharray="3 5"
              />
              <text x={P - 8} y={y(v) + 4} textAnchor="end" className="axis">
                {v.toFixed(range < 8 ? 1 : 0)}
              </text>
            </g>
          );
        })}
        {series.map((s, si) => {
          let path = "";
          let lifting = true;
          s.values.forEach((v, i) => {
            if (v === null) {
              lifting = true;
              return;
            }
            path +=
              (lifting ? "M" : "L") + x(i, s.values.length) + "," + y(v) + " ";
            lifting = false;
          });
          const fill = s.values.every((v) => v !== null)
            ? path +
              " L" +
              x(s.values.length - 1, s.values.length) +
              "," +
              (H - 30) +
              " L" +
              P +
              "," +
              (H - 30) +
              "Z"
            : "";
          return (
            <g key={s.name}>
              {series.length === 1 && fill && (
                <path d={fill} fill={"url(#" + id + si + ")"} />
              )}
              <path
                d={path}
                fill="none"
                stroke={s.color}
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={s.dashed ? "6 5" : undefined}
              />
            </g>
          );
        })}
        {labels.map((l, i) => (
          <text
            key={i}
            x={x(i, labels.length)}
            y={H - 6}
            textAnchor={
              i === 0 ? "start" : i === labels.length - 1 ? "end" : "middle"
            }
            className="axis"
          >
            {l}
          </text>
        ))}
      </svg>
      {legend && (
        <div className="chart-legend">
          {series.map((s) => (
            <span key={s.name}>
              <i style={{ background: s.color }} />
              {s.name}
            </span>
          ))}
          <small>{unit}</small>
        </div>
      )}
    </div>
  );
}
export function ParkingMap({ large = false, route = false }) {
  return (
    <div className={"parking-map " + (large ? "large" : "")}>
      <svg
        viewBox="0 0 600 360"
        role="img"
        aria-label="Illustrative parking map showing Olive in Zone B; not a real navigation map"
      >
        <defs>
          <pattern
            id="map-grid"
            width="30"
            height="30"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M30 0H0V30"
              fill="none"
              stroke="#e4ece2"
              strokeWidth=".5"
            />
          </pattern>
        </defs>
        <rect width="600" height="360" fill="#edf1e8" />
        <rect width="600" height="360" fill="url(#map-grid)" />
        <g fill="#dce8d6">
          <rect x="17" y="25" width="145" height="94" rx="18" />
          <rect x="440" y="207" width="150" height="120" rx="22" />
          <circle cx="400" cy="52" r="45" />
          <circle cx="75" cy="275" r="46" />
        </g>
        <g fill="#e2e7de" stroke="#d1dbcd" strokeWidth="2">
          <rect x="211" y="25" width="96" height="80" rx="5" />
          <rect x="337" y="134" width="71" height="121" rx="7" />
          <rect x="153" y="235" width="115" height="110" rx="6" />
          <rect x="453" y="44" width="126" height="81" rx="6" />
        </g>
        <g stroke="#fafcf8" fill="none" strokeWidth="30">
          <path d="M-10 158Q120 154 189 183T607 162" />
          <path d="M312 -20Q289 130 300 211T345 385" />
        </g>
        <g stroke="#d7dfd1" fill="none" strokeWidth="1">
          <path d="M-10 141Q120 137 189 166T607 145" />
          <path d="M-10 175Q120 171 189 200T607 179" />
        </g>
        <g fill="#cbdac1">
          <circle cx="40" cy="55" r="13" />
          <circle cx="75" cy="55" r="13" />
          <circle cx="110" cy="55" r="13" />
          <circle cx="40" cy="90" r="13" />
          <circle cx="75" cy="90" r="13" />
          <circle cx="110" cy="90" r="13" />
          <circle cx="485" cy="246" r="13" />
          <circle cx="532" cy="279" r="13" />
        </g>
        <text x="50" y="133" className="map-label">
          GARDEN WALK
        </text>
        <text x="428" y="198" className="map-label">
          PARK AVENUE
        </text>
        <text x="220" y="68" className="map-label">
          ZONE B
        </text>
        <text x="169" y="296" className="map-label">
          CAFÉ
        </text>
        {route && (
          <path
            d="M203 228L231 202L269 190L270 110"
            stroke="#377f69"
            strokeWidth="5"
            fill="none"
            strokeDasharray="7 7"
            className="route-path"
          />
        )}
        <circle
          cx="270"
          cy="110"
          r="32"
          fill="#27705b"
          opacity=".08"
          className="map-pulse"
        />
        <circle cx="270" cy="110" r="21" fill="#1e5a48" />
        <path d="M259 112v-5l3-5h16l3 5v8h-4v-3h-14v3h-4Z" fill="#e8f6db" />
        <circle cx="205" cy="230" r="8" fill="#fff" />
        <circle cx="205" cy="230" r="5" fill="#6c96bf" />
      </svg>
      <span className="map-demo">Illustrative map</span>
    </div>
  );
}
export function Steps({ items, current }) {
  return (
    <div className="steps">
      {items.map((s, i) => (
        <div key={s} className={i <= current ? "done" : ""}>
          <span>{i < current ? <Check size={14} /> : i + 1}</span>
          <small>{s}</small>
        </div>
      ))}
    </div>
  );
}
