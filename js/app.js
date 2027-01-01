(function () {
  window.GeoApp = window.GeoApp || {};
  let currentView = "dashboard";
  let sessionSwitches = 0;
  let blurStartedAt = 0;

  function isClosedBookView(v) { return v === "practice" || v === "writing"; }

  function onLeaveApp() {
    if (!isClosedBookView(currentView)) return;
    if (!blurStartedAt) blurStartedAt = Date.now();
  }

  function onReturnApp() {
    if (!blurStartedAt) return;
    const awaySec = Math.max(1, Math.round((Date.now() - blurStartedAt) / 1000));
    blurStartedAt = 0;
    if (!isClosedBookView(currentView)) return;
    sessionSwitches += 1;
    window.GeoApp.Store.recordFocusSwitch(awaySec);
    const badge = document.getElementById("cb-focus-badge");
    if (badge) {
      badge.className = "cb-badge warn";
      badge.textContent = `🛡️ Left App: ${sessionSwitches}×`;
    }
  }

  function renderGuidedRibbon(stageIdx, stageTitle) {
    const Store = window.GeoApp.Store;
    const state = Store.getState();
    const steps = Store.getDaySteps(state.activeDay);
    const keys = Store.STAGE_KEYS;
    const shortLabels = ["1 Terms", "2 Lab", "3 Drills", "4 Write"];
    const showCB = stageIdx === 2 || stageIdx === 3;
    const cbHtml = showCB
      ? `<span id="cb-focus-badge" class="cb-badge ${sessionSwitches > 0 ? 'warn' : ''}">${sessionSwitches > 0 ? `🛡️ Left App: ${sessionSwitches}×` : '🛡️ Closed-Book Focus'}</span>`
      : "";
    return `
      ${state.parentFreeMode ? `
        <div class="parent-banner">
          <span><strong>🔓 Parent Free-Explore Mode Active</strong> — All 9 days &amp; stages temporarily unlocked for preview.</span>
          <button class="btn btn-sm btn-outline" id="btn-exit-parent-mode">Return to Guided Lock</button>
        </div>` : ""}
      <div class="guided-ribbon">
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <span class="mono" style="font-size:0.78rem; color:#FFE4A8; font-weight:700;">DAY ${state.activeDay} · STAGE ${stageIdx + 1} OF 4</span>
          <strong style="font-size:0.95rem;">${stageTitle}</strong>
          ${cbHtml}
        </div>
        <div class="ribbon-dots">
          ${keys.map((k, i) => {
            const done = !!steps[k];
            const active = i === stageIdx;
            const icon = done ? "✓" : (active ? "●" : (Store.isStageUnlocked(state.activeDay, k) ? "○" : "🔒"));
            return `<span class="r-dot ${done ? 'done' : (active ? 'active' : '')}">${icon} ${shortLabels[i]}</span>`;
          }).join("")}
        </div>
      </div>
    `;
  }

  function updateGlobalChrome() {
    const Store = window.GeoApp.Store;
    const state = Store.getState();
    const r = Store.getOverallReadiness();
    const steps = Store.getDaySteps(state.activeDay);
    const stageMap = { terms: "warmup", labs: "lab", practice: "drill", writing: "writing" };

    const pctEl = document.getElementById("rail-readiness-pct");
    const fillEl = document.getElementById("rail-readiness-fill");
    const mobPct = document.getElementById("mob-readiness-pct");
    if (pctEl) pctEl.textContent = r.pct + "%";
    if (fillEl) fillEl.style.width = r.pct + "%";
    if (mobPct) mobPct.textContent = r.pct + "%";

    const errBadge = document.getElementById("nav-badge-mistakes");
    if (errBadge) errBadge.textContent = r.unresolvedMistakes > 0 ? String(r.unresolvedMistakes) : "✓";

    const streakEl = document.getElementById("rail-streak-days");
    if (streakEl) {
      const days = state.streakDays || 1;
      streakEl.textContent = days + (days === 1 ? " day" : " days");
    }

    document.querySelectorAll("[data-nav]").forEach(btn => {
      const target = btn.getAttribute("data-nav");
      const unlocked = Store.isViewUnlocked(target);
      btn.classList.toggle("active", target === currentView);
      btn.classList.toggle("locked-nav", !unlocked);
      const badge = btn.querySelector(".nav-badge");
      if (badge && stageMap[target]) {
        const sKey = stageMap[target];
        if (steps[sKey]) badge.textContent = "✓";
        else if (unlocked) badge.textContent = "●";
        else badge.textContent = "🔒";
      }
    });
  }

  function navigate(viewName, opts) {
    const Store = window.GeoApp.Store;
    Store.ensureActiveDayValid();
    if (!Store.isViewUnlocked(viewName)) {
      const next = Store.getNextStageForDay(Store.getState().activeDay);
      Store.toast(next ? `Complete Stage ${next.index + 1} (${next.label}) first to unlock the next stage!` : "Complete earlier stages first!");
      return;
    }
    if (window.GeoApp.clearPracticeTimer && viewName !== "practice") window.GeoApp.clearPracticeTimer();
    if (window.GeoApp.clearRecallTimer && viewName !== "terms") window.GeoApp.clearRecallTimer();
    if (currentView !== viewName && isClosedBookView(viewName)) {
      sessionSwitches = 0;
      blurStartedAt = 0;
    }
    currentView = viewName;
    const stage = document.getElementById("main-stage");
    if (!stage) return;

    const Views = window.GeoApp.Views || {};
    const map = {
      dashboard: Views.renderDashboard,
      terms: Views.renderTerms,
      labs: Views.renderLabs,
      practice: Views.renderPractice,
      writing: Views.renderWriting,
      analytics: Views.renderAnalytics
    };
    const fn = map[viewName];
    try {
      if (typeof fn !== "function") throw new Error(`Module for "${viewName}" did not load. Please reload the app.`);
      fn(stage, opts);
    } catch (err) {
      stage.innerHTML = `
        <div class="card trap-callout" style="padding:22px;">
          <h3 style="margin:0 0 8px;">⚠️ Page Refresh Needed</h3>
          <p class="text-sm" style="margin:0 0 12px;">${String(err && err.message ? err.message : err)}</p>
          <button class="btn btn-primary btn-sm" id="btn-reload-app">Reload App Now</button>
        </div>`;
      const rb = document.getElementById("btn-reload-app");
      if (rb) rb.addEventListener("click", () => window.location.reload());
    }

    const exitBtn = document.getElementById("btn-exit-parent-mode");
    if (exitBtn) exitBtn.addEventListener("click", () => { Store.setParentFreeMode(false); Store.toast("Guided Mode restored!"); navigate("dashboard"); });
    updateGlobalChrome();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function init() {
    window.GeoApp.Store.ensureActiveDayValid();
    document.querySelectorAll("[data-nav]").forEach(btn => btn.addEventListener("click", () => navigate(btn.getAttribute("data-nav"))));
    document.addEventListener("visibilitychange", () => { if (document.hidden) onLeaveApp(); else onReturnApp(); });
    window.addEventListener("blur", onLeaveApp);
    window.addEventListener("focus", onReturnApp);
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
    navigate("dashboard");
  }

  window.GeoApp.navigate = navigate;
  window.GeoApp.updateGlobalChrome = updateGlobalChrome;
  window.GeoApp.renderGuidedRibbon = renderGuidedRibbon;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
