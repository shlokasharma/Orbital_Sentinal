import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { TbX } from "react-icons/tb";

import { SEVERITY_CONFIG } from "../../constants/alertsData";
import { formatCountdown } from "../../lib/formatTime";
import useNow from "../../hooks/useNow";

// Critical toasts never auto-dismiss — the operator has to see them.
const LIFETIME_MS = {
  critical: null,
  warning: 9000,
  info: 6000,
};

export default function AlertToast({ alert, onDismiss, onAcknowledge }) {
  const cfg = SEVERITY_CONFIG[alert.severity] ?? SEVERITY_CONFIG.info;
  const Icon = cfg.icon;
  const lifetime = LIFETIME_MS[alert.severity];

  const now = useNow(1000);
  const [paused, setPaused] = useState(false);

  // Remaining time survives hover-pause instead of restarting the clock.
  const remainingRef = useRef(lifetime);
  const startedRef = useRef(Date.now());

  // Progress bar width, driven by a plain CSS transition so pausing it is
  // just a matter of re-targeting the width with a 0ms duration.
  const [barPct, setBarPct] = useState(100);

  useEffect(() => {
    if (!lifetime || paused) return;

    startedRef.current = Date.now();

    const id = setTimeout(() => onDismiss(alert.id), remainingRef.current);
    // Kick the bar toward 0 on the next frame so the browser sees the change.
    const frame = requestAnimationFrame(() => setBarPct(0));

    return () => {
      clearTimeout(id);
      cancelAnimationFrame(frame);
    };
  }, [alert.id, lifetime, paused, onDismiss]);

  const handlePause = () => {
    if (!lifetime || paused) return;

    remainingRef.current = Math.max(
      0,
      remainingRef.current - (Date.now() - startedRef.current)
    );

    setBarPct((remainingRef.current / lifetime) * 100);
    setPaused(true);
  };

  const handleResume = () => setPaused(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 60, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 60, scale: 0.95, transition: { duration: 0.2 } }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
      onMouseEnter={handlePause}
      onMouseLeave={handleResume}
      role="alert"
      className={`pointer-events-auto relative w-80 overflow-hidden rounded-xl border ${cfg.border} ${cfg.glow} bg-[var(--color-bg-panel)]/95 backdrop-blur-xl`}
    >
      <span className={`absolute left-0 top-0 h-full w-[3px] ${cfg.bgSolid}`} />

      <div className="flex items-start gap-3 p-3.5 pl-4">
        <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${cfg.bg} ${cfg.text}`}>
          <Icon className="text-base" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className={`text-[10px] font-bold uppercase tracking-widest ${cfg.text}`}>
              {cfg.label}
            </span>
            <span className="text-[10px] text-[var(--color-text-dim)]">{alert.source}</span>
          </div>

          <p className="mt-0.5 truncate text-sm font-semibold text-[var(--color-text)]">
            {alert.title}
          </p>

          {alert.message && (
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--color-text-muted)]">
              {alert.message}
            </p>
          )}

          {alert.etaAt && (
            <p className={`mt-1.5 text-[10px] font-semibold tabular-nums ${cfg.text}`}>
              IMPACT IN {formatCountdown(alert.etaAt, now)}
            </p>
          )}

          {alert.severity === "critical" && (
            <button
              type="button"
              onClick={() => onAcknowledge(alert.id)}
              className={`mt-2.5 rounded-lg border ${cfg.border} ${cfg.bg} px-3 py-1 text-[11px] font-semibold ${cfg.text} transition-colors hover:bg-white/10`}
            >
              Acknowledge
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => onDismiss(alert.id)}
          aria-label="Dismiss notification"
          className="shrink-0 rounded-md p-1 text-[var(--color-text-dim)] transition-colors hover:bg-white/10 hover:text-[var(--color-text)]"
        >
          <TbX className="text-sm" />
        </button>
      </div>

      {/* Auto-dismiss progress bar — freezes while hovered */}
      {lifetime && (
        <span
          aria-hidden
          className={`absolute bottom-0 left-0 h-[2px] ${cfg.bgSolid}`}
          style={{
            width: `${barPct}%`,
            transitionProperty: "width",
            transitionTimingFunction: "linear",
            transitionDuration: paused ? "0ms" : `${remainingRef.current}ms`,
          }}
        />
      )}
    </motion.div>
  );
}
