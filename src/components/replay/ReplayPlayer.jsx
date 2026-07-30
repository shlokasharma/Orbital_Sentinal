// src/components/replay/ReplayPlayer.jsx

import ReplayControls from "./ReplayControls";
import ReplayTimeline from "./ReplayTimeline";
import ReplayEventCard from "./ReplayEventCard";
import ReplayProgress from "./ReplayProgress";

export default function ReplayPlayer({
  replayData,
  currentEvent,
  currentIndex,
  progress,
  isPlaying,
  togglePlay,
  next,
  previous,
  reset,
  speed,
  setReplaySpeed,
  setCurrentIndex,
}) {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">

      {/* Timeline */}
      <div className="xl:col-span-4">
        <ReplayTimeline
          replayData={replayData}
          currentIndex={currentIndex}
          onSelectEvent={setCurrentIndex}
        />
      </div>

      {/* Current Event */}
      <div className="xl:col-span-8 space-y-6">

        <ReplayEventCard
          event={currentEvent}
        />

        <ReplayProgress
          progress={progress}
          currentIndex={currentIndex}
          totalEvents={replayData.length}
        />

        <ReplayControls
          isPlaying={isPlaying}
          togglePlay={togglePlay}
          next={next}
          previous={previous}
          reset={reset}
          speed={speed}
          setReplaySpeed={setReplaySpeed}
        />

      </div>

    </div>
  );
}