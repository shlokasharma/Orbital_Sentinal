// src/components/replay/ReplayTimeline.jsx

import { motion } from "framer-motion";

const severityColors = {
  info: "bg-blue-500",
  warning: "bg-yellow-500",
  critical: "bg-red-500",
  success: "bg-green-500",
};

export default function ReplayTimeline({
  replayData,
  currentIndex,
  onSelectEvent,
}) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-900/80 p-6 shadow-xl backdrop-blur-md">
      <h2 className="mb-6 text-xl font-bold text-cyan-400">
        Mission Replay Timeline
      </h2>

      <div className="space-y-5">
        {replayData.map((event, index) => {
          const active = index === currentIndex;

          return (
            <motion.div
              key={event.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => onSelectEvent?.(index)}
              className={`cursor-pointer rounded-xl border p-4 transition-all duration-300 ${
                active
                  ? "border-cyan-400 bg-cyan-500/10"
                  : "border-slate-700 bg-slate-800/60 hover:bg-slate-800"
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`h-4 w-4 rounded-full ${
                    severityColors[event.severity]
                  }`}
                />

                <div className="flex-1">
                  <p className="font-semibold text-white">{event.title}</p>

                  <p className="text-sm text-slate-400">
                    {event.description}
                  </p>
                </div>

                <span className="text-sm font-semibold text-cyan-300">
                  {event.time}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}