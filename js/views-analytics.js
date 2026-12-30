(function () {
  window.GeoApp = window.GeoApp || {};

  function escapeHtml(s) {
    return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }

  function renderAnalytics(container) {
    const Store = window.GeoApp.Store;
    const state = Store.getState();
    const r = Store.getOverallReadiness();
    const topics = Store.getTopicBreakdown();
    const openMistakes = state.mistakeLog.filter(m => !m.resolved);
    const cb = Store.getClosedBookSummary();

    const tagCounts = {};
    Store.ERROR_TAGS.forEach(t => tagCounts[t] = 0);
    openMistakes.forEach(m => { tagCounts[m.errorTag] = (tagCounts[m.errorTag] || 0) + 1; });

    const reportPreview = Store.generateParentReportText();

    container.innerHTML = `
      <div class="section-header">
        <div>
          <div class="section-kicker">Metacognition, Error Diagnostics &amp; Parent Sync</div>
          <h2 class="section-title">Diagnostic Hub &amp; Progress Backup</h2>
        </div>
        <div class="flex-wrap">
          <button class="btn btn-primary btn-sm" id="btn-copy-report">📋 Copy Parent Summary</button>
          <button class="btn btn-outline btn-sm" id="btn-export-json">⬇ Export JSON Backup</button>
          <label class="btn btn-outline btn-sm" style="cursor:pointer;">
            ⬆ Import JSON
            <input type="file" id="input-import-json" accept="application/json" style="display:none;">
          </label>
        </div>
      </div>

      <!-- KPI Strip -->
      <div class="grid-4 mb-2">
        <div class="card" style="margin:0; text-align:center;">
          <div class="text-muted text-sm">Overall Readiness</div>
          <div class="mono" style="font-size:2rem; font-weight:800; color:var(--bg-navy);">${r.pct}%</div>
          <div class="bar-track mt-1"><div class="bar-fill teal" style="width:${r.pct}%;"></div></div>
        </div>
        <div class="card" style="margin:0; text-align:center;">
          <div class="text-muted text-sm">Key Terms Mastered</div>
          <div class="mono" style="font-size:2rem; font-weight:800; color:var(--accent-teal);">${r.termMastered}<span style="font-size:1rem; color:var(--ink-muted);">/${r.termTotal}</span></div>
          <div class="text-sm text-muted">66 Syllabus Terms</div>
        </div>
        <div class="card" style="margin:0; text-align:center;">
          <div class="text-muted text-sm">Precision MCQs</div>
          <div class="mono" style="font-size:2rem; font-weight:800; color:var(--accent-sky);">${r.mcqCorrect}<span style="font-size:1rem; color:var(--ink-muted);">/${r.mcqTotal}</span></div>
          <div class="text-sm text-muted">Active Recall Bank</div>
        </div>
        <div class="card" style="margin:0; text-align:center;">
          <div class="text-muted text-sm">Open Mistake Queue</div>
          <div class="mono" style="font-size:2rem; font-weight:800; color:${openMistakes.length ? 'var(--accent-sienna)' : 'var(--accent-teal)'};">${openMistakes.length}</div>
          <div class="text-sm text-muted">Streak: ${state.streakDays} day(s)</div>
        </div>
      </div>

      <div class="grid-2">
        <!-- Topic Mastery Bars -->
        <div class="card">
          <div class="section-kicker">Syllabus Coverage</div>
          <h3 style="margin-bottom:14px;">Topic-by-Topic Mastery</h3>
          ${topics.map(tp => `
            <div style="margin-bottom:13px;">
              <div class="flex-between text-sm" style="margin-bottom:4px;">
                <span><span class="pill pill-navy" style="padding:1px 7px; font-size:0.68rem;">${tp.unit}</span> <strong>${escapeHtml(tp.label)}</strong></span>
                <span class="mono" style="font-weight:700; color:var(--bg-navy);">${tp.pct}%</span>
              </div>
              <div class="bar-track">
                <div class="bar-fill ${tp.pct >= 75 ? 'teal' : tp.pct >= 40 ? 'gold' : 'sienna'}" style="width:${tp.pct}%;"></div>
              </div>
              <div class="text-muted" style="font-size:0.75rem; margin-top:2px;">Terms: ${tp.tDone}/${tp.tTotal} · MCQs: ${tp.qDone}/${tp.qTotal}</div>
            </div>
          `).join("")}
        </div>

        <!-- Error Categorisation Breakdown -->
        <div class="card">
          <div class="section-kicker">Cognitive Error Diagnosis</div>
          <h3 style="margin-bottom:14px;">Why Mistakes Happen</h3>
          ${Store.ERROR_TAGS.map(tag => {
            const c = tagCounts[tag] || 0;
            const w = openMistakes.length ? Math.round((c / openMistakes.length) * 100) : 0;
            return `
              <div style="margin-bottom:12px;">
                <div class="flex-between text-sm" style="margin-bottom:4px;">
                  <strong>${escapeHtml(tag)}</strong>
                  <span class="mono">${c} item(s)</span>
                </div>
                <div class="bar-track">
                  <div class="bar-fill sienna" style="width:${w}%;"></div>
                </div>
              </div>
            `;
          }).join("")}
          <div class="mt-2" style="background:var(--bg-subtle); padding:12px 14px; border-radius:10px; font-size:0.84rem; color:var(--ink-secondary);">
            <strong>Study Coach Advice:</strong> Clear every item in the Mistake Queue below before Day 9 Mock Exam. Most Geography exam marks are won by fixing <em>Missing Key Term</em> and <em>Incomplete Causal Chain</em>!
          </div>
        </div>
      </div>

      <!-- Active Mistake Queue -->
      <div class="card">
        <div class="flex-between mb-2">
          <div>
            <div class="section-kicker">Targeted Redo Queue</div>
            <h3 style="margin:0;">Active Mistakes to Clear (${openMistakes.length})</h3>
          </div>
          ${openMistakes.length ? `<button class="btn btn-sm btn-accent" id="btn-practice-weak">Drill Weak Terms Now →</button>` : ""}
        </div>

        ${openMistakes.length === 0 ? `
          <div style="text-align:center; padding:24px; color:var(--accent-teal); font-weight:600;">
            ${r.mcqAttempted === 0 ? '📌 No MCQ drills attempted yet — complete Stage 3 Precision Drills to reveal real gaps!' : (r.pct < 75 ? '✓ Clean slate so far — keep working through your daily stages!' : '✓ Clean slate! Ready for the timed mock exam.')}
          </div>
        ` : `
          <div class="data-table-wrap">
            <table class="data-table">
              <thead><tr><th>Source</th><th>Item</th><th>Error Category</th><th>Action</th></tr></thead>
              <tbody>
                ${openMistakes.slice(0, 25).map(m => `
                  <tr>
                    <td><span class="pill pill-navy" style="font-size:0.7rem;">${escapeHtml(m.source)}</span></td>
                    <td>${escapeHtml(m.title)}</td>
                    <td><span class="pill pill-sienna" style="font-size:0.72rem;">${escapeHtml(m.errorTag)}</span></td>
                    <td><button class="btn btn-sm btn-outline" data-resolve="${escapeHtml(m.id)}">Mark Cleared ✓</button></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>

      <!-- Parent Summary Box + Reset -->

      <!-- Parent / Tutor Guided-Lock Control -->
      <!-- Closed-Book Focus & Study Habits Telemetry -->
      <div class="card" style="border-left:4px solid ${cb.appSwitches === 0 && cb.pasteAttempts === 0 ? 'var(--accent-teal)' : 'var(--accent-sienna)'};">
        <div class="flex-between mb-1">
          <div>
            <div class="section-kicker">Closed-Book Integrity &amp; Study Habits</div>
            <h3 style="margin:0;">${cb.appSwitches === 0 && cb.pasteAttempts === 0 ? '🛡️ Verified Closed-Book Focus' : '⚠️ App-Switch / Paste Telemetry Logged'}</h3>
          </div>
          <span class="text-sm text-muted">Monitored during Stage 3 Drills &amp; Stage 4 Writing</span>
        </div>
        <div class="grid-4 mt-2">
          <div style="background:var(--bg-subtle); border-radius:10px; padding:10px 12px; text-align:center;">
            <div class="mono" style="font-size:1.35rem; font-weight:800; color:${cb.appSwitches ? 'var(--accent-sienna)' : 'var(--accent-teal)'};">${cb.appSwitches}</div>
            <div class="text-sm text-muted">App Switches (${cb.awaySeconds}s)</div>
          </div>
          <div style="background:var(--bg-subtle); border-radius:10px; padding:10px 12px; text-align:center;">
            <div class="mono" style="font-size:1.35rem; font-weight:800; color:${cb.pasteAttempts ? 'var(--accent-sienna)' : 'var(--accent-teal)'};">${cb.pasteAttempts}</div>
            <div class="text-sm text-muted">Paste Blocked</div>
          </div>
          <div style="background:var(--bg-subtle); border-radius:10px; padding:10px 12px; text-align:center;">
            <div class="mono" style="font-size:1.35rem; font-weight:800; color:${cb.fastCards > 3 ? 'var(--accent-sienna)' : 'var(--accent-teal)'};">${cb.fastCards}</div>
            <div class="text-sm text-muted">Fast Cards (&lt;6s)</div>
          </div>
          <div style="background:var(--bg-subtle); border-radius:10px; padding:10px 12px; text-align:center;">
            <div class="mono" style="font-size:1.35rem; font-weight:800;">${cb.avgMcqSec ? cb.avgMcqSec + 's' : '—'}</div>
            <div class="text-sm text-muted">Avg MCQ Time</div>
          </div>
        </div>
      </div>

      <div class="card" style="border-left:4px solid var(--accent-gold);">
        <div class="flex-between">
          <div>
            <div class="section-kicker">Parent / Tutor Control</div>
            <h3 style="margin:0 0 4px;">Sequential Focus Lock (${state.parentFreeMode ? 'Temporarily Unlocked' : 'Active — Guided Mode'})</h3>
            <div class="text-sm text-muted">Keep ON for students so each day &amp; stage is completed step-by-step in order. Toggle temporarily to preview future days.</div>
          </div>
          <button class="btn btn-sm ${state.parentFreeMode ? 'btn-accent' : 'btn-outline'}" id="btn-toggle-parent-free">
            ${state.parentFreeMode ? '🔒 Restore Student Lock' : '🔓 Parent Free-Explore Mode'}
          </button>
        </div>
      </div>

      <div class="card">
        <div class="flex-between mb-1">
          <div>
            <div class="section-kicker">Shareable Diagnostic Snapshot</div>
            <h3 style="margin:0;">Parent / Tutor Progress Report</h3>
          </div>
          <button class="btn btn-sm btn-primary" id="btn-copy-report-2">📋 Copy Text</button>
        </div>
        <pre style="background:var(--bg-subtle); padding:14px 16px; border-radius:10px; font-family:var(--font-mono); font-size:0.78rem; overflow-x:auto; white-space:pre-wrap; margin:10px 0 16px;">${escapeHtml(reportPreview)}</pre>
        <div class="flex-between" style="border-top:1px solid var(--border-light); padding-top:14px;">
          <span class="text-sm text-muted">All progress auto-saves locally inside iPad Safari storage.</span>
          <button class="btn btn-sm btn-ghost" style="color:var(--accent-danger);" id="btn-reset-all">Reset All Progress</button>
        </div>
      </div>
    `;

    function copyReport() {
      const text = Store.generateParentReportText();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => Store.toast("Parent diagnostic summary copied to clipboard!"));
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        Store.toast("Parent diagnostic summary copied!");
      }
    }

    const c1 = document.getElementById("btn-copy-report");
    const c2 = document.getElementById("btn-copy-report-2");
    if (c1) c1.addEventListener("click", copyReport);
    if (c2) c2.addEventListener("click", copyReport);

    const expBtn = document.getElementById("btn-export-json");
    if (expBtn) expBtn.addEventListener("click", () => { Store.exportJSON(); Store.toast("Progress backup JSON downloaded!"); });

    const impInput = document.getElementById("input-import-json");
    if (impInput) {
      impInput.addEventListener("change", e => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            Store.importJSON(reader.result);
            Store.toast("Progress restored from backup JSON!");
            renderAnalytics(container);
          } catch (err) {
            Store.toast("Could not read JSON file — please check format.");
          }
        };
        reader.readAsText(file);
      });
    }

    container.querySelectorAll("[data-resolve]").forEach(b => {
      b.addEventListener("click", () => {
        Store.resolveMistake(b.getAttribute("data-resolve"));
        Store.toast("Mistake marked cleared!");
        renderAnalytics(container);
      });
    });

    const pwBtn = document.getElementById("btn-practice-weak");
    if (pwBtn) pwBtn.addEventListener("click", () => window.GeoApp.navigate("terms", { filterDay: "weak" }));

    const resetBtn = document.getElementById("btn-reset-all");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (window.confirm("Reset all revision progress, saved drafts, and mistake logs? (Tip: Export JSON first if you want a backup.)")) {
          Store.resetProgress();
          Store.toast("All progress reset.");
          renderAnalytics(container);
        }
      });
    }
    const pToggle = document.getElementById("btn-toggle-parent-free");
    if (pToggle) pToggle.addEventListener("click", () => {
      if (!state.parentFreeMode) {
        if (!window.confirm("Parent Preview: temporarily unlock all days & stages for inspection?")) return;
        Store.setParentFreeMode(true);
        Store.toast("Parent Free-Explore Mode enabled.");
      } else {
        Store.setParentFreeMode(false);
        Store.toast("Student Guided Lock restored!");
      }
      renderAnalytics(container);
    });
  }

  window.GeoApp.Views = window.GeoApp.Views || {};
  window.GeoApp.Views.renderAnalytics = renderAnalytics;
})();
