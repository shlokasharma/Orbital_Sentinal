// src/hooks/useReplay.js

import { useContext, useEffect, useMemo, useState } from "react";
import mockReplayData from "../constants/replayData";
import { SimulationContext } from "../context/SimulationContext";
import { simulationToReplayEvents } from "../lib/replayTransform";

const DEFAULT_INTERVAL = 2000;

export default function useReplay() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  // Pull the most recent real simulation (if any) from context.
  const { lastSimulation } = useContext(SimulationContext);

  // Real mode when a simulation has been run this session; else mock demo mode.
  const realEvents = useMemo(
    () => simulationToReplayEvents(lastSimulation),
    [lastSimulation]
  );

  const isRealMode = realEvents !== null;
  const replayData = isRealMode ? realEvents : mockReplayData;

  // If the data source changes (mock <-> real, or a new run), restart cleanly
  // so currentIndex can never point past the end of the active dataset.
  useEffect(() => {
    setCurrentIndex(0);
    setIsPlaying(false);
  }, [replayData]);

  const currentEvent = replayData[currentIndex];

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev >= replayData.length - 1) {
          setIsPlaying(false);
          return prev;
        }

        return prev + 1;
      });
    }, DEFAULT_INTERVAL / speed);

    return () => clearInterval(timer);
  }, [isPlaying, speed, replayData]);

  const play = () => setIsPlaying(true);

  const pause = () => setIsPlaying(false);

  const togglePlay = () => setIsPlaying((prev) => !prev);

  const reset = () => {
    setCurrentIndex(0);
    setIsPlaying(false);
  };

  const next = () => {
    setCurrentIndex((prev) =>
      Math.min(prev + 1, replayData.length - 1)
    );
  };

  const previous = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const setReplaySpeed = (value) => {
    setSpeed(value);
  };

  const progress =
    ((currentIndex + 1) / replayData.length) * 100;

  return {
    replayData,

    currentEvent,
    currentIndex,

    isPlaying,
    speed,

    progress,

    // True when replaying a real simulation, false for the mock demo.
    isRealMode,

    play,
    pause,
    togglePlay,
    reset,

    next,
    previous,

    setReplaySpeed,
    setCurrentIndex,
  };
}
