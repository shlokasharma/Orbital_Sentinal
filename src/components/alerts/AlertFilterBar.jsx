import { motion } from "framer-motion";
import { SEVERITIES, SEVERITY_CONFIG } from "../../constants/alertsData";

/**
 * Segmented severity filter with live counts.
 *
 * Props:
 *  - value:    "all" | "critical" | "warning" | "info"
 *  - onChange: (next) => void
 *  - counts:   { critical: n, warning: n, info: n }
 *  - total:    number
 */
export default function AlertFilterBar({ value, onChange, counts = {}, total = 0 }) {
  const options = [
    { key: "all", label: "All", count: total, text: "text-[var(--color-text)]" },
    ...SEVERITIES.map((s) => ({
      key: s,
      label: SEVERITY_CONFIG[s].label,
      count: counts[s] ?? 0,
      text: SEVERITY_CONFIG[s].text,
    })),
  ];

  return (
    <div className="flex flex-wrap items-center gap-1 rounded-xl border border-[var(--color-border)] bg-white/5 p-1">
      {options.map((opt) => {
        const active = value === opt.key;

        return (
          <button
            key={opt.key}
            type="button"
            onClick={() => onChange(opt.key)}
            className={`relative flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${
              active ? opt.text : "text-[var(--color-text-dim)] hover:text-[var(--color-text)]"
            }`}
          >
            {active && (
              <motion.span
                layoutId="alert-filter-pill"
                className="absolute inset-0 rounded-lg border border-[var(--color-border)] bg-white/10"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}

            <span className="relative">{opt.label}</span>

            <span
              className={`relative rounded-md px-1.5 py-0.5 text-[10px] tabular-nums ${
                active ? "bg-white/10" : "bg-white/5"
              }`}
            >
              {opt.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
