import { useState } from "react";
import { motion } from "framer-motion";
import {
  TbActivity,
  TbPlayerPlay,
  TbAlertTriangle,
  TbRobot,
  TbClipboardText,
  TbHeartRateMonitor,
  TbSatellite,
  TbBolt,
} from "react-icons/tb";

import useSimulation from "../hooks/useSimulation";
import ConfirmDialog from "../components/ConfirmDialog";

// Exact backend keys — see simulation constants (solar_storm/collision/space_debris).
const THREATS = [
  { value: "solar_storm", label: "Solar Storm" },
  { value: "collision", label: "Collision" },
  { value: "space_debris", label: "Space Debris" },
];

// Severity keys are lowercased by the backend (low/medium/high/critical).
const SEVERITIES = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "critical", label: "Critical" },
];

/** Section wrapper mirroring the RightPanel visual pattern. */
function Section({ icon: Icon, title, children }) {
  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-panel)]/60 p-4 backdrop-blur-xl">
      <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
        {Icon && <Icon className="text-sm text-[var(--color-primary)]" />}
        <span>{title}</span>
      </div>
      {children}
    </div>
  );
}

function Metric({ label, value, unit }) {
  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-white/5 p-3 text-center">
      <p className="font-display text-lg text-[var(--color-text)]">
        {value}
        {unit ? <span className="text-xs text-[var(--color-text-dim)]"> {unit}</span> : null}
      </p>
      <p className="mt-0.5 text-[10px] uppercase tracking-wide text-[var(--color-text-dim)]">
        {label}
      </p>
    </div>
  );
}

function Prose({ text }) {
  if (!text) return <p className="text-[var(--color-text-dim)]">—</p>;
  return <p className="whitespace-pre-line text-[var(--color-text-muted)]">{text}</p>;
}

