// Batch 2: Setup & One-Skill Prompt (57.4s)
window.__timelines = window.__timelines || {};

(function () {
  lucide.createIcons();

  // Initialize continuous Antigravity 4-color Ripple background
  const bgCanvas = document.getElementById("bg-canvas");
  if (typeof initAntigravityBg === "function" && bgCanvas) {
    initAntigravityBg(bgCanvas);
  }

  // Set initial GSAP positions cleanly (no CSS transform conflicts)
  gsap.set("#stage-window", { xPercent: -50, yPercent: -50 });
  gsap.set("#focus-callout", { xPercent: -50, y: 12 });
  gsap.set("#options-hud", { xPercent: -50, y: 12 });
  gsap.set("#speed-hud", { y: -10 });
  gsap.set("#verify-hud", { y: 24 });
  gsap.set(".stack-card", { x: 40 });
  gsap.set("#stack-summary", { y: 20 });

  // Initialize reusable Zero-Gravity floating astronaut algorithm for Pip
  const updatePip = typeof createPipFloater === "function"
    ? createPipFloater("#pip-mascot", {
        pipSize: 112,
        marginX: 28,
        marginY: 22,
        cornerRadius: 90,
        orbitSpeed: 0.011,
        startOffset: 0.72
      })
    : function () {};

  const tl = gsap.timeline({
    paused: true,
    onUpdate: function () {
      const t = tl.time();
      if (typeof window.drawAntigravityBg === "function") {
        window.drawAntigravityBg(t);
      }
      updatePip(t);
    }
  });

  // 0.00s - 5.20s: Blank folder intro + Window entrance + Pip fade-in
  tl.fromTo("#stage-window",
    { scale: 0.88, y: 40, opacity: 0 },
    { scale: 1, y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }, 0.0)
    .to("#headline-main", { opacity: 1, duration: 0.45, ease: "power2.out" }, 0.2)
    .to("#pip-mascot", { opacity: 1, duration: 0.6, ease: "power2.out" }, 0.4)
    .to("#clip01", { scale: 1.28, transformOrigin: "50% 82%", duration: 2.2, ease: "power2.inOut" }, 1.6);

  // 5.20s - 21.00s: Split-screen Stack Blueprint (Video slides left, 4 stack cards pop in on right)
  tl.to("#headline-main", { opacity: 0, duration: 0.3 }, 5.2)
    .to("#clip01", { scale: 1, transformOrigin: "50% 50%", duration: 0.6, ease: "power2.out" }, 5.2)
    .to("#stage-window", { x: -340, scale: 0.56, duration: 0.75, ease: "power3.inOut" }, 5.3)
    .to("#card-1", { opacity: 1, x: 0, duration: 0.45, ease: "back.out(1.4)" }, 8.8)
    .to("#card-2", { opacity: 1, x: 0, duration: 0.45, ease: "back.out(1.4)" }, 11.4)
    .to("#card-3", { opacity: 1, x: 0, duration: 0.45, ease: "back.out(1.4)" }, 13.6)
    .to("#card-4", { opacity: 1, x: 0, duration: 0.45, ease: "back.out(1.4)" }, 15.8)
    .to("#stack-summary", { opacity: 1, y: 0, duration: 0.5, ease: "back.out(1.5)" }, 18.2);

  // 21.00s - 25.00s: Drop skill file & hit enter (Stack exits, Window returns center & zooms deep into chat box)
  tl.to(["#stack-panel", "#pip-mascot"], { opacity: 0, duration: 0.35, ease: "power2.in" }, 20.8)
    .to("#stage-window", { x: 0, scale: 1, duration: 0.65, ease: "power3.inOut" }, 21.0)
    .to("#clip01", { scale: 1.85, transformOrigin: "50% 92%", duration: 0.9, ease: "power2.inOut" }, 21.4)
    .to("#focus-callout", { opacity: 1, y: -8, duration: 0.35, ease: "back.out(1.7)" }, 22.0);

  // 25.00s - 35.00s: 8x Auto Setup & Verification Checklist
  tl.to("#focus-callout", { opacity: 0, duration: 0.25 }, 24.8)
    .to("#clip01", { scale: 1.15, transformOrigin: "50% 50%", duration: 0.7, ease: "power2.out" }, 25.0)
    .to("#speed-hud", { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 25.1)
    .to("#verify-hud", { opacity: 1, y: 0, duration: 0.5, ease: "back.out(1.5)" }, 26.2)
    .from(".verify-row", { opacity: 0, x: -16, stagger: 1.4, duration: 0.4, ease: "power2.out" }, 27.0);

  // 35.00s - 43.50s: Option A vs Option B
  tl.to(["#speed-hud", "#verify-hud"], { opacity: 0, y: 12, duration: 0.35 }, 34.8)
    .to("#clip01", { scale: 1.45, transformOrigin: "50% 62%", duration: 0.7, ease: "power2.inOut" }, 35.2)
    .to("#options-hud", { opacity: 1, y: -8, duration: 0.45, ease: "back.out(1.5)" }, 36.2);

  // 43.50s - 48.00s: Pick Option A & Paste Link
  tl.add(() => {
    document.getElementById("opt-a")?.classList.add("active");
  }, 43.6)
    .to("#opt-a", { scale: 1.08, duration: 0.35, ease: "back.out(1.8)" }, 43.6)
    .to("#opt-b", { opacity: 0.45, duration: 0.35 }, 43.6)
    .to("#clip01", { scale: 1.75, transformOrigin: "50% 88%", duration: 0.7, ease: "power2.inOut" }, 44.5);

  // 48.00s - 57.40s: Downloading & Extracting Frames (8x speed-ramp + Pip outro)
  tl.to("#options-hud", { opacity: 0, y: 12, duration: 0.3 }, 48.0)
    .to("#clip01", { scale: 1.08, transformOrigin: "50% 50%", duration: 0.7, ease: "power2.out" }, 48.1)
    .to("#speed-hud", { opacity: 1, y: 0, duration: 0.35 }, 48.3)
    .to("#pip-mascot", { opacity: 1, duration: 0.5, ease: "power2.out" }, 50.0)
    .to(["#stage-window", "#speed-hud", "#pip-mascot"], { opacity: 0, duration: 0.45 }, 56.9);

  tl.seek(0);
  window.__timelines["main"] = tl;
})();
