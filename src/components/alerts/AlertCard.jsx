import { motion } from "framer-motion";
import { TbX, TbCheck, TbSatellite, TbClockBolt } from "react-icons/tb";

import { SEVERITY_CONFIG } from "../../constants/alertsData";
import { formatRelativeTime, formatCountdown } from "../../lib/formatTime";

/**
 * One alert. Used by the dashboard panel, the /alerts page and the bell
 * dropdown — `compact` strips it down for tight spaces.
 *
 * Props:
 *  - alert:      Alert
 *  - now:        number   ticking clock from the parent (one interval, not one per card)
 *  - onDismiss:  (id) => void
 *  - onAcknowledge: (id) => void
 *  - compact:    boolean
 */
export default function AlertCard({ alert, now = Date.now(), onDismiss, onAcknowledge, compact = false }) {
  const cfg = SEVERITY_CONFIG[alert.severity] ?? SEVERITY_CONFIG.info;
  const Icon = cfg.icon;
  const isCritical = alert.severity === "critical";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 24, scale: 0.96, transition: { duration: 0.2 } }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={`group relative overflow-hidden rounded-xl border ${cfg.border} ${cfg.bg} ${
        compact ? "px-3 py-2.5" : "px-4 py-3.5"
      } ${alert.acknowledged ? "opacity-60" : ""}`}
    >
      {/* Severity rail */}
      <span className={`absolute left-0 top-0 h-full w-[3px] ${cfg.bgSolid}`} />

      {/* Slow pulse ring — critical only, so it actually means something */}
      {isCritical && !alert.acknowledged && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-xl"
          animate={{
            boxShadow: [
              `inset 0 0 0 1px rgba(${cfg.rgb}, 0.15)`,
              `inset 0 0 0 1px rgba(${cfg.rgb}, 0.55)`,
              `inset 0 0 0 1px rgba(${cfg.rgb}, 0.15)`,
            ],
          }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      <div className="relative flex items-start gap-3 pl-1.5">
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${cfg.bg} ${cfg.text}`}
        >
          <Icon className="text-lg" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className={`truncate text-sm font-semibold ${cfg.text}`}>{alert.title}</p>

            <span className="shrink-0 text-[10px] tabular-nums text-[var(--color-text-dim)]">
              {formatRelativeTime(alert.createdAt, now)}
            </span>
          </div>

          {!compact && alert.message && (
            <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-muted)]">
              {alert.message}
            </p>
          )}

          {/* Meta row */}
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] uppercase tracking-wide text-[var(--color-text-dim)]">
            <span className={`font-semibold ${cfg.text}`}>{cfg.label}</span>

            <span className="text-[var(--color-text-dim)]">{alert.source}</span>

            {alert.satelliteId && (
              <span className="inline-flex items-center gap-1">
                <TbSatellite className="text-xs" />
                {alert.satelliteId.replace("sat-", "SAT-")}
              </span>
            )}

            {alert.etaAt && (
              <span className={`inline-flex items-center gap-1 font-semibold tabular-nums ${cfg.text}`}>
                <TbClockBolt className="text-xs" />
                ETA {formatCountdown(alert.etaAt, now)}
              </span>
            )}

            {alert.acknowledged && (
              <span className="inline-flex items-center gap-1 text-[var(--color-success)]">
                <TbCheck className="text-xs" />
                Acknowledged
              </span>
            )}
          </div>
        </div>

        {/* Actions — revealed on hover, always reachable by keyboard */}
        {(onAcknowledge || onDismiss) && (
          <div className="flex shrink-0 flex-col gap-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-within:opacity-100">
            {onAcknowledge && !alert.acknowledged && (
              <button
                type="button"
                onClick={() => onAcknowledge(alert.id)}
                title="Acknowledge"
                aria-label={`Acknowledge ${alert.title}`}
                className="rounded-md p-1 text-[var(--color-text-dim)] transition-colors hover:bg-white/10 hover:text-[var(--color-success)]"
              >
                <TbCheck className="text-sm" />
              </button>
            )}

            {onDismiss && (
              <button
                type="button"
                onClick={() => onDismiss(alert.id)}
                title="Dismiss"
                aria-label={`Dismiss ${alert.title}`}
                className="rounded-md p-1 text-[var(--color-text-dim)] transition-colors hover:bg-white/10 hover:text-[var(--color-danger)]"
              >
                <TbX className="text-sm" />
              </button>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
