// src/components/replay/ReplayControls.jsx

import { motion } from "framer-motion";
import {
  Play,
  Pause,
  RotateCcw,
  SkipBack,
  SkipForward,
} from "lucide-react";

export default function ReplayControls({
  isPlaying,
  togglePlay,
  next,
  previous,
  reset,
  speed,
  setReplaySpeed,
}) {
  const speedOptions = [1, 2, 4];

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mt-6 rounded-2xl border border-slate-700 bg-slate-900/80 backdrop-blur-md p-5 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-center gap-4">
        {/* Previous */}
        <button
          onClick={previous}
          className="rounded-xl bg-slate-800 p-3 hover:bg-slate-700 transition"
        >
          <SkipBack size={20} />
        </button>

        {/* Play / Pause */}
        <button
          onClick={togglePlay}
          className="rounded-full bg-cyan-500 p-4 text-black hover:scale-110 transition"
        >
          {isPlaying ? (
            <Pause size={24} />
          ) : (
            <Play size={24} />
          )}
        </button>

        {/* Next */}
        <button
          onClick={next}
          className="rounded-xl bg-slate-800 p-3 hover:bg-slate-700 transition"
        >
          <SkipForward size={20} />
        </button>

        {/* Reset */}
        <button
          onClick={reset}
          className="rounded-xl bg-red-500 p-3 hover:bg-red-600 transition"
        >
          <RotateCcw size={20} />
        </button>
      </div>

      <div className="mt-6 flex justify-center gap-3">
        {speedOptions.map((value) => (
          <button
            key={value}
            onClick={() => setReplaySpeed(value)}
            className={`rounded-lg px-5 py-2 font-medium transition ${
              speed === value
                ? "bg-cyan-500 text-black"
                : "bg-slate-800 hover:bg-slate-700"
            }`}
          >
            {value}x
          </button>
        ))}
      </div>
    </motion.div>
  );
}