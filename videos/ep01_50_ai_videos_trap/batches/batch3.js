window.BATCHES = window.BATCHES || {};
window.BATCHES[3] = {
  start: 88.2,
  duration: 45.0,
  tag: "● AGY // 03_POLICY_DETECTION",
  mount(container, tl, offset) {
    container.innerHTML = `
      <div id="b3-wrap" style="position:absolute;inset:0;font-family:'Inter',sans-serif;">
        <!-- Beat 1 (0s -> 12.6s): Real YouTube Studio Earn / Monetization Wall -->
        <div id="b3-1" class="stage" style="opacity:1;flex-direction:column;">
          <div style="font-family:'Space Grotesk',sans-serif;font-size:44px;font-weight:700;margin-bottom:24px;">The <em style="color:#E11D48;">Second</em> Wall</div>
          <div style="width:1380px;height:680px;background:#1F1F1F;color:#F1F1F1;border:4px solid #111827;border-radius:18px;box-shadow:12px 12px 0 #111827;overflow:hidden;display:grid;grid-template-columns:220px 1fr;">
            <div style="background:#181818;border-right:1px solid #303030;padding:20px 14px;display:flex;flex-direction:column;gap:10px;font-size:15px;color:#AAAAAA;">
              <div style="font-weight:700;color:#fff;padding:8px 12px;margin-bottom:8px;">▶ Studio</div>
              <div style="padding:10px 12px;">Dashboard</div>
              <div style="padding:10px 12px;">Content</div>
              <div style="padding:10px 12px;">Analytics</div>
              <div style="padding:10px 12px;background:#282828;color:#fff;border-radius:8px;font-weight:600;border-left:4px solid #E11D48;">$ Earn</div>
            </div>
            <div style="padding:36px 48px;display:flex;flex-direction:column;justify-content:center;gap:28px;">
              <div style="font-size:28px;font-weight:700;">Channel monetization</div>
              <div id="ypp-lock-box" style="background:#282828;border:2px solid #E11D48;border-radius:14px;padding:28px 32px;display:flex;align-items:center;gap:24px;">
                <div style="width:64px;height:64px;border-radius:50%;background:rgba(225,29,72,0.15);display:flex;align-items:center;justify-content:center;color:#E11D48;"><i data-lucide="shield-alert" style="width:36px;height:36px;"></i></div>
                <div>
                  <div style="font-size:22px;font-weight:700;color:#E11D48;">Not eligible for monetization</div>
                  <div style="font-size:16px;color:#AAAAAA;margin-top:6px;">Strict policies against repetitious and mass-produced content.</div>
                </div>
              </div>
              <div id="policy-bar" style="background:#181818;border:1px solid #3E3E3E;border-radius:12px;padding:18px 24px;display:flex;justify-content:space-between;align-items:center;opacity:0;">
                <span style="font-size:16px;color:#F59E0B;font-weight:600;">Policy Violation: Repetitious Content</span>
                <span style="background:#E11D48;color:#fff;padding:6px 14px;border-radius:6px;font-size:13px;font-weight:700;">RESTRICTED</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Beat 2 (12.6s -> 25.2s): Real YouTube Studio Content Table + Laser Scanner -->
        <div id="b3-2" class="stage" style="flex-direction:column;">
          <div style="font-family:'Space Grotesk',sans-serif;font-size:44px;font-weight:700;margin-bottom:24px;">System <em style="color:#E11D48;">Pattern</em> Scanner</div>
          <div style="width:1420px;background:#1F1F1F;color:#F1F1F1;border:4px solid #111827;border-radius:18px;box-shadow:12px 12px 0 #111827;overflow:hidden;position:relative;padding:28px 36px;">
            <div id="laser" style="position:absolute;top:0;bottom:0;width:4px;background:#E11D48;box-shadow:0 0 24px #E11D48;left:0;opacity:0;z-index:6;"></div>
            <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:20px;border-bottom:1px solid #303030;padding-bottom:14px;font-size:14px;color:#AAAAAA;font-weight:600;">
              <div>TEMPLATE</div><div>SCRIPT</div><div>VOICEOVER</div><div>VISUALS</div>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:20px;margin-top:20px;">
              <div id="sc1" style="background:#282828;border:2px solid #3E3E3E;border-radius:12px;padding:24px;opacity:0;"><i data-lucide="copy" style="width:40px;height:40px;color:#F59E0B;"></i><div style="font-size:20px;font-weight:700;margin-top:12px;">Identical</div><div style="font-size:14px;color:#AAAAAA;margin-top:4px;">Same layout x50</div></div>
              <div id="sc2" style="background:#282828;border:2px solid #3E3E3E;border-radius:12px;padding:24px;opacity:0;"><i data-lucide="refresh-cw" style="width:40px;height:40px;color:#00A896;"></i><div style="font-size:20px;font-weight:700;margin-top:12px;">Recycled</div><div style="font-size:14px;color:#AAAAAA;margin-top:4px;">Zero new insight</div></div>
              <div id="sc3" style="background:#282828;border:2px solid #3E3E3E;border-radius:12px;padding:24px;opacity:0;"><i data-lucide="mic-off" style="width:40px;height:40px;color:#E11D48;"></i><div style="font-size:20px;font-weight:700;margin-top:12px;">Automated</div><div style="font-size:14px;color:#AAAAAA;margin-top:4px;">0% commentary</div></div>
              <div id="sc4" style="background:#282828;border:2px solid #3E3E3E;border-radius:12px;padding:24px;opacity:0;"><i data-lucide="repeat" style="width:40px;height:40px;color:#E11D48;"></i><div style="font-size:20px;font-weight:700;margin-top:12px;">Formulaic</div><div style="font-size:14px;color:#AAAAAA;margin-top:4px;">Over and over</div></div>
            </div>
          </div>
        </div>

        <!-- Beat 3 (25.2s -> 32.0s): Side-by-Side Real UI (Viewer Feed vs Studio Review) -->
        <div id="b3-3" class="stage">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:40px;width:1460px;">
            <div style="background:#1F1F1F;color:#F1F1F1;border:4px solid #111827;border-radius:18px;padding:32px;box-shadow:10px 10px 0 #111827;">
              <div style="font-size:14px;color:#AAAAAA;font-weight:600;margin-bottom:16px;">HUMAN VIEWER FEED</div>
              <div style="background:#282828;border-radius:12px;padding:20px;display:flex;justify-content:space-between;align-items:center;">
                <span style="font-size:18px;font-weight:600;">✕ Not interested · Spam</span>
                <i data-lucide="trash-2" style="width:28px;height:28px;color:#E11D48;"></i>
              </div>
            </div>
            <div style="background:#1F1F1F;color:#F1F1F1;border:4px solid #111827;border-radius:18px;padding:32px;box-shadow:10px 10px 0 #111827;">
              <div style="font-size:14px;color:#AAAAAA;font-weight:600;margin-bottom:16px;">YOUTUBE REVIEW SYSTEM</div>
              <div style="background:#282828;border-radius:12px;padding:20px;display:flex;justify-content:space-between;align-items:center;">
                <span style="font-size:18px;font-weight:600;color:#E11D48;">Flagged: Content Farm</span>
                <i data-lucide="flag" style="width:28px;height:28px;color:#E11D48;"></i>
              </div>
            </div>
          </div>
        </div>

        <!-- Beat 4 (32.0s -> 45.0s): YPP Rejection + Density Grid -> $0.00 -->
        <div id="b3-4" class="stage" style="flex-direction:column;gap:28px;">
          <div style="width:1280px;background:#1F1F1F;color:#F1F1F1;border:4px solid #111827;border-radius:18px;padding:32px 40px;box-shadow:10px 10px 0 #111827;">
            <div style="display:flex;justify-content:space-between;font-size:20px;font-weight:700;margin-bottom:12px;">
              <span>YouTube Partner Program</span><span style="color:#00A896;">1,000 / 1,000 Subscribers</span>
            </div>
            <div style="width:100%;height:18px;background:#303030;border-radius:999px;overflow:hidden;"><div id="ypp-fill" style="width:0%;height:100%;background:#00A896;"></div></div>
            <div id="rej-stamp" style="margin-top:20px;background:rgba(225,29,72,0.14);border:2px solid #E11D48;color:#E11D48;padding:14px 20px;border-radius:10px;font-size:22px;font-weight:700;opacity:0;">
              ✕ Application Rejected: Repetitious Content
            </div>
          </div>
          <div id="payoff-row" style="display:flex;gap:28px;opacity:0;">
            <div style="background:#1F1F1F;color:#F1F1F1;border:4px solid #111827;border-radius:16px;padding:24px 36px;text-align:center;width:360px;"><div style="font-size:14px;color:#AAAAAA;">TIME SPENT</div><div style="font-size:34px;font-weight:700;margin-top:6px;">Months</div></div>
            <div style="background:#1F1F1F;color:#F1F1F1;border:4px solid #111827;border-radius:16px;padding:24px 36px;text-align:center;width:360px;"><div style="font-size:14px;color:#AAAAAA;">CONTENT TAB</div><div style="font-size:34px;font-weight:700;margin-top:6px;">300+ Videos</div></div>
            <div style="background:#1F1F1F;color:#E11D48;border:4px solid #E11D48;border-radius:16px;padding:24px 36px;text-align:center;width:360px;"><div style="font-size:14px;color:#AAAAAA;">ESTIMATED REVENUE</div><div style="font-size:40px;font-weight:700;margin-top:6px;">$0.00</div></div>
          </div>
        </div>
      </div>
    `;

    tl.fromTo("#ypp-lock-box", { scale: 0.94, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.4)" }, offset + 1.0);
    tl.fromTo("#policy-bar", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, offset + 7.5);
    tl.to("#b3-1", { opacity: 0, duration: 0.3 }, offset + 12.3);

    tl.to("#b3-2", { opacity: 1, duration: 0.3 }, offset + 12.6);
    tl.to("#laser", { opacity: 1, duration: 0.2 }, offset + 13.0);
    tl.to("#laser", { left: "100%", duration: 10.5, ease: "none" }, offset + 13.2);
    tl.fromTo("#sc1", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.35, ease: "back.out(1.4)" }, offset + 13.2);
    tl.fromTo("#sc2", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.35, ease: "back.out(1.4)" }, offset + 15.8);
    tl.fromTo("#sc3", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.35, ease: "back.out(1.4)" }, offset + 18.4);
    tl.fromTo("#sc4", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.35, ease: "back.out(1.4)" }, offset + 21.2);
    tl.to("#b3-2", { opacity: 0, duration: 0.3 }, offset + 24.9);

    tl.to("#b3-3", { opacity: 1, duration: 0.35 }, offset + 25.2);
    tl.to("#b3-3", { opacity: 0, duration: 0.3 }, offset + 31.7);

    tl.to("#b3-4", { opacity: 1, duration: 0.35 }, offset + 32.0);
    tl.to("#ypp-fill", { width: "100%", duration: 2.2, ease: "power2.out" }, offset + 32.5);
    tl.to("#rej-stamp", { opacity: 1, duration: 0.3 }, offset + 36.2);
    tl.fromTo("#payoff-row", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.4)" }, offset + 40.8);
    tl.to("#b3-wrap", { opacity: 0, duration: 0.3 }, offset + 44.7);
  }
};
