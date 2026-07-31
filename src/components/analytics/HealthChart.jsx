// src/components/analytics/HealthChart.jsx

import { motion } from "framer-motion";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function HealthChart({ data }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-panel)]/70 backdrop-blur-xl p-6 shadow-xl"
    >
      <h2 className="text-xl font-bold text-cyan-400 mb-6">
        Satellite Health
      </h2>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="satellite" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="health"
            radius={[8, 8, 0, 0]}
            fill="#22d3ee"
          />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}