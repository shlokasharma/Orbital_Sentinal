// src/components/analytics/AnalyticsHeader.jsx

import { motion } from "framer-motion";
import { TbChartBar, TbRefresh, TbDownload } from "react-icons/tb";

export default function AnalyticsHeader({
  timeRange,
  setTimeRange,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-panel)]/70 backdrop-blur-xl p-6 shadow-xl"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

        {/* Left */}
        <div>
          <div className="flex items-center gap-3">
            <TbChartBar
              className="text-[var(--color-primary)]"
              size={34}
            />

            <div>
              <h1 className="text-3xl font-bold text-[var(--color-text)]">
                Mission Analytics
              </h1>

              <p className="text-[var(--color-text-muted)] mt-1">
                Real-time mission intelligence, satellite health,
                threat monitoring and performance analytics.
              </p>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="flex flex-wrap items-center gap-3">

          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="rounded-lg bg-slate-900 border border-slate-700 px-4 py-2 text-white outline-none"
          >
            <option value="24H">Last 24 Hours</option>
            <option value="7D">Last 7 Days</option>
            <option value="30D">Last 30 Days</option>
          </select>

          <button
            className="flex items-center gap-2 rounded-lg border border-cyan-500 px-4 py-2 hover:bg-cyan-500 hover:text-black transition"
          >
            <TbRefresh size={20} />
            Refresh
          </button>

          <button
            className="flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-black hover:opacity-90 transition"
          >
            <TbDownload size={20} />
            Export
          </button>

        </div>

      </div>
    </motion.div>
  );
}