// src/components/replay/ReplayProgress.jsx

import { motion } from "framer-motion";

export default function ReplayProgress({
  progress,
  currentIndex,
  totalEvents,
}) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-900/80 p-6 shadow-xl backdrop-blur-md">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-cyan-400">
          Replay Progress
        </h2>

        <span className="text-sm text-slate-300">
          Event {currentIndex + 1} / {totalEvents}
        </span>
      </div>

      <div className="h-4 overflow-hidden rounded-full bg-slate-700">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{
            duration: 0.4,
            ease: "easeInOut",
          }}
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
        />
      </div>

      <div className="mt-3 flex justify-between text-sm text-slate-400">
        <span>Mission Start</span>
        <span>{Math.round(progress)}%</span>
        <span>Mission Complete</span>
      </div>
    </div>
  );
}