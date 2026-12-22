// Match the blank map chime, using the game's existing audio context.
window.playQuizMiss = function (ctx) {
  if (!ctx) return;
  try {
    if (ctx.state === 'suspended' || ctx.state === 'interrupted') ctx.resume().catch(() => {});
    const start = ctx.currentTime;
    [330, 247].forEach((hz, i) => {
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      const at = start + i * 0.095;
      osc.frequency.value = hz;
      gain.gain.setValueAtTime(0, at);
      gain.gain.linearRampToValueAtTime(0.055, at + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.22);
      osc.connect(gain).connect(ctx.destination);
      osc.start(at);
      osc.stop(at + 0.23);
    });
  } catch { /* Keep the quiz playable when audio is unavailable. */ }
};
