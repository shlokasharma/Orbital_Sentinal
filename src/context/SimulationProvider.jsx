import { useMemo, useState } from "react";
import { SimulationContext } from "./SimulationContext";

/**
 * Holds the most recent simulation result in-session so the Replay page can
 * replay it. Lives at the app root so it survives navigation (Dashboard →
 * Simulation → run → navigate to Replay → result is still available).
 *
 * Lost on hard refresh (no sessionStorage persistence yet — can add later if
 * you want replay to survive F5).
 */
export default function SimulationProvider({ children }) {
  const [lastSimulation, setLastSimulation] = useState(null);

  const value = useMemo(
    () => ({
      lastSimulation,
      setLastSimulation,
    }),
    [lastSimulation]
  );

  return (
    <SimulationContext.Provider value={value}>
      {children}
    </SimulationContext.Provider>
  );
}
