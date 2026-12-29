(function () {
  window.GeoApp = window.GeoApp || {};

  let currentView = "dashboard";

  function updateGlobalChrome() {
    const Store = window.GeoApp.Store;
    const state = Store.getState();
    const r = Store.getOverallReadiness();

    const pctEl = document.getElementById("rail-readiness-pct");
    const fillEl = document.getElementById("rail-readiness-fill");
    const mobPct = document.getElementById("mob-readiness-pct");
    if (pctEl) pctEl.textContent = r.pct + "%";
    if (fillEl) fillEl.style.width = r.pct + "%";
    if (mobPct) mobPct.textContent = r.pct + "%";

    const errBadge = document.getElementById("nav-badge-mistakes");
    if (errBadge) {
      errBadge.textContent = r.unresolvedMistakes > 0 ? String(r.unresolvedMistakes) : "✓";
    }

    const cnLabels = document.querySelectorAll(".cn-toggle-state");
    cnLabels.forEach(el => { el.textContent = state.showCN ? "ON" : "OFF"; });

    document.querySelectorAll("[data-nav]").forEach(btn => {
      const target = btn.getAttribute("data-nav");
      btn.classList.toggle("active", target === currentView);
    });
  }

  function navigate(viewName, opts) {
    if (window.GeoApp.clearPracticeTimer && viewName !== "practice") {
      window.GeoApp.clearPracticeTimer();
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

    updateGlobalChrome();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toggleCN() {
    const Store = window.GeoApp.Store;
    const state = Store.getState();
    state.showCN = !state.showCN;
    Store.saveState();
    Store.toast(state.showCN ? "Bilingual Chinese hints ON" : "English-only exam mode ON");
    navigate(currentView);
  }

  function init() {
    document.querySelectorAll("[data-nav]").forEach(btn => {
      btn.addEventListener("click", () => navigate(btn.getAttribute("data-nav")));
    });
    document.querySelectorAll(".js-toggle-cn").forEach(btn => {
      btn.addEventListener("click", toggleCN);
    });

    // Register Service Worker for offline iPad PWA support
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }

    navigate("dashboard");
  }

  window.GeoApp.navigate = navigate;
  window.GeoApp.updateGlobalChrome = updateGlobalChrome;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
