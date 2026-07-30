// src/pages/Replay.jsx

import { motion } from "framer-motion";

import useReplay from "../hooks/useReplay";

import ReplayPlayer from "../components/replay/ReplayPlayer";

// Reuse your existing 3D scene
import SpaceScene from "../components/SpaceScene";

export default function Replay() {
  const replay = useReplay();

  return (
    <div className="min-h-screen bg-[#050816] text-white">

      {/* Page Header */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="border-b border-slate-800 bg-slate-900/70 backdrop-blur-md"
      >
        <div className="max-w-7xl mx-auto px-6 py-6">

          <h1 className="text-4xl font-bold text-cyan-400">
            Mission Replay Engine
          </h1>

          <p className="mt-2 text-slate-400">
            Replay previous mission events, visualize threat evolution,
            and inspect AI recommendations over time.
          </p>

        </div>
      </motion.div>

      {/* Main Content */}

      <div className="max-w-7xl mx-auto p-6 space-y-8">

        {/* 3D Earth */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .2 }}
          className="rounded-3xl border border-slate-700 overflow-hidden bg-slate-900 shadow-xl"
        >

          <div className="h-[500px]">

            <SpaceScene
              currentEvent={replay.currentEvent}
            />

          </div>

        </motion.div>

        {/* Replay UI */}

        <ReplayPlayer
          replayData={replay.replayData}
          currentEvent={replay.currentEvent}
          currentIndex={replay.currentIndex}
          progress={replay.progress}
          isPlaying={replay.isPlaying}
          togglePlay={replay.togglePlay}
          next={replay.next}
          previous={replay.previous}
          reset={replay.reset}
          speed={replay.speed}
          setReplaySpeed={replay.setReplaySpeed}
          setCurrentIndex={replay.setCurrentIndex}
        />

      </div>

    </div>
  );
}