(function () {
  window.GeoApp = window.GeoApp || {};

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderDashboard(container) {
    const Store = window.GeoApp.Store;
    const state = Store.getState();
    const syllabus = window.GeoApp.SYLLABUS || [];
    const readiness = Store.getOverallReadiness();
    const activeDayObj = syllabus.find(d => d.day === state.activeDay) || syllabus[0];
    const steps = Store.getDaySteps(activeDayObj.day);
    const doneSteps = ["warmup", "lab", "drill", "writing"].filter(k => steps[k]).length;

    const dayTerms = (window.GeoApp.TERMS || []).filter(t => t.day === activeDayObj.day);
    const dayMcqs = (window.GeoApp.MCQS || []).filter(q => q.day === activeDayObj.day);
    const weakTermCount = (window.GeoApp.TERMS || []).filter(t => {
      const p = state.termProgress[t.id];
      return p && p.status === "weak";
    }).length;

    container.innerHTML = `
      <div class="card card-hero">
        <div class="hero-grid">
          <div>
            <div class="pill pill-gold" style="margin-bottom:10px;">KS3 Year 8 · 9-Day Mastery Expedition</div>
            <h1 style="font-size:1.95rem; margin-bottom:8px; line-height:1.18;">Master Key Terms, Graphs &amp; Exam Chains</h1>
            <p style="margin:0 0 18px; font-size:0.96rem;">
              Active recall for all <strong>66 key terms</strong>, <strong>6 interactive visual labs</strong>, and <strong>4–6 mark causal writing drills</strong> across Meteorology &amp; Development.
            </p>
            <div class="flex-wrap">
              <button class="btn btn-gold" id="hero-start-day">Start Day ${activeDayObj.day} Mission →</button>
              <button class="btn btn-outline" style="background:rgba(255,255,255,0.12); color:#FFF; border-color:rgba(255,255,255,0.28);" id="hero-retake-btn">Unit 1 Retake Check</button>
            </div>
          </div>
          <div style="background:rgba(14,34,56,0.45); border:1px solid rgba(255,255,255,0.14); border-radius:16px; padding:18px 20px;">
            <div class="flex-between mb-1">
              <span style="font-size:0.8rem; text-transform:uppercase; letter-spacing:0.08em; color:#A8C3DA;">Exam Readiness</span>
              <span class="mono" style="font-size:1.45rem; font-weight:800; color:#FFE4A8;">${readiness.pct}%</span>
            </div>
            <div class="bar-track" style="background:rgba(255,255,255,0.14); height:10px; margin-bottom:14px;">
              <div class="bar-fill" style="width:${readiness.pct}%; background:linear-gradient(90deg,#E5B24C,#4FD1A5);"></div>
            </div>
            <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px; text-align:center;">
              <div style="background:rgba(255,255,255,0.08); padding:9px 6px; border-radius:10px;">
                <div class="mono" style="font-size:1.05rem; font-weight:700; color:#FFF;">${readiness.termMastered}/${readiness.termTotal}</div>
                <div style="font-size:0.72rem; color:#B9D1E4;">Terms</div>
              </div>
              <div style="background:rgba(255,255,255,0.08); padding:9px 6px; border-radius:10px;">
                <div class="mono" style="font-size:1.05rem; font-weight:700; color:#FFF;">${readiness.mcqCorrect}/${readiness.mcqTotal}</div>
                <div style="font-size:0.72rem; color:#B9D1E4;">MCQs</div>
              </div>
              <div style="background:rgba(255,255,255,0.08); padding:9px 6px; border-radius:10px;">
                <div class="mono" style="font-size:1.05rem; font-weight:700; color:#FFF;">${readiness.writingDone}/${readiness.writingTotal}</div>
                <div style="font-size:0.72rem; color:#B9D1E4;">Essays</div>
              </div>
            </div>
            ${weakTermCount > 0 ? `<div style="margin-top:10px; font-size:0.78rem; color:#FBD38D;">⚡ ${weakTermCount} weak term(s) queued for spaced review</div>` : ""}
          </div>
        </div>
      </div>

      <!-- Active Day Mission Card -->
      <div class="card">
        <div class="flex-between">
          <div>
            <div class="section-kicker">Selected Mission · Day ${activeDayObj.day} of 9 · ${escapeHtml(activeDayObj.unit)}</div>
            <h2 class="section-title" style="font-size:1.42rem;">${escapeHtml(activeDayObj.title)}</h2>
            ${state.showCN ? `<div class="cn-hint mt-1">${escapeHtml(activeDayObj.cnTitle)}</div>` : ""}
          </div>
          <div class="flex-wrap">
            <span class="pill pill-navy">${escapeHtml(activeDayObj.lessons)}</span>
            <span class="pill ${doneSteps === 4 ? 'pill-teal' : 'pill-sienna'} mono">${doneSteps}/4 Blocks Done</span>
          </div>
        </div>
        <p class="mt-2 mb-1" style="color:var(--ink-secondary);">${escapeHtml(activeDayObj.focus)}</p>

        <div class="mission-steps">
          <div class="step-tile ${steps.warmup ? 'done' : ''}" data-launch="terms">
            <div class="flex-between">
              <span class="pill pill-navy">1 · 10 min</span>
              <input type="checkbox" class="step-check" data-step="warmup" ${steps.warmup ? 'checked' : ''} aria-label="Mark Warm-up Done" style="width:20px;height:20px;cursor:pointer;">
            </div>
            <strong style="color:var(--bg-navy);">Key Terms Vault</strong>
            <div class="text-sm text-muted">${activeDayObj.day === 9 ? "Review all weak terms & trap duels" : `${dayTerms.length} core terms + spaced recall`}</div>
            <span style="font-size:0.8rem; font-weight:700; color:var(--accent-sienna); margin-top:auto;">Open Deck →</span>
          </div>

          <div class="step-tile ${steps.lab ? 'done' : ''}" data-launch="labs">
            <div class="flex-between">
              <span class="pill pill-navy">2 · 15 min</span>
              <input type="checkbox" class="step-check" data-step="lab" ${steps.lab ? 'checked' : ''} aria-label="Mark Lab Done" style="width:20px;height:20px;cursor:pointer;">
            </div>
            <strong style="color:var(--bg-navy);">Visual Geo-Lab</strong>
            <div class="text-sm text-muted">Explore diagrams, maps, climate graphs or DTM tables</div>
            <span style="font-size:0.8rem; font-weight:700; color:var(--accent-sienna); margin-top:auto;">Open Lab →</span>
          </div>

          <div class="step-tile ${steps.drill ? 'done' : ''}" data-launch="practice">
            <div class="flex-between">
              <span class="pill pill-navy">3 · 15 min</span>
              <input type="checkbox" class="step-check" data-step="drill" ${steps.drill ? 'checked' : ''} aria-label="Mark Drill Done" style="width:20px;height:20px;cursor:pointer;">
            </div>
            <strong style="color:var(--bg-navy);">Precision Practice</strong>
            <div class="text-sm text-muted">${activeDayObj.day === 9 ? "20-Q Full Timed Mock Exam" : `${dayMcqs.length} MCQs + Trap Duels & Cloze`}</div>
            <span style="font-size:0.8rem; font-weight:700; color:var(--accent-sienna); margin-top:auto;">Start Drill →</span>
          </div>

          <div class="step-tile ${steps.writing ? 'done' : ''}" data-launch="writing">
            <div class="flex-between">
              <span class="pill pill-navy">4 · 15 min</span>
              <input type="checkbox" class="step-check" data-step="writing" ${steps.writing ? 'checked' : ''} aria-label="Mark Writing Done" style="width:20px;height:20px;cursor:pointer;">
            </div>
            <strong style="color:var(--bg-navy);">4–6 Mark Writing</strong>
            <div class="text-sm text-muted">Build Point → Explain → Example with live rubric</div>
            <span style="font-size:0.8rem; font-weight:700; color:var(--accent-sienna); margin-top:auto;">Open Studio →</span>
          </div>
        </div>
      </div>

      ${activeDayObj.day === 9 ? `
      <div class="card" style="border-left:5px solid var(--accent-teal); background:#F5FBF8;">
        <div class="section-kicker" style="color:var(--accent-teal);">Spring Term Bridge · Next Topic Preview</div>
        <h3 style="margin-bottom:6px;">How Meteorology Connects Directly to Biomes</h3>
        <p class="text-sm" style="margin:0; color:var(--ink-secondary);">
          In Spring Term, Year 8 moves straight into <strong>Global Biomes</strong> (Tropical Rainforests, Hot Deserts, Coral Reefs &amp; Species Extinction). Because you have now mastered <strong>Differential Heating, the Hadley Cell (0° rising low pressure vs 30° sinking high pressure), and Climate Graphs</strong>, you already understand <em>why</em> rainforests sit on the Equator and hot deserts sit at 30° N/S!
        </p>
      </div>` : ""}

      <!-- 9-Day Expedition Map -->
      <div class="section-header mt-3">
        <div>
          <div class="section-kicker">Complete Roadmap</div>
          <h2 class="section-title" style="font-size:1.38rem;">9-Day Revision Plan</h2>
        </div>
        <span class="text-muted">Tap any day to preview &amp; launch its targeted deck, lab &amp; writing task</span>
      </div>

      <div class="day-grid">
        ${syllabus.map(d => {
          const st = Store.getDaySteps(d.day);
          const count = ["warmup", "lab", "drill", "writing"].filter(k => st[k]).length;
          const isDone = count === 4;
          const isAct = d.day === state.activeDay;
          return `
            <div class="day-card ${isAct ? 'active-day' : ''} ${isDone ? 'completed-day' : ''}" data-select-day="${d.day}">
              <div class="day-num">
                <span>DAY ${d.day} · ${d.estimatedMin}m</span>
                <span class="pill ${isDone ? 'pill-teal' : (count > 0 ? 'pill-gold' : 'pill-navy')}" style="padding:2px 8px; font-size:0.7rem;">
                  ${isDone ? "✓ Complete" : `${count}/4`}
                </span>
              </div>
              <div class="day-title">${escapeHtml(d.title)}</div>
              ${state.showCN ? `<div style="font-size:0.8rem; color:#8F610C;">${escapeHtml(d.cnTitle)}</div>` : ""}
              <div class="day-meta">${escapeHtml(d.lessons)}</div>
            </div>
          `;
        }).join("")}
      </div>
    `;

    // Bindings
    container.querySelectorAll("[data-select-day]").forEach(card => {
      card.addEventListener("click", () => {
        state.activeDay = Number(card.getAttribute("data-select-day"));
        Store.saveState();
        renderDashboard(container);
      });
    });

    container.querySelectorAll(".step-check").forEach(chk => {
      chk.addEventListener("click", e => {
        e.stopPropagation();
        const step = chk.getAttribute("data-step");
        Store.setDayStep(activeDayObj.day, step, chk.checked);
        renderDashboard(container);
        Store.toast(chk.checked ? "Mission block checked off!" : "Block unchecked");
      });
    });

    container.querySelectorAll(".step-tile").forEach(tile => {
      tile.addEventListener("click", () => {
        const target = tile.getAttribute("data-launch");
        if (target === "terms") {
          window.GeoApp.navigate("terms", { filterDay: activeDayObj.day === 9 ? "weak" : activeDayObj.day });
        } else if (target === "labs") {
          window.GeoApp.navigate("labs", { labId: activeDayObj.labId });
        } else if (target === "practice") {
          if (activeDayObj.day === 9) window.GeoApp.navigate("practice", { mode: "mock" });
          else if (activeDayObj.day === 4) window.GeoApp.navigate("practice", { mode: "retake" });
          else window.GeoApp.navigate("practice", { mode: "mcq", filterDay: activeDayObj.day });
        } else if (target === "writing") {
          window.GeoApp.navigate("writing", { promptId: activeDayObj.writingIds[0] });
        }
      });
    });

    const startBtn = document.getElementById("hero-start-day");
    if (startBtn) {
      startBtn.addEventListener("click", () => {
        window.GeoApp.navigate("terms", { filterDay: activeDayObj.day === 9 ? "weak" : activeDayObj.day });
      });
    }
    const retakeBtn = document.getElementById("hero-retake-btn");
    if (retakeBtn) {
      retakeBtn.addEventListener("click", () => {
        window.GeoApp.navigate("practice", { mode: "retake" });
      });
    }
  }

  window.GeoApp.Views = window.GeoApp.Views || {};
  window.GeoApp.Views.renderDashboard = renderDashboard;
})();
