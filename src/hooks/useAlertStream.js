import { useEffect, useRef } from "react";
import { randomAlert } from "../constants/alertsData";

/**
 * Mock live feed. Stands in for the Module 19 websocket so the dashboard
 * feels alive during the demo. Jittered interval — a perfectly regular tick
 * reads as fake.
 *
 * Replace the body with a real socket later; the rest of Module 10 is unchanged.
 */
export default function useAlertStream(pushAlert, { paused = false, minMs = 14_000, maxMs = 26_000 } = {}) {
  // Ref so changing pushAlert identity doesn't restart the timer.
  const pushRef = useRef(pushAlert);
  pushRef.current = pushAlert;

  useEffect(() => {
    if (paused) return;

    let timeoutId;

    const schedule = () => {
      const delay = minMs + Math.random() * (maxMs - minMs);

      timeoutId = setTimeout(() => {
        if (!document.hidden) pushRef.current(randomAlert());
        schedule();
      }, delay);
    };

    schedule();

    return () => clearTimeout(timeoutId);
  }, [paused, minMs, maxMs]);
}
