import { useEffect, useState } from "react";
import { TbSearch } from "react-icons/tb";

import AlertBell from "./alerts/AlertBell";

export default function TopNavbar() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = time.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const formattedDate = time.toLocaleDateString([], {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <header className="h-16 w-full shrink-0 border-b border-[var(--color-border)] bg-[var(--color-bg-panel)]/60 backdrop-blur-xl flex items-center justify-between px-6 gap-6">
      {/* Project name */}
      <div className="flex items-center gap-2 shrink-0">
        <span className="font-display text-sm tracking-widest text-[var(--color-text)]">
          MISSION <span className="text-[var(--color-primary)]">CONTROL</span>
        </span>
      </div>

      {/* Search */}
      <div className="hidden md:flex items-center flex-1 max-w-md">
        <div className="flex items-center gap-2 w-full px-3 py-2 rounded-lg bg-white/5 border border-[var(--color-border)] focus-within:border-[var(--color-primary)] transition-colors">
          <TbSearch className="text-[var(--color-text-dim)] text-lg shrink-0" />
          <input
            type="text"
            placeholder="Search satellites, alerts, reports..."
            className="w-full bg-transparent outline-none text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-dim)]"
          />
        </div>
      </div>

      {/* Right cluster */}
      <div className="flex items-center gap-4 md:gap-6 shrink-0">
        {/* Mission status */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--color-success)]/10 border border-[var(--color-success)]/30">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-success)] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-success)]"></span>
          </span>
          <span className="text-xs font-medium text-[var(--color-success)] tracking-wide">
            MISSION NOMINAL
          </span>
        </div>

        {/* Current time (animated) */}
        <div className="hidden lg:flex flex-col items-end leading-tight">
          <span className="text-sm font-medium text-[var(--color-text)] font-display tabular-nums">
            {formattedTime}
          </span>
          <span className="text-[10px] text-[var(--color-text-dim)] uppercase tracking-wide">
            {formattedDate}
          </span>
        </div>

        {/* Notifications — Module 10 */}
        <AlertBell />

        {/* User avatar */}
        <button className="flex items-center gap-2 pl-3 border-l border-[var(--color-border)]">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--color-secondary)] to-[var(--color-accent)] flex items-center justify-center text-xs font-bold text-black">
            OS
          </div>
        </button>
      </div>
    </header>
  );
}