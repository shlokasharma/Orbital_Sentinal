/**
 * Synthesised alert tone — no audio asset needed, so nothing to load or ship.
 * Browsers block audio until the user has interacted with the page; the
 * try/catch keeps that from ever surfacing as an error.
 */

let ctx = null;

const FREQ = {
  critical: 880,
  warning: 620,
  info: 440,
};

export function playAlertTone(severity = "info") {
  if (typeof window === "undefined") return;

  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    ctx ??= new AudioCtx();
    if (ctx.state === "suspended") ctx.resume();

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(FREQ[severity] ?? FREQ.info, now);

    // Short pluck envelope — audible but not obnoxious on repeat.
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(severity === "critical" ? 0.12 : 0.07, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.4);

    // Critical gets a second beep so it reads as urgent.
    if (severity === "critical") {
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(1100, now + 0.18);
      gain2.gain.setValueAtTime(0.0001, now + 0.18);
      gain2.gain.exponentialRampToValueAtTime(0.1, now + 0.2);
      gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(now + 0.18);
      osc2.stop(now + 0.55);
    }
  } catch {
    /* audio unavailable — never block the UI for it */
  }
}
