import { createContext } from "react";

/**
 * Holds the most recent simulation result so Replay can replay it.
 * Survives navigation (page changes within the session), lost on hard refresh.
 */
export const SimulationContext = createContext(null);
