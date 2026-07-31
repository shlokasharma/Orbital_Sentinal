import { useEffect, useState } from "react";

import { getSatelliteStats } from "../lib/api";

/**
 * Aggregate satellite counts (total / healthy / by-status) for dashboard cards.
 * Returns loading + error so callers can fall back to mock numbers on failure.
 */
export default function useSatelliteStats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    getSatelliteStats({ signal: controller.signal })
      .then((data) => setStats(data))
      .catch((err) => {
        if (err.name === "CanceledError" || err.code === "ERR_CANCELED") return;
        setError(err);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  return { stats, loading, error };
}
