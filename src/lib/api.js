import axios from "axios";

// Reuse this single axios instance across the app — do not create new clients.
// Base URL can be overridden via VITE_API_BASE_URL; defaults to local backend.
export const api = axios.create({
  baseURL: import.meta.env?.VITE_API_BASE_URL ?? "http://127.0.0.1:8000/api/v1",
});

/**
 * Fetch a page of satellites for the table view.
 * @param {{ limit?: number, offset?: number, signal?: AbortSignal }} opts
 * @returns {Promise<{ items: Array, total: number, limit: number, offset: number }>}
 */
export async function getSatellites({ limit = 20, offset = 0, signal } = {}) {
  const { data } = await api.get("/satellites/paginated", {
    params: { limit, offset },
    signal,
  });
  return data;
}

/**
 * Fetch aggregate satellite counts for dashboard cards.
 * @param {{ signal?: AbortSignal }} opts
 * @returns {Promise<{ total: number, by_status: Record<string, number>, healthy: number }>}
 */
export async function getSatelliteStats({ signal } = {}) {
  const { data } = await api.get("/satellites/stats", { signal });
  return data;
}

/**
 * Top N satellites by health score — powers the Analytics "Satellite Health"
 * bar chart. Returns [{ satellite: string, health: number }].
 * @param {{ limit?: number, signal?: AbortSignal }} opts
 */
export async function getSatelliteHealthTop({ limit = 5, signal } = {}) {
  const { data } = await api.get("/satellites/health-top", {
    params: { limit },
    signal,
  });
  return data;
}

/**
 * Mission risk distribution derived from satellite status — powers the
 * Analytics "Mission Risk Distribution" pie chart.
 * Returns [{ name: string, value: number }].
 * @param {{ signal?: AbortSignal }} opts
 */
export async function getRiskDistribution({ signal } = {}) {
  const { data } = await api.get("/satellites/risk-distribution", { signal });
  return data;
}

/**
 * Run a threat simulation.
 *
 * WARNING: this is a destructive, paid operation. It MUTATES backend database
 * state (damages satellite records) and consumes Groq API credits via the
 * multi-agent AI pipeline. Callers must confirm intent before invoking, and
 * must never retry automatically.
 *
 * @param {{ threat: string, severity: string, signal?: AbortSignal }} opts
 *   threat   — one of: "solar_storm" | "collision" | "space_debris"
 *   severity — one of: "low" | "medium" | "high" | "critical"
 * @returns {Promise<Object>} the SimulationResponse payload
 */
export async function simulateThreat({ threat, severity, signal } = {}) {
  const { data } = await api.post(
    "/simulation/simulate",
    { threat, severity },
    { signal }
  );
  return data;
}
