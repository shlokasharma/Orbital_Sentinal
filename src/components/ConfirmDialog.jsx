import { AnimatePresence, motion } from "framer-motion";
import { TbAlertTriangle } from "react-icons/tb";

/**
 * Lightweight, self-contained confirmation dialog.
 *
 * Intentionally minimal — no portal library, no global modal system — because
 * the app has none and this is the only blocking confirm in the product. It
 * reuses the existing CSS-variable design tokens so it matches the app's look
 * without introducing a new visual language.
 *
 * Props:
 *  - open: boolean
 *  - title: string
 *  - confirmLabel?: string   (default "Confirm")
 *  - cancelLabel?: string    (default "Cancel")
 *  - busy?: boolean          disables buttons while an action is in flight
 *  - onConfirm: () => void
 *  - onCancel: () => void
 *  - children: dialog body (the warning copy)
 */
export default function ConfirmDialog({
  open,
  title,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  busy = false,
  onConfirm,
  onCancel,
  children,
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={busy ? undefined : onCancel}
            aria-hidden="true"
          />

          {/* Dialog */}
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="relative w-full max-w-md rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-panel)] p-5 shadow-2xl"
          >
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-danger)]/10 text-[var(--color-danger)]">
                <TbAlertTriangle className="text-xl" />
              </div>
              <h2 className="text-base font-semibold text-[var(--color-text)]">{title}</h2>
            </div>

            <div className="mb-5 text-sm leading-relaxed text-[var(--color-text-muted)]">
              {children}
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onCancel}
                disabled={busy}
                className="rounded-lg border border-[var(--color-border)] bg-white/5 px-3 py-1.5 text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {cancelLabel}
              </button>
              <button
                type="button"
                onClick={onConfirm}
                disabled={busy}
                className="rounded-lg border border-[var(--color-danger)]/40 bg-[var(--color-danger)]/15 px-3 py-1.5 text-xs font-semibold text-[var(--color-danger)] transition-colors hover:bg-[var(--color-danger)]/25 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {busy ? "Running…" : confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
