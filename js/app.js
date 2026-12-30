(function () {
  window.GeoApp = window.GeoApp || {};
  let currentView = "dashboard";

  function renderGuidedRibbon(stageIdx, stageTitle) {
    const Store = window.GeoApp.Store;
    const state = Store.getState();
    const steps = Store.getDaySteps(state.activeDay);
    const keys = Store.STAGE_KEYS;
    const shortLabels = ["1 Terms", "2 Lab", "3 Drills", "4 Write"];
    return `
      ${state.parentFreeMode ? `
        <div class="parent-banner">
          <span><strong>🔓 Parent Free-Explore Mode Active</strong> — All days &amp; stages temporarily unlocked for preview.</span>
          <button class="btn btn-sm btn-outline" id="btn-exit-parent-mode">Return to Guided Lock</button>
        </div>` : ""}
      <div class="guided-ribbon">
        <div>
          <span class="mono" style="font-size:0.78rem; color:#FFE4A8; font-weight:700;">DAY ${state.activeDay} · STAGE ${stageIdx + 1} OF 4</span>
          <strong style="margin-left:8px; font-size:0.95rem;">${stageTitle}</strong>
        </div>
        ${stageIdx >= 2 ? (() => {
          const cb = Store.getClosedBookSummary(state.activeDay);
          return cb.daySwitches === 0
            ? `<span class="focus-pill" id="live-focus-pill">🛡️ Closed-Book Focus</span>`
            : `<span class="focus-pill warn" id="live-focus-pill">⚠️ App Switched ×${cb.daySwitches}</span>`;
        })() : ""}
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
      const next = Store.getNextStageForDay(stateDay());
      const msg = next
        ? `Complete Stage ${next.index + 1} (${next.label}) first to unlock the next stage!`
        : "Complete earlier stages first!";
      Store.toast(msg);
      return;
    }
    if (window.GeoApp.clearPracticeTimer && viewName !== "practice") {
      window.GeoApp.clearPracticeTimer();
    }
    if (window.GeoApp.clearRecallTimer && viewName !== "terms") {
      window.GeoApp.clearRecallTimer();
    }
    currentView = viewName;
    const stage = document.getElementById("main-stage");
    if (!stage) return;

    const Views = window.GeoApp.Views || {};
    if (viewName === "dashboard" && Views.renderDashboard) Views.renderDashboard(stage, opts);
    else if (viewName === "terms" && Views.renderTerms) Views.renderTerms(stage, opts);
    else if (viewName === "labs" && Views.renderLabs) Views.renderLabs(stage, opts);
    else if (viewName === "practice" && Views.renderPractice) Views.renderPractice(stage, opts);
    else if (viewName === "writing" && Views.renderWriting) Views.renderWriting(stage, opts);
    else if (viewName === "analytics" && Views.renderAnalytics) Views.renderAnalytics(stage, opts);

    const exitBtn = document.getElementById("btn-exit-parent-mode");
    if (exitBtn) {
      exitBtn.addEventListener("click", () => {
        Store.setParentFreeMode(false);
        Store.toast("Guided Mode restored!");
        navigate("dashboard");
      });
    }

    updateGlobalChrome();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function stateDay() {
    return window.GeoApp.Store.getState().activeDay;
  }


  // v2.2 Closed-Book Focus Monitor (active on Stage 3 Drills & Stage 4 Writing)
  let awayStartTs = null;
  function markAway() {
    const Store = window.GeoApp.Store;
    if (!Store) return;
    const st = Store.getState();
    if (st.parentFreeMode) return;
    if (currentView !== "practice" && currentView !== "writing") return;
    if (awayStartTs === null) awayStartTs = Date.now();
  }
  function markReturned() {
    if (awayStartTs === null) return;
    const Store = window.GeoApp.Store;
    const elapsedSec = Math.max(1, Math.round((Date.now() - awayStartTs) / 1000));
    awayStartTs = null;
    if (!Store) return;
    const st = Store.getState();
    if (st.parentFreeMode) return;
    if (currentView !== "practice" && currentView !== "writing") return;
    // Ignore tiny accidental <1s OS flickers (e.g. control centre edge swipe <1s)
    if (elapsedSec >= 1) {
      Store.recordAppSwitch(st.activeDay, currentView, elapsedSec, window.GeoApp.currentActiveMcqId || null);
      const pill = document.getElementById("live-focus-pill");
      if (pill) {
        const cb = Store.getClosedBookSummary(st.activeDay);
        pill.className = "focus-pill warn";
        pill.textContent = "⚠️ App Switched ×" + cb.daySwitches;
      }
      Store.toast("Welcome back! Tip: Stay inside the app during Drills & Writing to keep your 🛡️ Closed-Book Focus badge.");
    }
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) markAway();
    else markReturned();
  });
  window.addEventListener("blur", markAway);
  window.addEventListener("focus", markReturned);

  function init() {
    window.GeoApp.Store.ensureActiveDayValid();
    document.querySelectorAll("[data-nav]").forEach(btn => {
      btn.addEventListener("click", () => navigate(btn.getAttribute("data-nav")));
    });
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
