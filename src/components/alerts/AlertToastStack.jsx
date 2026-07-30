import { AnimatePresence } from "framer-motion";

import AlertToast from "./AlertToast";
import useAlerts from "../../hooks/useAlerts";

/**
 * Bottom-right toast stack. Mounted once by AlertsProvider, so every module
 * gets notifications for free just by calling pushAlert().
 */
export default function AlertToastStack() {
  const { toasts, dismissToast, acknowledgeAlert } = useAlerts();

  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-[100] flex flex-col-reverse gap-3">
      <AnimatePresence initial={false} mode="popLayout">
        {toasts.map((alert) => (
          <AlertToast
            key={alert.id}
            alert={alert}
            onDismiss={dismissToast}
            onAcknowledge={acknowledgeAlert}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
