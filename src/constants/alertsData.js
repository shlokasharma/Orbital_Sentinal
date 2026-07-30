import { TbFlame, TbAlertTriangle, TbInfoCircle } from "react-icons/tb";
import { SATELLITES } from "./satellites";

// =========================================================
// Orbital Sentinel — Module 10 — Alert & Notification System
// Single source of truth for alert shape, severity styling,
// the initial seed feed, and the mock live-event generator.
// =========================================================

export const SEVERITIES = ["critical", "warning", "info"];

export const SEVERITY_CONFIG = {
  critical: {
    label: "Critical",
    icon: TbFlame,
    text: "text-[var(--color-danger)]",
    bg: "bg-[var(--color-danger)]/10",
    bgSolid: "bg-[var(--color-danger)]",
    border: "border-[var(--color-danger)]/40",
    glow: "shadow-[0_0_24px_rgba(248,113,113,0.18)]",
    rgb: "248, 113, 113",
  },
  warning: {
    label: "Warning",
    icon: TbAlertTriangle,
    text: "text-[var(--color-warning)]",
    bg: "bg-[var(--color-warning)]/10",
    bgSolid: "bg-[var(--color-warning)]",
    border: "border-[var(--color-warning)]/40",
    glow: "shadow-[0_0_24px_rgba(251,191,36,0.15)]",
    rgb: "251, 191, 36",
  },
  info: {
    label: "Info",
    icon: TbInfoCircle,
    text: "text-[var(--color-info)]",
    bg: "bg-[var(--color-info)]/10",
    bgSolid: "bg-[var(--color-info)]",
    border: "border-[var(--color-info)]/40",
    glow: "shadow-[0_0_20px_rgba(96,165,250,0.12)]",
    rgb: "96, 165, 250",
  },
};

// The 5 event types from the spec (Module 10 alerts list).
const EVENT_TEMPLATES = [
  {
    type: "solar_storm",
    severity: "critical",
    title: "Solar Storm Detected",
    message: "CME activity spiking. Radiation levels rising toward the geostationary belt.",
    source: "Space Weather",
    hasEta: true,
  },
  {
    type: "collision_risk",
    severity: "warning",
    title: "Collision Risk Elevated",
    message: "Tracked debris object closing to within minimum safe separation.",
    source: "Collision Avoidance",
    hasEta: true,
  },
  {
    type: "satellite_offline",
    severity: "critical",
    title: "Satellite Offline",
    message: "No telemetry received during the last two scheduled contact windows.",
    source: "Telemetry",
    hasEta: false,
  },
  {
    type: "gps_failure",
    severity: "warning",
    title: "GPS Signal Degradation",
    message: "Navigation accuracy reduced due to ionospheric disturbance.",
    source: "Navigation",
    hasEta: false,
  },
  {
    type: "communication_loss",
    severity: "info",
    title: "Communication Loss",
    message: "Ground station link interrupted. Attempting automatic reacquisition.",
    source: "Ground Station",
    hasEta: false,
  },
];

let counter = 0;
function nextId() {
  counter += 1;
  return `alert-${Date.now()}-${counter}`;
}

/** Fills in every field a full Alert needs from a partial input. */
export function makeAlert(input = {}) {
  return {
    id: input.id ?? nextId(),
    severity: input.severity ?? "info",
    title: input.title ?? "Untitled Alert",
    message: input.message ?? "",
    source: input.source ?? "System",
    satelliteId: input.satelliteId ?? null,
    createdAt: input.createdAt ?? Date.now(),
    etaAt: input.etaAt ?? null,
    acknowledged: input.acknowledged ?? false,
    read: input.read ?? false,
  };
}

/**
 * Backend seam (Module 19/20). When the real websocket lands:
 *   socket.onmessage = (e) => pushAlert(normalizeAlert(JSON.parse(e.data)));
 * Nothing else in Module 10 has to change.
 */
export function normalizeAlert(raw = {}) {
  const severity = String(raw.severity ?? raw.level ?? raw.priority ?? "info").toLowerCase();

  return makeAlert({
    id: raw.id,
    severity: SEVERITIES.includes(severity) ? severity : "info",
    title: raw.title ?? raw.name,
    message: raw.message ?? raw.description,
    source: raw.source ?? raw.category,
    satelliteId: raw.satelliteId ?? raw.satellite_id ?? raw.satellite,
    createdAt: raw.createdAt ? new Date(raw.createdAt).getTime() : undefined,
    etaAt: raw.etaAt ? new Date(raw.etaAt).getTime() : null,
    acknowledged: raw.acknowledged,
    read: raw.read,
  });
}

/** One random mock event — used by the live feed simulator (useAlertStream). */
export function randomAlert() {
  const template = EVENT_TEMPLATES[Math.floor(Math.random() * EVENT_TEMPLATES.length)];
  const satellite = SATELLITES[Math.floor(Math.random() * SATELLITES.length)];

  return makeAlert({
    severity: template.severity,
    title: template.title,
    message: template.message,
    source: template.source,
    satelliteId: satellite?.id ?? null,
    etaAt: template.hasEta ? Date.now() + (5 + Math.random() * 25) * 60_000 : null,
  });
}

export const MAX_ALERTS = 50;

// Seed data shown the moment the app loads.
export const INITIAL_ALERTS = [
  makeAlert({
    severity: "critical",
    title: "Solar Storm Detected",
    message: "Severe CME approaching geostationary orbit. High radiation levels expected.",
    source: "Space Weather",
    satelliteId: "sat-02",
    createdAt: Date.now() - 2 * 60_000,
    etaAt: Date.now() + 42 * 60_000,
  }),
  makeAlert({
    severity: "warning",
    title: "Collision Risk Elevated",
    message: "Tracked debris object predicted to pass within the minimum safe distance.",
    source: "Collision Avoidance",
    satelliteId: "sat-04",
    createdAt: Date.now() - 6 * 60_000,
    etaAt: Date.now() + 18 * 60_000,
  }),
  makeAlert({
    severity: "info",
    title: "Communication Loss",
    message: "Temporary link interruption with the ground control station.",
    source: "Ground Station",
    satelliteId: "sat-03",
    createdAt: Date.now() - 12 * 60_000,
    read: true,
  }),
  makeAlert({
    severity: "critical",
    title: "Satellite Offline",
    message: "No telemetry received during the last two scheduled contact windows.",
    source: "Telemetry",
    satelliteId: "sat-05",
    createdAt: Date.now() - 34 * 60_000,
  }),
  makeAlert({
    severity: "warning",
    title: "GPS Signal Degradation",
    message: "Navigation signal quality reduced due to ionospheric disturbance.",
    source: "Navigation",
    satelliteId: "sat-01",
    createdAt: Date.now() - 55 * 60_000,
    read: true,
  }),
];