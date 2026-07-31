// src/constants/analyticsData.js
//
// DATA SOURCE MAP (as of Milestone 4):
//   LIVE  — overridden by real backend data in useAnalytics.js:
//     • summaryCards[2] "Active Satellites"  ← GET /satellites/stats
//     • summaryCards[3] "Alerts Today"       ← AlertsProvider (in-session)
//     • satelliteHealth                      ← GET /satellites/health-top
//     • missionRisk                          ← GET /satellites/risk-distribution
//   MOCK  — placeholders below are still used as-is (and as fallback):
//     • summaryCards[0] "Mission Safety", [1] "Threat Index"  (composite scores TBD)
//     • threatTrend, alertFrequency, solarActivity  (need historical time-series)
//
// The mock values remain the graceful-fallback source if the API is unreachable.

export const summaryCards = [
  {
    id: 1,
    title: "Mission Safety",
    value: "92%",
    change: "+4%",
    trend: "up",
    color: "emerald",
  },
  {
    id: 2,
    title: "Threat Index",
    value: "68%",
    change: "-7%",
    trend: "down",
    color: "red",
  },
  {
    id: 3,
    title: "Active Satellites",
    value: "128",
    change: "+3",
    trend: "up",
    color: "cyan",
  },
  {
    id: 4,
    title: "Alerts Today",
    value: "17",
    change: "+2",
    trend: "up",
    color: "yellow",
  },
];

export const threatTrend = [
  { day: "Mon", threat: 45 },
  { day: "Tue", threat: 52 },
  { day: "Wed", threat: 60 },
  { day: "Thu", threat: 72 },
  { day: "Fri", threat: 64 },
  { day: "Sat", threat: 78 },
  { day: "Sun", threat: 68 },
];

export const satelliteHealth = [
  { satellite: "SAT-01", health: 98 },
  { satellite: "SAT-02", health: 92 },
  { satellite: "SAT-03", health: 88 },
  { satellite: "SAT-04", health: 94 },
  { satellite: "SAT-05", health: 86 },
];

export const missionRisk = [
  { name: "Critical", value: 20 },
  { name: "High", value: 35 },
  { name: "Medium", value: 25 },
  { name: "Low", value: 20 },
];

export const alertFrequency = [
  { time: "00:00", alerts: 2 },
  { time: "04:00", alerts: 5 },
  { time: "08:00", alerts: 7 },
  { time: "12:00", alerts: 9 },
  { time: "16:00", alerts: 6 },
  { time: "20:00", alerts: 3 },
];

export const solarActivity = [
  { day: "Mon", activity: 35 },
  { day: "Tue", activity: 48 },
  { day: "Wed", activity: 52 },
  { day: "Thu", activity: 66 },
  { day: "Fri", activity: 74 },
  { day: "Sat", activity: 61 },
  { day: "Sun", activity: 58 },
];