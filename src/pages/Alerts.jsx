import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { TbBellRinging, TbVolume, TbVolumeOff, TbPlayerPause, TbPlayerPlay, TbTrash } from "react-icons/tb";

import useAlerts from "../hooks/useAlerts";
import AlertFeed from "../components/alerts/AlertFeed";
import AlertFilterBar from "../components/alerts/AlertFilterBar";

/**
 * MODULE 10 — /alerts page.
 * Full alert center: filter by severity, acknowledge/dismiss, mute sound,
 * pause the mock live stream, clear everything. Reads from the single
 * AlertsContext store so it always matches the bell + toast stack.
 */
export default function Alerts() {
  const {
    alerts,
    unreadCount,
    countsBySeverity,
    activeCount,
    muted,
    streamPaused,
    dismissAlert,
    acknowledgeAlert,
    markAllRead,
    clearAll,
    toggleMuted,
    toggleStream,
  } = useAlerts();

  const [filter, setFilter] = useState("all");

  const filteredAlerts = useMemo(() => {
    if (filter === "all") return alerts;
    return alerts.filter((a) => a.severity === filter);
  }, [alerts, filter]);

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-5 p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-danger)]/10 text-[var(--color-danger)]">
            <TbBellRinging className="text-xl" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-[var(--color-text)]">Alerts</h1>
            <p className="text-xs text-[var(--color-text-dim)]">
              {activeCount} active · {unreadCount} unread
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleStream}
            title={streamPaused ? "Resume live feed" : "Pause live feed"}
            className="flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-white/5 px-3 py-1.5 text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:bg-white/10"
          >
            {streamPaused ? <TbPlayerPlay className="text-sm" /> : <TbPlayerPause className="text-sm" />}
            {streamPaused ? "Paused" : "Live"}
          </button>

          <button
            type="button"
            onClick={toggleMuted}
            title={muted ? "Unmute alert sounds" : "Mute alert sounds"}
            className="flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-white/5 px-3 py-1.5 text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:bg-white/10"
          >
            {muted ? <TbVolumeOff className="text-sm" /> : <TbVolume className="text-sm" />}
          </button>

          <button
            type="button"
            onClick={markAllRead}
            className="rounded-lg border border-[var(--color-border)] bg-white/5 px-3 py-1.5 text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:bg-white/10"
          >
            Mark all read
          </button>

          <button
            type="button"
            onClick={clearAll}
            title="Clear all alerts"
            className="flex items-center gap-1.5 rounded-lg border border-[var(--color-danger)]/30 bg-[var(--color-danger)]/10 px-3 py-1.5 text-xs font-medium text-[var(--color-danger)] transition-colors hover:bg-[var(--color-danger)]/20"
          >
            <TbTrash className="text-sm" />
            Clear
          </button>
        </div>
      </div>

      {/* Filter bar */}
      <AlertFilterBar
        value={filter}
        onChange={setFilter}
        counts={countsBySeverity}
        total={alerts.length}
      />

      {/* Feed */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <AlertFeed
          alerts={filteredAlerts}
          onDismiss={dismissAlert}
          onAcknowledge={acknowledgeAlert}
          emptyLabel={
            filter === "all"
              ? "No alerts. All systems nominal."
              : `No ${filter} alerts right now.`
          }
        />
      </motion.div>
    </div>
  );
}