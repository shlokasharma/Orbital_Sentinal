// src/hooks/useReplay.js

import { useEffect, useState } from "react";
import replayData from "../constants/replayData";

const DEFAULT_INTERVAL = 2000;

export default function useReplay() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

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
  }, [isPlaying, speed]);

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

    play,
    pause,
    togglePlay,
    reset,

    next,
    previous,

    setReplaySpeed,
  };
}