import { AnimatePresence, motion } from "framer-motion";
import { TbBellOff } from "react-icons/tb";

import AlertCard from "./AlertCard";
import useNow from "../../hooks/useNow";

/**
 * Renders a list of alerts with enter/exit animation.
 * One clock lives here and is passed down, so N cards don't spawn N intervals.
 *
 * Props:
 *  - alerts, onDismiss, onAcknowledge, compact, emptyLabel, limit
 */
export default function AlertFeed({
  alerts = [],
  onDismiss,
  onAcknowledge,
  compact = false,
  emptyLabel = "No alerts. All systems nominal.",
  limit,
}) {
  const now = useNow(1000);
  const visible = limit ? alerts.slice(0, limit) : alerts;

  if (visible.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--color-border)] py-10 text-center"
      >
        <TbBellOff className="text-2xl text-[var(--color-text-dim)]" />
        <p className="text-xs text-[var(--color-text-dim)]">{emptyLabel}</p>
      </motion.div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <AnimatePresence initial={false} mode="popLayout">
        {visible.map((alert) => (
          <AlertCard
            key={alert.id}
            alert={alert}
            now={now}
            compact={compact}
            onDismiss={onDismiss}
            onAcknowledge={onAcknowledge}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
