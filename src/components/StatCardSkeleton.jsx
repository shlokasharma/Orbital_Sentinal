export default function StatCardSkeleton() {
  return (
    <div className="relative rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-panel)]/60 backdrop-blur-xl p-4 overflow-hidden animate-pulse">
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-lg bg-white/5" />
        <div className="h-3 w-24 rounded bg-white/5" />
      </div>
      <div className="mt-4 flex items-end justify-between gap-2">
        <div className="h-6 w-16 rounded bg-white/5" />
        <div className="h-10 w-20 rounded bg-white/5" />
      </div>
    </div>
  );
}