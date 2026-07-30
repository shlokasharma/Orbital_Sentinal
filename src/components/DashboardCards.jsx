import { useEffect, useState } from "react";
import {
  TbShieldCheck,
  TbAlertTriangle,
  TbSatellite,
  TbSun,
  TbAntenna,
  TbNavigation,
  TbRobot,
  TbBellRinging,
} from "react-icons/tb";
import StatCard from "./StatCard";
import StatCardSkeleton from "./StatCardSkeleton";
import { buildStatCards, tickSeries } from "../constants/dashboardData";
import { SATELLITES } from "../constants/satellites";
import useAlerts from "../hooks/useAlerts";

const iconMap = {
  "mission-safety": TbShieldCheck,
  "threat-level": TbAlertTriangle,
  "satellites-online": TbSatellite,
  "solar-activity": TbSun,
  communication: TbAntenna,
  navigation: TbNavigation,
  "ai-agents": TbRobot,
  "todays-alerts": TbBellRinging,
};

/**
 * Props:
 *  - onCardClick: (key: string) => void   optional, e.g. to scroll to a section
 */
export default function DashboardCards({ onCardClick }) {
  const { alerts } = useAlerts();
  const [loading, setLoading] = useState(true);
  const [cards, setCards] = useState([]);

  useEffect(() => {
    let cancelled = false;

    const timer = setTimeout(() => {
      if (cancelled) return;
      setCards(
        buildStatCards({
          satellites: SATELLITES,
          alertsCount: alerts.length,
        })
      );
      setLoading(false);
    }, 700);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the "Today's Alerts" card synced as the live feed grows/shrinks.
  useEffect(() => {
    if (loading) return;
    setCards((prev) =>
      prev.map((card) =>
        card.key === "todays-alerts" ? { ...card, value: alerts.length } : card
      )
    );
  }, [alerts.length, loading]);

  useEffect(() => {
    if (loading) return;

    const interval = setInterval(() => {
      setCards((prev) =>
        prev.map((card) => {
          if (card.key === "satellites-online" || card.key === "todays-alerts") {
            return card;
          }
          return { ...card, data: tickSeries(card.data) };
        })
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [loading]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <StatCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => (
        <StatCard
          key={card.key}
          icon={iconMap[card.key]}
          onClick={onCardClick ? () => onCardClick(card.key) : undefined}
          {...card}
        />
      ))}
    </div>
  );
}