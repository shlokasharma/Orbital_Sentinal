// src/components/replay/ReplayEventCard.jsx

import { motion } from "framer-motion";

const severityBadge = {
  info: "bg-blue-500",
  warning: "bg-yellow-500 text-black",
  critical: "bg-red-600",
  success: "bg-green-600",
};

export default function ReplayEventCard({ event }) {
  if (!event) return null;

  return (
    <motion.div
      key={event.id}
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-2xl border border-slate-700 bg-slate-900/80 p-6 shadow-xl backdrop-blur-md"
    >
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-cyan-400">
          Current Mission Event
        </h2>

        <span
          className={`rounded-full px-4 py-1 text-sm font-semibold ${
            severityBadge[event.severity]
          }`}
        >
          {event.severity.toUpperCase()}
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <p className="text-sm text-slate-400">Mission Time</p>
          <p className="text-lg font-semibold">{event.time}</p>
        </div>

        <div>
          <p className="text-sm text-slate-400">Affected Satellite</p>
          <p className="text-lg font-semibold">{event.satellite}</p>
        </div>

        <div>
          <p className="text-sm text-slate-400">Threat Level</p>
          <p className="text-lg font-semibold text-red-400">
            {event.threatLevel}%
          </p>
        </div>

        <div>
          <p className="text-sm text-slate-400">Mission Safety</p>
          <p className="text-lg font-semibold text-green-400">
            {event.safetyScore}%
          </p>
        </div>

        <div className="md:col-span-2">
          <p className="text-sm text-slate-400">Description</p>

          <p className="mt-1 text-slate-200">
            {event.description}
          </p>
        </div>

        <div className="md:col-span-2">
          <p className="text-sm text-slate-400">
            AI Recommendation
          </p>

          <div className="mt-2 rounded-xl border border-cyan-500 bg-cyan-500/10 p-4">
            {event.recommendation}
          </div>
        </div>

        <div className="md:col-span-2">
          <p className="text-sm text-slate-400">
            AI Agent Status
          </p>

          <div className="mt-2 inline-block rounded-full bg-emerald-600 px-4 py-2 font-semibold">
            {event.aiStatus}
          </div>
        </div>
      </div>
    </motion.div>
  );
}