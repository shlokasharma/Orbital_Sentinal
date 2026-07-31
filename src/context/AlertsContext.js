import { createContext } from "react";

// Plain context object. All the actual state and logic lives in
// AlertsProvider.jsx — this file just avoids circular imports between
// the provider and the useAlerts hook.
export const AlertsContext = createContext(null);