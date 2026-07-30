// src/components/analytics/AlertChart.jsx

import { motion } from "framer-motion";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function AlertChart({ data }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-panel)]/70 backdrop-blur-xl p-6 shadow-xl"
    >
      <h2 className="text-xl font-bold text-cyan-400 mb-6">
        Alert Frequency
      </h2>

      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="time" />

          <YAxis />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="alerts"
            stroke="#facc15"
            fill="#facc15"
            fillOpacity={0.25}
            strokeWidth={3}
          />

        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}