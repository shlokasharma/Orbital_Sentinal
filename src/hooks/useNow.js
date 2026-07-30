import { useEffect, useState } from "react";

/**
 * Ticking "now" for relative timestamps and ETA countdowns.
 * Skips updates while the tab is hidden so a backgrounded demo doesn't burn CPU.
 */
export default function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => {
      if (!document.hidden) setNow(Date.now());
    }, intervalMs);

    return () => clearInterval(id);
  }, [intervalMs]);

  return now;
}
