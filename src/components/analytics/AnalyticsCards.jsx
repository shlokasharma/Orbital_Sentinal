// src/components/analytics/AnalyticsCards.jsx

import { motion } from "framer-motion";
import {
  TbShieldCheck,
  TbAlertTriangle,
  TbSatellite,
  TbBellRinging,
  TbTrendingUp,
  TbTrendingDown,
} from "react-icons/tb";

const iconMap = {
  "Mission Safety": TbShieldCheck,
  "Threat Index": TbAlertTriangle,
  "Active Satellites": TbSatellite,
  "Alerts Today": TbBellRinging,
};

const colorMap = {
  emerald: "text-emerald-400",
  red: "text-red-400",
  cyan: "text-cyan-400",
  yellow: "text-yellow-400",
};

export default function AnalyticsCards({ cards }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
      {cards.map((card, index) => {
        const Icon = iconMap[card.title];

        return (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{
              y: -5,
              scale: 1.02,
            }}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-panel)]/70 backdrop-blur-xl p-6 shadow-lg"
          >
            <div className="flex justify-between items-center">

              <div>
                <p className="text-sm text-[var(--color-text-muted)]">
                  {card.title}
                </p>

                <h2 className="text-4xl font-bold mt-3 text-[var(--color-text)]">
                  {card.value}
                </h2>

                <div className="flex items-center gap-2 mt-3">

                  {card.trend === "up" ? (
                    <TbTrendingUp className="text-emerald-400" />
                  ) : (
                    <TbTrendingDown className="text-red-400" />
                  )}

                  <span
                    className={
                      card.trend === "up"
                        ? "text-emerald-400"
                        : "text-red-400"
                    }
                  >
                    {card.change}
                  </span>
                </div>
              </div>

              <div
                className={`text-5xl ${colorMap[card.color]}`}
              >
                <Icon />
              </div>

            </div>
          </motion.div>
        );
      })}
    </div>
  );
}