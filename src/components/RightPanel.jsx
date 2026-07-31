import {
  TbClockHour4,
  TbAlertCircle,
  TbChartDots,
  TbSatellite,
  TbRobot,
} from "react-icons/tb";
import { Link } from "react-router-dom";

import { SATELLITES } from "../constants/satellites";
import { SEVERITY_CONFIG } from "../constants/alertsData";
import { formatRelativeTime, formatCountdown } from "../lib/formatTime";
import useAlerts from "../hooks/useAlerts";
import useNow from "../hooks/useNow";

const timeline = [
  { time: "09:12", label: "Solar flare detected (C-class)" },
  { time: "09:20", label: "Satellite SAT-07 entered safe mode" },
  { time: "09:35", label: "Ground station reacquired signal" },
  { time: "09:48", label: "AI Agent flagged debris proximity" },
  { time: "10:02", label: "Mission safety score recalculated" },
];

const quickStats = [
  { label: "Uptime", value: "99.2%" },
  { label: "Avg Latency", value: "182ms" },
  { label: "Active Orbits", value: "37" },
];

const levelStyles = {
  critical: "border-[var(--color-danger)]/40 bg-[var(--color-danger)]/10 text-[var(--color-danger)]",
  warning: "border-[var(--color-warning)]/40 bg-[var(--color-warning)]/10 text-[var(--color-warning)]",
  info: "border-[var(--color-info)]/40 bg-[var(--color-info)]/10 text-[var(--color-info)]",
};

/** Compact alert row — MODULE 10 data, read straight from AlertsContext. */
function AlertRow({ alert, now }) {
  const cfg = SEVERITY_CONFIG[alert.severity] ?? SEVERITY_CONFIG.info;
  const Icon = cfg.icon;

  const meta = alert.etaAt
    ? `ETA ${formatCountdown(alert.etaAt, now)}`
    : alert.satelliteId
      ? alert.satelliteId.replace("sat-", "SAT-")
      : formatRelativeTime(alert.createdAt, now);

  return (
    <div
      className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs ${
        levelStyles[alert.severity] ?? levelStyles.info
      } ${alert.acknowledged ? "opacity-60" : ""}`}
    >
      <span className="flex min-w-0 items-center gap-1.5 font-medium">
        <Icon className="shrink-0 text-sm" />
        <span className="truncate">{alert.title}</span>
      </span>
      <span className="shrink-0 tabular-nums opacity-80">{meta}</span>
    </div>
  );
}

function Section({ icon: Icon, title, children }) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-3">
        <Icon className="text-[var(--color-primary)] text-base" />
        <h3 className="text-xs font-semibold tracking-wide text-[var(--color-text-muted)] uppercase">
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}

export default function RightPanel({ selectedId }) {
  const selectedSat = SATELLITES.find((s) => s.id === selectedId) ?? null;
  const { alerts } = useAlerts();
  const now = useNow(1000);

  return (
    <aside className="hidden lg:flex flex-col w-80 shrink-0 border-l border-[var(--color-border)] bg-[var(--color-bg-panel)]/60 backdrop-blur-xl overflow-y-auto p-4">
      <Section icon={TbClockHour4} title="Mission Timeline">
        <ol className="relative border-l border-[var(--color-border)] ml-2 space-y-4">
          {timeline.map((item, i) => (
            <li key={i} className="ml-4 relative">
              <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-[var(--color-primary)] shadow-[0_0_8px_var(--color-primary)]" />
              <p className="text-[10px] text-[var(--color-text-dim)]">{item.time}</p>
              <p className="text-xs text-[var(--color-text)]">{item.label}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section icon={TbAlertCircle} title="Recent Alerts">
        <div className="flex flex-col gap-2">
          {alerts.length === 0 ? (
            <p className="rounded-lg border border-dashed border-[var(--color-border)] px-3 py-3 text-center text-[11px] text-[var(--color-text-dim)]">
              No active alerts.
            </p>
          ) : (
            alerts
              .slice(0, 4)
              .map((a) => <AlertRow key={a.id} alert={a} now={now} />)
          )}

          <Link
            to="/alerts"
            className="mt-1 text-center text-[10px] font-medium uppercase tracking-wide text-[var(--color-primary)] hover:underline"
          >
            View all alerts
          </Link>
        </div>
      </Section>

      <Section icon={TbChartDots} title="Quick Statistics">
        <div className="grid grid-cols-3 gap-2">
          {quickStats.map((s, i) => (
            <div
              key={i}
              className="rounded-lg border border-[var(--color-border)] bg-white/5 p-2 text-center"
            >
              <p className="text-sm font-display text-[var(--color-text)]">{s.value}</p>
              <p className="text-[10px] text-[var(--color-text-dim)]">{s.label}</p>
            </div>
          ))}
        </div>
      </Section>

<Section icon={TbSatellite} title="Satellite Selected">
        <div className="rounded-lg border border-[var(--color-border)] bg-white/5 p-3 text-xs text-[var(--color-text-muted)]">
          {selectedSat ? (
            <>
              <p className="text-[var(--color-text)] font-medium mb-1">{selectedSat.name}</p>
              <p>Orbit: {selectedSat.orbit}</p>
              <p>Battery: {selectedSat.battery}% · Signal: {selectedSat.signal}</p>
              <p>Status: {selectedSat.status}</p>
            </>
          ) : (
            <p>Click a satellite in the 3D view to see details.</p>
          )}
        </div>
      </Section>

      <Section icon={TbRobot} title="AI Status">
        <div className="flex items-center gap-2 rounded-lg border border-[var(--color-success)]/30 bg-[var(--color-success)]/10 px-3 py-2 text-xs text-[var(--color-success)]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-success)] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-success)]"></span>
          </span>
          All 8 agents operational
        </div>
      </Section>
    </aside>
  );
}