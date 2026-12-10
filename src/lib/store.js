import { createInitialModel, nextRun } from "./model.js";
export const STORAGE_KEY = "auralis-demo-v2";
export function initialState() {
  const model = createInitialModel();
  return {
    schema: 2,
    role: "owner",
    name: "Abdullah",
    activeAsset: "AUR-001",
    mode: "exterior",
    selected: "battery",
    scenario: "parked",
    connection: "online",
    alertStatus: "new",
    notes: [],
    savedScenarios: [],
    models: [model],
    championId: model.id,
    cadence: "weekly",
    autoPromote: true,
    nextRunAt: nextRun("weekly"),
    runs: [],
    extraSessions: 0,
    notifications: { locks: true, movement: true, power: true, care: true },
    onboarded: false,
    claimedKit: null,
    catalog: "KIT-EV-01",
    demoIntroduced: false,
    tripFilter: "all",
  };
}
export function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (
      saved?.schema === 2 &&
      Array.isArray(saved.models) &&
      saved.models.length &&
      saved.models[0].recipe === "thermal-v2" &&
      saved.models.some((m) => m.id === saved.championId)
    )
      return saved;
  } catch {}
  return initialState();
}
export function persistState(s) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
    return true;
  } catch {
    return false;
  }
}
