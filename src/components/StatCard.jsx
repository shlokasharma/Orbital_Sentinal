import { AreaChart, Area, ResponsiveContainer } from "recharts";

export default function StatCard({ icon: Icon, title, value, unit, trend, color = "primary", data, onClick }) {
  const colorMap = {
    primary: "var(--color-primary)",
    success: "var(--color-success)",
    warning: "var(--color-warning)",
    danger: "var(--color-danger)",
    secondary: "var(--color-secondary)",
    accent: "var(--color-accent)",
  };
  const stroke = colorMap[color] || colorMap.primary;

  const Wrapper = onClick ? "button" : "div";

  return (
    <Wrapper
      onClick={onClick}
      type={onClick ? "button" : undefined}
      className={`relative rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-panel)]/60 backdrop-blur-xl p-4 overflow-hidden hover:border-[var(--color-primary)]/40 transition-colors text-left w-full ${
        onClick ? "cursor-pointer" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: `${stroke}1A`, color: stroke }}
          >
            <Icon className="text-lg" />
          </div>
          <span className="text-xs text-[var(--color-text-muted)] uppercase tracking-wide leading-tight">
            {title}
          </span>
        </div>
        {trend != null && (
          <span
            className={`text-xs font-medium shrink-0 whitespace-nowrap ${
              trend >= 0 ? "text-[var(--color-success)]" : "text-[var(--color-danger)]"
            }`}
          >
            {trend >= 0 ? "+" : ""}
            {trend}%
          </span>
        )}
      </div>

      <div className="mt-3 flex items-end justify-between gap-2">
        <span className="text-2xl font-display text-[var(--color-text)] whitespace-nowrap">
          {value}
          {unit && <span className="text-sm text-[var(--color-text-dim)] ml-1">{unit}</span>}
        </span>

        <div className="w-20 h-10 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id={`grad-${title}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={stroke} stopOpacity={0.5} />
                  <stop offset="100%" stopColor={stroke} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="v"
                stroke={stroke}
                strokeWidth={2}
                fill={`url(#grad-${title})`}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Wrapper>
  );
}