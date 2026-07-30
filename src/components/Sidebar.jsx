import { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import {
  TbRocket,
  TbLayoutDashboard,
  TbSatellite,
  TbActivity,
  TbBellRinging,
  TbChartBar,
  TbHistory,
  TbFileText,
  TbSettings,
  TbChevronLeft,
  TbChevronRight,
} from "react-icons/tb";

const navItems = [
  { label: "Mission", icon: TbRocket, path: "/mission" },
  { label: "Dashboard", icon: TbLayoutDashboard, path: "/dashboard" },
  { label: "Satellites", icon: TbSatellite, path: "/satellites" },
  { label: "Simulation", icon: TbActivity, path: "/simulation" },
  { label: "Alerts", icon: TbBellRinging, path: "/alerts" },
  { label: "Analytics", icon: TbChartBar, path: "/analytics" },
  { label: "Replay", icon: TbHistory, path: "/replay" },
  { label: "Reports", icon: TbFileText, path: "/reports" },
  { label: "Settings", icon: TbSettings, path: "/settings" },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.aside
      animate={{ width: collapsed ? 80 : 256 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="hidden md:flex flex-col shrink-0 h-full border-r border-[var(--color-border)] bg-[var(--color-bg-panel)]/60 backdrop-blur-xl overflow-hidden"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 h-16 px-4 border-b border-[var(--color-border)]">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(34,211,238,0.5)]">
          <TbRocket className="text-black text-lg" />
        </div>
        {!collapsed && (
          <span className="font-display text-sm tracking-widest text-[var(--color-text)] whitespace-nowrap">
            ORBITAL <span className="text-[var(--color-primary)]">SENTINEL</span>
          </span>
        )}
      </div>

      {/* Nav items */}
      <nav className="flex-1 py-4 px-2 flex flex-col gap-1 overflow-y-auto">
        {navItems.map(({ label, icon: Icon, path }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `group relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                isActive
                  ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
                  : "text-[var(--color-text-muted)] hover:bg-white/5 hover:text-[var(--color-text)]"
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="sidebar-active-indicator"
                    className="absolute left-0 top-0 h-full w-1 rounded-r-full bg-[var(--color-primary)] shadow-[0_0_12px_var(--color-primary)]"
                  />
                )}
                <Icon className="text-lg shrink-0" />
                {!collapsed && <span className="whitespace-nowrap">{label}</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed((prev) => !prev)}
        className="flex items-center justify-center gap-2 h-12 border-t border-[var(--color-border)] text-[var(--color-text-dim)] hover:text-[var(--color-primary)] hover:bg-white/5 transition-colors"
      >
        {collapsed ? (
          <TbChevronRight />
        ) : (
          <>
            <TbChevronLeft />
            <span className="text-xs">Collapse</span>
          </>
        )}
      </button>
    </motion.aside>
  );
}