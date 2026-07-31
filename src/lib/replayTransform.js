// src/lib/replayTransform.js
//
// Transforms a real M3 simulation result (SimulationResponse) into the event
// shape the Replay player expects — WITHOUT fabricating per-step metrics.
//
// The backend produces run-level fields once (severity, risk_score,
// recommendation, ai_analysis, affected_satellites) plus a thin per-step
// timeline of { minute, event } strings. We honor rule 8: run-level values are
// shown as constant run-level information across every step, not invented as a
// changing curve. Only `time` and the event title/description vary per step,
// because those are the only genuinely per-step fields the backend emits.

// Backend severity (low/medium/high/critical) → Replay badge vocabulary
// (info/warning/critical/success). Kept honest: no "success" is invented for a
// threat run; the run's real severity drives the badge.
const SEVERITY_MAP = {
  low: "info",
  medium: "warning",
  high: "warning",
  critical: "critical",
};

function mapSeverity(severity) {
  return SEVERITY_MAP[String(severity ?? "").toLowerCase()] ?? "info";
}

/** "0" -> "00:00", "5" -> "00:05", "75" -> "01:15" (minutes → mm:ss-style clock). */
function formatMinute(minute) {
  const m = Number(minute) || 0;
  const hh = String(Math.floor(m / 60)).padStart(2, "0");
  const mm = String(m % 60).padStart(2, "0");
  return `${hh}:${mm}`;
}

/**
 * @param {Object|null} sim - a SimulationResponse from POST /simulation/simulate
 * @returns {Array|null} replay events, or null if there's nothing to replay
 */
export function simulationToReplayEvents(sim) {
  if (!sim || !Array.isArray(sim.timeline) || sim.timeline.length === 0) {
    return null;
  }

  const severity = mapSeverity(sim.severity);

  // Run-level constants (honestly displayed the same on every step).
  const threatLevel = sim.risk_score ?? 0;
  const recommendation = sim.recommendation ?? sim.ai_analysis?.advisor ?? "—";
  // No per-step safety curve exists. Show a single run-level derived figure
  // (100 - risk) held constant, clearly a run-level value, not a trend.
  const safetyScore = Math.max(0, 100 - (sim.risk_score ?? 0));
  const affected = sim.affected_satellites ?? 0;

  return sim.timeline.map((step, index) => ({
    id: index + 1,
    time: formatMinute(step.minute),
    title: step.event ?? `Step ${index + 1}`,
    severity, // run-level, constant
    threatLevel, // run-level, constant
    satellite: `${affected} affected`, // run-level count (backend has no per-step satellite)
    description: step.event ?? "", // the only genuinely per-step text we have
    recommendation, // run-level, constant
    safetyScore, // run-level derived, constant
    aiStatus: "Analysis Complete", // run-level; backend emits no per-step status
  }));
}
