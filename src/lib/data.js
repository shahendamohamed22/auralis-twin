export const ASSET_ID = "AUR-001";
export const DEMO_NOW = "2026-11-11T08:42:00Z";
export const vehicle = {
  id: ASSET_ID,
  name: "Olive",
  model: "Auralis One",
  year: 2026,
  plate: "AUR • 001",
  mileage: 12842,
  config: "KIT-EV-01 / r2",
  joined: "2026-09-12",
  location: "Garden parking · Zone B",
  battery: 78,
  range: 274,
};
export const components = [
  {
    id: "battery",
    name: "Drive battery",
    label: "Battery",
    value: "78",
    unit: "% charged",
    state: "good",
    position: "Under the cabin floor",
    sensor: "BMS connector + surface temperature probe",
    description: "Enough charge for your next journey.",
    detail: "312 V · 42.1 °C · demo 50 kWh pack",
    coverage: "Generated BMS and temperature readings",
    metric: "temperature",
  },
  {
    id: "motor",
    name: "Electric motor",
    label: "Motor",
    value: "38",
    unit: "°C",
    state: "good",
    position: "Rear axle",
    sensor: "Temperature, branch current and shaft encoder",
    description: "Motor readings are within their usual range.",
    detail: "0 rpm parked · 0 A · last-trip peak 53 °C",
    coverage: "Generated temperature, current and speed",
    metric: "motor",
  },
  {
    id: "cooling",
    name: "Cooling system",
    label: "Cooling",
    value: "2.2",
    unit: "L/min",
    state: "attention",
    position: "Front cooling loop",
    sensor: "Flow meter + inlet and outlet probes",
    description: "Coolant is moving more slowly than usual.",
    detail: "Expected at this load: 4.2–5.2 L/min · inlet 29 °C",
    coverage: "Generated flow and temperatures",
    metric: "flow",
  },
  {
    id: "inverter",
    name: "Power electronics",
    label: "Inverter",
    value: "36",
    unit: "°C",
    state: "good",
    position: "Front power module",
    sensor: "Surface temperature + approved power signal",
    description: "Power conversion temperature looks normal.",
    detail: "Generated temperature · no active warning",
    coverage: "Generated surface temperature",
    metric: "inverter",
  },
  {
    id: "doors",
    name: "Doors & locks",
    label: "Locks",
    value: "4 / 4",
    unit: "locked",
    state: "good",
    position: "Each door latch and door frame",
    sensor: "Separate lock-position and closure switches",
    description: "All four doors report closed and locked.",
    detail: "Read-only monitoring · actual lock state is separate from closure",
    coverage: "Four generated lock and closure signals",
    metric: "locks",
  },
  {
    id: "gps",
    name: "Parked location",
    label: "GPS",
    value: "8",
    unit: "m accuracy",
    state: "good",
    position: "Upper dashboard",
    sensor: "GNSS module with timestamp and fix quality",
    description: "Your parked location is available.",
    detail: "30.0444, 31.2357 · illustrative Cairo location",
    coverage: "Generated GNSS position",
    metric: "gps",
  },
  {
    id: "imu",
    name: "Movement sensor",
    label: "Motion",
    value: "Still",
    unit: "parked",
    state: "good",
    position: "Rigidly mounted in center chassis",
    sensor: "IMU with documented vehicle axes",
    description: "No unexpected movement in the demo session.",
    detail: "Motion observations do not prove theft or crash severity",
    coverage: "Generated 3-axis motion",
    metric: "motion",
  },
  {
    id: "gateway",
    name: "Auralis extension",
    label: "Extension",
    value: "Online",
    unit: "connected",
    state: "good",
    position: "Protected rear cabin compartment",
    sensor: "ESP gateway, SD buffer and zone node",
    description: "Your extension is collecting your car’s history.",
    detail: "Catalog r2 · last sync just now · 14 MB buffered",
    coverage: "Generated gateway diagnostics",
    metric: "device",
  },
  {
    id: "backup",
    name: "Independent power",
    label: "Backup power",
    value: "84",
    unit: "% reserve",
    state: "good",
    position: "Protected dedicated power enclosure",
    sensor: "Dedicated energy store + power supervision",
    description: "Protection stays powered while the car is off.",
    detail:
      "Approx. 67 h at the example 0.30 W parked load; not a tested rating",
    coverage: "Generated power reading and calculated estimate",
    metric: "power",
  },
  {
    id: "wheels",
    name: "Wheels & brakes",
    label: "Wheels",
    value: "—",
    unit: "not monitored",
    state: "unknown",
    position: "All four wheel corners",
    sensor: "No tire-pressure or brake sensor in this kit",
    description: "These parts need a physical check.",
    detail: "No inferred tire or brake health is shown",
    coverage: "Uninstrumented in this demonstration",
    metric: "none",
  },
];
export const initialEvents = [
  {
    id: "e1",
    date: "2026-11-11",
    time: "10:38",
    title: "Cooling needs a closer look",
    type: "care",
    component: "cooling",
    detail: "Flow stayed below Olive’s usual range after the morning trip.",
    severity: "attention",
    minute: 32,
  },
  {
    id: "e2",
    date: "2026-11-11",
    time: "10:31",
    title: "Parked at Garden parking",
    type: "trip",
    component: "gps",
    detail:
      "Zone B · last valid position saved with an 8 m estimated accuracy.",
    severity: "good",
    minute: 25,
  },
  {
    id: "e3",
    date: "2026-11-11",
    time: "10:31",
    title: "All doors report locked",
    type: "protection",
    component: "doors",
    detail:
      "Four lock-position signals confirmed. No control command was sent.",
    severity: "good",
    minute: 25,
  },
  {
    id: "e4",
    date: "2026-11-11",
    time: "10:06",
    title: "Morning journey",
    type: "trip",
    component: "motor",
    detail: "18.4 km · 25 minutes · 2.6 kWh · Home → Garden parking.",
    severity: "good",
    minute: 0,
  },
  {
    id: "e5",
    date: "2026-11-10",
    time: "22:10",
    title: "Charging finished",
    type: "energy",
    component: "battery",
    detail: "Added 12.4 kWh. Battery reached your recorded 80% level.",
    severity: "good",
    minute: 5,
  },
  {
    id: "e6",
    date: "2026-11-10",
    time: "03:00",
    title: "Personal model updated",
    type: "learning",
    component: "gateway",
    detail: "A new candidate passed the demo validation checks.",
    severity: "good",
    minute: 18,
  },
  {
    id: "e7",
    date: "2026-11-09",
    time: "16:22",
    title: "Connection restored",
    type: "device",
    component: "gateway",
    detail: "A buffered trip uploaded with its original timestamps.",
    severity: "good",
    minute: 10,
  },
  {
    id: "e8",
    date: "2026-11-06",
    time: "12:00",
    title: "Routine inspection recorded",
    type: "service",
    component: "wheels",
    detail:
      "Workshop checked tires and brakes. No sensor-based tire health is available.",
    severity: "good",
    minute: 0,
  },
];
export function seeded(seed = 82) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
export function historyTrace() {
  const rand = seeded(921);
  return Array.from({ length: 46 }, (_, i) => ({
    minute: i,
    time: `10:${String(6 + i).padStart(2, "0")}`,
    temperature: +(
      32 +
      Math.min(i, 32) * 0.31 +
      Math.sin(i * 0.4) * 0.5
    ).toFixed(1),
    flow: +(i < 26 ? 4.7 + rand() * 0.3 : 2.2 + rand() * 0.2).toFixed(2),
    battery: +(84 - Math.min(i, 25) * 0.24).toFixed(1),
    speed: i < 25 ? Math.max(0, 32 + 20 * Math.sin(i * 0.5)) : 0,
    locked: i >= 25,
    gap: i === 17 || i === 18,
  }));
}
export const trace = historyTrace();
export function generateSessions(asset = ASSET_ID, count = 60, start = 0) {
  const rand = seeded(113 + start * 79 + (asset === ASSET_ID ? 0 : 422));
  const sessions = [];
  for (let s = 0; s < count; s++) {
    const ambient = 19 + rand() * 15,
      inlet = ambient + 2 + rand() * 4,
      flow = 1.5 + rand() * 4.5,
      load = 0.8 + rand() * 3.2;
    let temperature = inlet + 4 + rand() * 8;
    const points = [];
    for (let k = 0; k < 90; k++) {
      const next =
        temperature +
        0.045 * load -
        0.00075 * flow * (temperature - inlet) -
        0.0008 * (temperature - ambient) +
        (rand() - 0.5) * 0.015;
      points.push({ temperature, next, ambient, inlet, flow, load, step: k });
      temperature = next;
    }
    sessions.push({
      id: `${asset}-session-${start + s + 1}`,
      assetId: asset,
      configuration: "KIT-EV-01 / r2",
      date: new Date(Date.UTC(2026, 8, 12 + start + s)).toISOString(),
      source: "synthetic",
      points,
    });
  }
  return sessions;
}
export function formatNumber(n, d = 1) {
  return Number(n).toLocaleString("en", { maximumFractionDigits: d });
}
export function downloadFile(name, content, type = "application/json") {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([content], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
