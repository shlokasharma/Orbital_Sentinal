// src/components/analytics/AnalyticsHeader.jsx

import { motion } from "framer-motion";
import { TbChartBar } from "react-icons/tb";

export default function AnalyticsHeader() {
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

          {/* Time-range filtering is not backed by historical data yet, so the
              selector is disabled and clearly labelled rather than silently
              doing nothing (which misled users into expecting real filtering). */}
          <div
            title="Historical time-range filtering is not available yet."
            className="flex items-center gap-2 rounded-lg bg-slate-900 border border-slate-700 px-4 py-2 text-slate-500 cursor-not-allowed select-none"
          >
            <span>Historical Analytics</span>
            <span className="rounded-full bg-slate-700/70 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-300">
              Coming Soon
            </span>
          </div>

        </div>

      </div>
    </motion.div>
  );
}