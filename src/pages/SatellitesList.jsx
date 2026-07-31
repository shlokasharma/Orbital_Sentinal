import { motion } from "framer-motion";
import { TbSatellite, TbChevronLeft, TbChevronRight, TbRefresh } from "react-icons/tb";

import useSatellites from "../hooks/useSatellites";

const STATUS_STYLES = {
  ACTIVE: "bg-[var(--color-success,#22c55e)]/10 text-[var(--color-success,#22c55e)]",
  WARNING: "bg-[var(--color-warning,#f59e0b)]/10 text-[var(--color-warning,#f59e0b)]",
  CRITICAL: "bg-[var(--color-danger)]/10 text-[var(--color-danger)]",
  FAILED: "bg-[var(--color-danger)]/10 text-[var(--color-danger)]",
};

function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] ?? "bg-white/5 text-[var(--color-text-dim)]";
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${style}`}>
      {status ?? "—"}
    </span>
  );
}

function fmt(value, suffix = "") {
  if (value === null || value === undefined) return "—";
  return `${Math.round(value)}${suffix}`;
}

export default function SatellitesList() {
  const {
    items,
    total,
    limit,
    offset,
    page,
    pageCount,
    loading,
    error,
    nextPage,
    prevPage,
  } = useSatellites(20);

  const rangeStart = total === 0 ? 0 : offset + 1;
  const rangeEnd = Math.min(offset + limit, total);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-5 p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
            <TbSatellite className="text-xl" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-[var(--color-text)]">Satellites</h1>
            <p className="text-xs text-[var(--color-text-dim)]">
              {loading ? "Loading…" : `${total.toLocaleString()} satellites tracked`}
            </p>
          </div>
        </div>
      </div>

      {/* Error state */}
      {error && (
        <div className="flex items-center justify-between rounded-xl border border-[var(--color-danger)]/30 bg-[var(--color-danger)]/10 px-4 py-3 text-sm text-[var(--color-danger)]">
          <span>Could not load satellites. Is the backend running?</span>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="flex items-center gap-1.5 rounded-lg border border-[var(--color-danger)]/30 px-2.5 py-1 text-xs font-medium hover:bg-[var(--color-danger)]/20"
          >
            <TbRefresh className="text-sm" /> Retry
          </button>
        </div>
      )}

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-panel)]/60 backdrop-blur-xl"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-xs uppercase tracking-wide text-[var(--color-text-muted)]">
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">Country</th>
                <th className="px-4 py-3 font-semibold">Orbit</th>
                <th className="px-4 py-3 font-semibold">Purpose</th>
                <th className="px-4 py-3 font-semibold">Battery</th>
                <th className="px-4 py-3 font-semibold">Health</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {loading &&
                Array.from({ length: limit }).map((_, i) => (
                  <tr key={`sk-${i}`} className="border-b border-[var(--color-border)]/50">
                    <td colSpan={7} className="px-4 py-3">
                      <div className="h-4 w-full animate-pulse rounded bg-white/5" />
                    </td>
                  </tr>
                ))}

              {!loading &&
                items.map((sat) => (
                  <tr
                    key={sat.id}
                    className="border-b border-[var(--color-border)]/50 transition-colors hover:bg-white/5"
                  >
                    <td className="px-4 py-3 font-medium text-[var(--color-text)]">{sat.name}</td>
                    <td className="px-4 py-3 text-[var(--color-text-muted)]">{sat.country ?? "—"}</td>
                    <td className="px-4 py-3 text-[var(--color-text-muted)]">{sat.orbit ?? "—"}</td>
                    <td className="px-4 py-3 text-[var(--color-text-muted)]">{sat.purpose ?? "—"}</td>
                    <td className="px-4 py-3 text-[var(--color-text-muted)]">{fmt(sat.battery, "%")}</td>
                    <td className="px-4 py-3 text-[var(--color-text-muted)]">{fmt(sat.health_score)}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={sat.status} />
                    </td>
                  </tr>
                ))}

              {!loading && items.length === 0 && !error && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-[var(--color-text-dim)]">
                    No satellites found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Pagination */}
      <div className="flex items-center justify-between text-sm">
        <p className="text-xs text-[var(--color-text-dim)]">
          {loading ? "—" : `Showing ${rangeStart}–${rangeEnd} of ${total.toLocaleString()}`}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prevPage}
            disabled={offset === 0 || loading}
            className="flex items-center gap-1 rounded-lg border border-[var(--color-border)] bg-white/5 px-3 py-1.5 text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <TbChevronLeft className="text-sm" /> Prev
          </button>
          <span className="text-xs text-[var(--color-text-dim)]">
            Page {page} / {pageCount}
          </span>
          <button
            type="button"
            onClick={nextPage}
            disabled={offset + limit >= total || loading}
            className="flex items-center gap-1 rounded-lg border border-[var(--color-border)] bg-white/5 px-3 py-1.5 text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next <TbChevronRight className="text-sm" />
          </button>
        </div>
      </div>
    </div>
  );
}
