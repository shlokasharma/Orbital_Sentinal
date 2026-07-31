// Sparkline series generator — creates a short mock time series for a card's mini chart.
const genSeries = (base, variance = 10, points = 12) =>
  Array.from({ length: points }, (_, i) => ({
    v: Math.max(0, base + Math.round((Math.random() - 0.5) * variance) + i),
  }));

// Nudge an existing series forward by one tick, dropping the oldest point.
// Used to simulate a live backend feed without a real API.
export function tickSeries(series, variance = 6) {
  const last = series[series.length - 1]?.v ?? 50;
  const next = Math.max(0, last + Math.round((Math.random() - 0.5) * variance));
  return [...series.slice(1), { v: next }];
}

// Static config for metrics that don't have a real data source elsewhere in
// the app yet. (Solar Activity / Communication / Navigation / AI Agents are
// placeholders until Module 4/5/18 backends exist — Mission Safety & Threat
// Level are mission-wide scores that will eventually come from Module 7/8.)
const STATIC_CARD_DEFS = [
  { key: "mission-safety", title: "Mission Safety", baseValue: 92, unit: "%", color: "success" },
  {
    key: "threat-level",
    title: "Threat Level",
    baseValue: 20,
    displayValue: "Low",
    unit: "",
    color: "warning",
  },
  { key: "solar-activity", title: "Solar Activity", baseValue: 4, unit: "MW", color: "accent" },
  { key: "communication", title: "Communication", baseValue: 98, unit: "%", color: "secondary" },
  {
    key: "navigation",
    title: "Navigation",
    baseValue: 95,
    displayValue: "Stable",
    unit: "",
    color: "primary",
  },
  {
    key: "ai-agents",
    title: "AI Agents",
    baseValue: 8,
    displayValue: "8",
    unit: "/ 8",
    color: "success",
  },
];

// Builds the 8-card dataset. Satellite/alert-derived cards read from live
// app state (Module 2's satellite fleet, Module 10's alert feed) so the
// dashboard always agrees with the rest of the app instead of showing
// disconnected mock numbers.
export function buildStatCards({
  satellites = [],
  alertsCount = 0,
  satelliteTotal,
  satelliteHealthy,
} = {}) {
  // Prefer real API counts when supplied; fall back to the mock fleet.
  const total = satelliteTotal ?? satellites.length;
  const healthy =
    satelliteHealthy ?? satellites.filter((s) => s.status !== "Warning").length;

  const staticCards = STATIC_CARD_DEFS.map((def) => ({
    key: def.key,
    title: def.title,
    value: def.displayValue ?? def.baseValue,
    unit: def.unit,
    trend: Number(((Math.random() - 0.4) * 4).toFixed(1)),
    color: def.color,
    data: genSeries(def.baseValue, Math.max(2, def.baseValue * 0.15)),
  }));

  const satellitesCard = {
    key: "satellites-online",
    title: "Satellites Online",
    value: healthy,
    unit: `/ ${total}`,
    trend: 0,
    color: "primary",
    data: genSeries(healthy, 2),
  };

  const alertsCard = {
    key: "todays-alerts",
    title: "Today's Alerts",
    value: alertsCount,
    unit: "",
    trend: -12.5,
    color: "danger",
    data: genSeries(alertsCount, Math.max(2, alertsCount)),
  };

  const byKey = Object.fromEntries(staticCards.map((c) => [c.key, c]));

  // Preserve original card ordering
  return [
    byKey["mission-safety"],
    byKey["threat-level"],
    satellitesCard,
    byKey["solar-activity"],
    byKey["communication"],
    byKey["navigation"],
    byKey["ai-agents"],
    alertsCard,
  ];
}