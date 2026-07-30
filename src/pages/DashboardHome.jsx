import { useRef, useState } from "react";
import { Link } from "react-router-dom";

import RightPanel from "../components/RightPanel";
import DashboardCards from "../components/DashboardCards";
import SpaceScene from "../components/SpaceScene";
import AlertFeed from "../components/alerts/AlertFeed";
import useAlerts from "../hooks/useAlerts";
import { SATELLITES } from "../constants/satellites";

export default function DashboardHome() {
  const [selectedId, setSelectedId] = useState(SATELLITES[0]?.id ?? null);
  const { alerts, dismissAlert, acknowledgeAlert } = useAlerts();

  const sceneRef = useRef(null);
  const alertsRef = useRef(null);

  const handleCardClick = (key) => {
    if (key === "satellites-online") {
      sceneRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (key === "todays-alerts") {
      alertsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="flex h-full">
      <div className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col gap-6">
        <div className="w-full max-w-[1600px] mx-auto flex flex-col gap-6">
          <div
            ref={sceneRef}
            className="h-[420px] rounded-2xl border border-[var(--color-border)] overflow-hidden"
          >
            <SpaceScene selectedId={selectedId} onSelectSatellite={setSelectedId} />
          </div>

          <DashboardCards onCardClick={handleCardClick} />

          <div
            ref={alertsRef}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-panel)]/60 backdrop-blur-xl p-4"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold tracking-wide text-[var(--color-text-muted)] uppercase">
                Live Alerts
              </h2>
              <Link
                to="/alerts"
                className="text-xs font-medium text-[var(--color-primary)] hover:underline"
              >
                View all
              </Link>
            </div>

            <AlertFeed
              alerts={alerts}
              limit={5}
              compact
              onDismiss={dismissAlert}
              onAcknowledge={acknowledgeAlert}
            />
          </div>
        </div>
      </div>

      <RightPanel selectedId={selectedId} />
    </div>
  );
}