export default function Simulation() {
  const { result, running, error, run } = useSimulation();

  const [threat, setThreat] = useState(THREATS[0].value);
  const [severity, setSeverity] = useState(SEVERITIES[1].value);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const ai = result?.ai_analysis;

  const handleConfirm = () => {
    setConfirmOpen(false);
    run(threat, severity); // exactly one request; hook guards against duplicates
  };

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-5 p-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
          <TbActivity className="text-xl" />
        </div>
        <div>
          <h1 className="text-lg font-semibold text-[var(--color-text)]">Threat Simulation</h1>
          <p className="text-xs text-[var(--color-text-dim)]">
            Run a multi-agent AI impact analysis against the live fleet.
          </p>
        </div>
      </div>

      {/* Destructive-action notice */}
      <div className="flex items-start gap-2.5 rounded-xl border border-[var(--color-warning)]/30 bg-[var(--color-warning)]/10 px-4 py-3 text-xs text-[var(--color-warning)]">
        <TbAlertTriangle className="mt-0.5 shrink-0 text-sm" />
        <p>
          Running a simulation <strong>modifies backend database state</strong> (it damages
          satellite records) and <strong>consumes Groq API credits</strong>. It runs exactly once
          per confirmation and is never retried automatically.
        </p>
      </div>

      {/* Controls */}
      <div className="grid gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-panel)]/60 p-4 backdrop-blur-xl sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <label className="flex flex-col gap-1.5 text-xs">
          <span className="font-medium uppercase tracking-wide text-[var(--color-text-muted)]">
            Threat
          </span>
          <select
            value={threat}
            onChange={(e) => setThreat(e.target.value)}
            disabled={running}
            className="rounded-lg border border-[var(--color-border)] bg-white/5 px-3 py-2 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-primary)] disabled:opacity-40"
          >
            {THREATS.map((t) => (
              <option key={t.value} value={t.value} className="bg-[var(--color-bg-panel)]">
                {t.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-xs">
          <span className="font-medium uppercase tracking-wide text-[var(--color-text-muted)]">
            Severity
          </span>
          <select
            value={severity}
            onChange={(e) => setSeverity(e.target.value)}
            disabled={running}
            className="rounded-lg border border-[var(--color-border)] bg-white/5 px-3 py-2 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-primary)] disabled:opacity-40"
          >
            {SEVERITIES.map((s) => (
              <option key={s.value} value={s.value} className="bg-[var(--color-bg-panel)]">
                {s.label}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          disabled={running}
          className="flex items-center justify-center gap-2 rounded-lg bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-dark)] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <TbPlayerPlay className="text-base" />
          {running ? "Running…" : "Run Simulation"}
        </button>
      </div>

      {/* Error state */}
      {error && (
        <div className="rounded-xl border border-[var(--color-danger)]/30 bg-[var(--color-danger)]/10 px-4 py-3 text-sm text-[var(--color-danger)]">
          Simulation failed. No result was returned. You can adjust the parameters and run again.
        </div>
      )}

      {/* Loading state */}
      {running && (
        <div className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-panel)]/60 px-4 py-4 text-sm text-[var(--color-text-muted)]">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--color-primary)] border-t-transparent" />
          Running multi-agent analysis… this may take several seconds.
        </div>
      )}

      {/* Results */}
      {result && !running && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col gap-4"
        >
          {/* Status + key metrics */}
          <Section icon={TbBolt} title="Status">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <Metric label="Risk Score" value={result.risk_score} unit="/ 100" />
              <Metric label="Severity" value={result.severity} />
              <Metric label="Affected Sats" value={result.affected_satellites} />
              <Metric
                label="Recovery"
                value={result.estimated_recovery_hours}
                unit="h"
              />
              <Metric label="Comm Loss" value={result.communication_loss} unit="%" />
              <Metric label="GPS Loss" value={result.gps_accuracy_loss} unit="%" />
            </div>
            {Array.isArray(result.affected_systems) && result.affected_systems.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {result.affected_systems.map((sys, i) => (
                  <span
                    key={i}
                    className="rounded-full border border-[var(--color-border)] bg-white/5 px-2 py-0.5 text-[11px] text-[var(--color-text-muted)]"
                  >
                    {sys}
                  </span>
                ))}
              </div>
            )}
          </Section>

          {/* AI analysis */}
          <Section icon={TbRobot} title="AI Analysis">
            <div className="flex flex-col gap-3 text-sm">
              {ai?.impact && (
                <div>
                  <p className="mb-1 text-xs font-semibold text-[var(--color-text)]">Impact</p>
                  <Prose text={ai.impact} />
                </div>
              )}
              <div>
                <p className="mb-1 text-xs font-semibold text-[var(--color-text)]">Explanation</p>
                <Prose text={ai?.explanation} />
              </div>
            </div>
          </Section>

          {/* Recommendations */}
          <Section icon={TbSatellite} title="Recommendations">
            <div className="flex flex-col gap-3 text-sm">
              <Prose text={result.recommendation} />
              {ai?.advisor && (
                <div>
                  <p className="mb-1 text-xs font-semibold text-[var(--color-text)]">
                    Advisor guidance
                  </p>
                  <Prose text={ai.advisor} />
                </div>
              )}
            </div>
          </Section>

          {/* Recovery strategy */}
          <Section icon={TbHeartRateMonitor} title="Recovery Strategy">
            <div className="text-sm">
              <p className="mb-2 text-xs text-[var(--color-text-dim)]">
                Estimated recovery time: {result.estimated_recovery_hours} hours
              </p>
              <Prose text={ai?.recovery} />
            </div>
          </Section>

          {/* Generated report */}
          <Section icon={TbClipboardText} title="Generated Report">
            <div className="text-sm">
              <Prose text={ai?.report} />
            </div>
          </Section>
        </motion.div>
      )}

      {/* Empty state */}
      {!result && !running && !error && (
        <div className="rounded-2xl border border-dashed border-[var(--color-border)] px-4 py-10 text-center text-sm text-[var(--color-text-dim)]">
          Select a threat and severity, then run a simulation to see the AI impact analysis.
        </div>
      )}

      {/* Confirmation dialog — the safety gate before any destructive run */}
      <ConfirmDialog
        open={confirmOpen}
        title="Run this simulation?"
        confirmLabel="Yes, run it"
        cancelLabel="Cancel"
        busy={running}
        onConfirm={handleConfirm}
        onCancel={() => setConfirmOpen(false)}
      >
        <p className="mb-2">
          You are about to run a <strong>{threat.replace("_", " ")}</strong> simulation at{" "}
          <strong>{severity}</strong> severity.
        </p>
        <p>
          This will <strong className="text-[var(--color-danger)]">modify backend database
          state</strong> (damaging satellite records) and{" "}
          <strong className="text-[var(--color-danger)]">consume Groq API credits</strong>. It runs
          once and is not retried automatically.
        </p>
      </ConfirmDialog>
    </div>
  );
}
