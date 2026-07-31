import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { TbBell, TbCheck, TbTrash, TbVolume, TbVolumeOff } from "react-icons/tb";

import useAlerts from "../../hooks/useAlerts";
import AlertFeed from "./AlertFeed";

/**
 * MODULE 10 — bell icon + dropdown, lives in TopNavbar.
 * Shows the unread count, a compact feed of the latest alerts, and quick
 * actions (mark all read / mute / clear). Reads from the same AlertsContext
 * as the /alerts page and the toast stack, so the counts always match.
 */
export default function AlertBell({ limit = 5 }) {
  const {
    alerts,
    unreadCount,
    muted,
    dismissAlert,
    acknowledgeAlert,
    markAllRead,
    clearAll,
    toggleMuted,
  } = useAlerts();

  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  // An unacknowledged critical alert makes the badge pulse red.
  const hasCritical = alerts.some((a) => a.severity === "critical" && !a.acknowledged);

  // Shake the bell whenever a new unread alert arrives.
  const [shakeKey, setShakeKey] = useState(0);
  const prevUnread = useRef(unreadCount);

  useEffect(() => {
    if (unreadCount > prevUnread.current) setShakeKey((k) => k + 1);
    prevUnread.current = unreadCount;
  }, [unreadCount]);

  // Close on outside click.
  useEffect(() => {
    if (!open) return;

    const handleClick = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  // Close on Escape.
  useEffect(() => {
    if (!open) return;

    const handleKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open]);

  const badgeColor = hasCritical ? "bg-[var(--color-danger)]" : "bg-[var(--color-primary)]";

  return (
    <div className="relative" ref={rootRef}>
      <motion.button
        type="button"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => setOpen((o) => !o)}
        aria-label={`Notifications, ${unreadCount} unread`}
        aria-expanded={open}
        className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--color-border)] bg-white/5 text-[var(--color-text-muted)] transition-colors hover:bg-white/10 hover:text-[var(--color-text)]"
      >
        <motion.span
          key={shakeKey}
          animate={shakeKey ? { rotate: [0, -14, 12, -8, 6, 0] } : undefined}
          transition={{ duration: 0.55, ease: "easeInOut" }}
          className="flex items-center justify-center"
        >
          <TbBell className="text-lg" />
        </motion.span>

        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center">
            {hasCritical && (
              <span
                aria-hidden
                className={`absolute inline-flex h-full w-full animate-ping rounded-full ${badgeColor} opacity-60`}
              />
            )}
            <span
              className={`relative flex h-[18px] min-w-[18px] items-center justify-center rounded-full ${badgeColor} px-1 text-[10px] font-bold leading-none text-black`}
            >
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          </span>
        )}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98, transition: { duration: 0.15 } }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute right-0 z-50 mt-3 w-[380px] max-w-[90vw] overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-panel)]/95 shadow-2xl backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--color-border)] px-4 py-3">
              <div>
                <h2 className="text-sm font-semibold text-[var(--color-text)]">Notifications</h2>
                <p className="text-xs text-[var(--color-text-dim)]">
                  {alerts.length} total · {unreadCount} unread
                </p>
              </div>

              <button
                type="button"
                onClick={toggleMuted}
                aria-label={muted ? "Unmute alert sounds" : "Mute alert sounds"}
                title={muted ? "Unmute alert sounds" : "Mute alert sounds"}
                className={`rounded-lg border border-[var(--color-border)] p-1.5 transition-colors hover:bg-white/10 ${
                  muted ? "text-[var(--color-text-dim)]" : "text-[var(--color-primary)]"
                }`}
              >
                {muted ? <TbVolumeOff className="text-base" /> : <TbVolume className="text-base" />}
              </button>
            </div>

            {/* Actions */}
            <div className="flex gap-2 px-3 py-2.5">
              <button
                type="button"
                onClick={markAllRead}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-white/5 px-3 py-1.5 text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:bg-white/10"
              >
                <TbCheck className="text-sm" />
                Mark all read
              </button>

              <button
                type="button"
                onClick={clearAll}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--color-danger)]/30 bg-[var(--color-danger)]/10 px-3 py-1.5 text-xs font-medium text-[var(--color-danger)] transition-colors hover:bg-[var(--color-danger)]/20"
              >
                <TbTrash className="text-sm" />
                Clear
              </button>
            </div>

            {/* Feed */}
            <div className="max-h-[420px] overflow-y-auto px-3 pb-3">
              <AlertFeed
                alerts={alerts}
                onDismiss={dismissAlert}
                onAcknowledge={acknowledgeAlert}
                compact
                limit={limit}
                emptyLabel="No notifications."
              />
            </div>

            {/* Footer */}
            <Link
              to="/alerts"
              onClick={() => setOpen(false)}
              className="block border-t border-[var(--color-border)] px-4 py-3 text-center text-xs font-medium text-[var(--color-primary)] transition-colors hover:bg-white/5"
            >
              View all alerts
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
