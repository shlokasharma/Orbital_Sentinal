import { useCallback, useContext, useEffect, useRef, useState } from "react";

import { simulateThreat } from "../lib/api";
import { SimulationContext } from "../context/SimulationContext";

/**
 * Owns the lifecycle and SAFETY guarantees of a threat simulation.
 *
 * Because POST /simulation/simulate is destructive (mutates the database) and
 * paid (consumes Groq API credits), this hook enforces:
 *   - Exactly ONE request per user action — an in-flight ref guard drops any
 *     `run()` call that arrives while a request is already pending.
 *   - NO automatic retry — a failure sets `error` and stops. The only way to
 *     retry is another explicit `run()` from the user.
 *
 * The page component stays presentational; all guarding lives here.
 *
 * M5 addition: successful results are also stored in SimulationContext so the
 * Replay page can replay the most recent run.
 *
 * @returns {{
 *   result: Object|null,
 *   running: boolean,
 *   error: unknown,
 *   run: (threat: string, severity: string) => void,
 *   reset: () => void,
 * }}
 */
export default function useSimulation() {
  const [result, setResult] = useState(null);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState(null);

  const { setLastSimulation } = useContext(SimulationContext);

  // Guards against duplicate in-flight requests without waiting on a state
  // flush. A double-click can fire two `run()` calls in the same tick; the
  // second sees the ref already set and is ignored.
  const inFlight = useRef(false);
  // Tracks mount state so we don't set state after unmount.
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const run = useCallback((threat, severity) => {
    if (inFlight.current) return; // exactly one simulation per action
    inFlight.current = true;

    setRunning(true);
    setError(null);
    setResult(null);

    simulateThreat({ threat, severity })
      .then((data) => {
        if (mounted.current) {
          setResult(data);
          // Store in context so Replay can access it across navigation.
          setLastSimulation(data);
        }
      })
      .catch((err) => {
        // No auto-retry: record the failure and stop.
        if (mounted.current) setError(err);
      })
      .finally(() => {
        inFlight.current = false;
        if (mounted.current) setRunning(false);
      });
  }, [setLastSimulation]);

  const reset = useCallback(() => {
    if (inFlight.current) return; // don't wipe state mid-request
    setResult(null);
    setError(null);
  }, []);

  return { result, running, error, run, reset };
}
