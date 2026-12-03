// Shared Signature Background: Antigravity 4-Color Ripple Particle Canvas
// Usage: include <canvas id="agy-ripple" width="1920" height="1080"></canvas> and call initAntigravityBg(t)
window.initAntigravityBg = function (canvasId = "agy-ripple") {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return () => {};
  const ctx = canvas.getContext("2d");
  const W = 1920, H = 1080, STEP = 44;
  const COLORS = [
    "rgba(66, 133, 244, 0.45)",  // Google Blue #4285F4
    "rgba(234, 67, 53, 0.45)",   // Google Red #EA4335
    "rgba(251, 188, 5, 0.50)",   // Google Yellow #FBBC05
    "rgba(52, 168, 83, 0.45)"    // Google Green #34A853
  ];
  const pts = [];
  for (let x = STEP / 2; x < W; x += STEP) {
    for (let y = STEP / 2; y < H; y += STEP) {
      pts.push({ x, y, color: COLORS[(Math.floor(x / STEP) + Math.floor(y / STEP)) % 4] });
    }
  }
  return function drawAt(t) {
    ctx.clearRect(0, 0, W, H);
    const cx = W * 0.5 + Math.cos(t * 0.45) * (W * 0.38);
    const cy = H * 0.5 + Math.sin(t * 0.65) * (H * 0.36);
    for (const p of pts) {
      const dx = p.x - cx, dy = p.y - cy;
      const dist = Math.hypot(dx, dy);
      const angle = Math.atan2(dy, dx);
      const wave = Math.sin(dist * 0.014 - t * 2.8) * Math.exp(-dist * 0.0008);
      const push = Math.max(0, 1 - dist / 900) * 16 + wave * 14;
      const px = p.x + Math.cos(angle) * push;
      const py = p.y + Math.sin(angle) * push;
      const isLit = dist < 420;
      const len = isLit ? 5 + (1 - dist / 420) * 12 : 4;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(angle);
      ctx.fillStyle = isLit ? p.color : "rgba(17, 24, 39, 0.14)";
      ctx.beginPath();
      ctx.roundRect(-len / 2, -1.8, len, 3.6, 1.8);
      ctx.fill();
      ctx.restore();
    }
  };
};
