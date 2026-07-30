import { useCallback, useMemo, useState } from "react";

import { AlertsContext } from "./AlertsContext";
import {
  INITIAL_ALERTS,
  MAX_ALERTS,
  SEVERITIES,
  makeAlert,
} from "../constants/alertsData";
import { playAlertTone } from "../lib/alertSound";
import useAlertStream from "../hooks/useAlertStream";
import AlertToastStack from "../components/alerts/AlertToastStack";

const MAX_TOASTS = 3;

/**
 * MODULE 10 — alert store. Wraps the whole app so any module can raise an
 * alert and every surface (bell, toast stack, dashboard panel, /alerts page)
 * reads from the same list.
 */
export default function AlertsProvider({ children }) {
  const [alerts, setAlerts] = useState(INITIAL_ALERTS);
  const [toasts, setToasts] = useState([]);
  const [muted, setMuted] = useState(false);
  const [streamPaused, setStreamPaused] = useState(false);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  /** The public entry point. Accepts a partial alert; returns the full one. */
  const pushAlert = useCallback(
    (input) => {
      const alert = makeAlert(input);

      setAlerts((prev) => [alert, ...prev].slice(0, MAX_ALERTS));
      setToasts((prev) => [alert, ...prev].slice(0, MAX_TOASTS));

      if (!muted) playAlertTone(alert.severity);

      return alert;
    },
    [muted]
  );

  const dismissAlert = useCallback((id) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
    setToasts((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const acknowledgeAlert = useCallback((id) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, acknowledged: true, read: true } : a))
    );
    setToasts((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const markAllRead = useCallback(() => {
    setAlerts((prev) => prev.map((a) => (a.read ? a : { ...a, read: true })));
  }, []);

  const clearAll = useCallback(() => {
    setAlerts([]);
    setToasts([]);
  }, []);

  const toggleMuted = useCallback(() => setMuted((m) => !m), []);
  const toggleStream = useCallback(() => setStreamPaused((p) => !p), []);

  // Mock live feed — mounted once, here, so it doesn't multiply per page.
  useAlertStream(pushAlert, { paused: streamPaused });

  const value = useMemo(() => {
    const unreadCount = alerts.filter((a) => !a.read).length;

    const countsBySeverity = SEVERITIES.reduce((acc, s) => {
      acc[s] = alerts.filter((a) => a.severity === s).length;
      return acc;
    }, {});

    return {
      alerts,
      toasts,
      unreadCount,
      countsBySeverity,
      activeCount: alerts.filter((a) => !a.acknowledged).length,
      muted,
      streamPaused,
      pushAlert,
      dismissAlert,
      acknowledgeAlert,
      dismissToast,
      markAllRead,
      clearAll,
      toggleMuted,
      toggleStream,
    };
  }, [
    alerts,
    toasts,
    muted,
    streamPaused,
    pushAlert,
    dismissAlert,
    acknowledgeAlert,
    dismissToast,
    markAllRead,
    clearAll,
    toggleMuted,
    toggleStream,
  ]);

  return (
    <AlertsContext.Provider value={value}>
      {children}
      <AlertToastStack />
    </AlertsContext.Provider>
  );
}
