(function () {
  window.GeoApp = window.GeoApp || {};

  let activePromptId = "w_uk_climate_4m";
  let showScaffold = false;
  let showModel = false;
  let checkedState = false;

  function escapeHtml(s) {
    return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }

  function formatBold(s) {
    return escapeHtml(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  }

  function evaluateDraft(promptObj, text) {
    const lower = (text || "").toLowerCase();
    const results = promptObj.rubric.map(crit => {
      const hit = crit.patterns.some(pat => lower.includes(pat));
      return { label: crit.label, hit };
    });
    const hits = results.filter(r => r.hit).length;
    const estMarks = Math.round((hits / promptObj.rubric.length) * promptObj.marks);
    return { results, hits, total: promptObj.rubric.length, estMarks };
  }

  function renderWriting(container, opts) {
    const Store = window.GeoApp.Store;
    const state = Store.getState();
    const prompts = window.GeoApp.WRITING || [];

    if (opts && opts.promptId) {
      activePromptId = opts.promptId;
      showScaffold = false;
      showModel = false;
      checkedState = false;
    }

    const p = prompts.find(x => x.id === activePromptId) || prompts[0];
    const saved = state.writingDrafts[p.id] || { text: "", score: 0, max: p.rubric.length };
    const evalRes = evaluateDraft(p, saved.text);
    const wordCount = (saved.text || "").trim() ? saved.text.trim().split(/\s+/).length : 0;

    container.innerHTML = `
      <div class="section-header">
        <div>
          <div class="section-kicker">Point → Explain → Example (Causal Chain Trainer)</div>
          <h2 class="section-title">4–6 Mark Exam Writing Studio</h2>
        </div>
        <button class="btn btn-sm btn-outline" id="btn-mark-writing">✓ Mark Day ${state.activeDay} Writing Complete</button>
      </div>

      <!-- Prompt Selector Pills -->
      <div class="card" style="padding:16px 18px;">
        <div class="text-sm text-muted mb-1">Select an exam question (green tick = ≥3/4 marking criteria hit):</div>
        <div class="flex-wrap">
          ${prompts.map(item => {
            const d = state.writingDrafts[item.id];
            const done = d && d.score >= 3;
            const isAct = item.id === p.id;
            return `
              <button class="btn btn-sm ${isAct ? 'btn-primary' : 'btn-outline'}" data-wid="${item.id}">
                ${done ? '✓ ' : ''}Day ${item.day} · ${item.marks}m · ${escapeHtml(item.badge.replace("Exact ", ""))}
              </button>`;
          }).join("")}
        </div>
      </div>

      <!-- Active Writing Workbench -->
      <div class="card">
        <div class="flex-between mb-1">
          <div class="flex-wrap">
            <span class="pill pill-sienna">${escapeHtml(p.badge)}</span>
            <span class="pill pill-navy">Unit ${p.unit} · Day ${p.day}</span>
            <span class="pill pill-gold mono">${p.marks} Marks</span>
          </div>
          <span class="mono text-muted">${wordCount} words</span>
        </div>

        <h3 style="font-size:1.28rem; margin:10px 0 6px;">${escapeHtml(p.prompt)}</h3>
        <p class="text-sm text-muted mb-2"><strong>Examiner Guidance:</strong> ${escapeHtml(p.guidance)}</p>

        <div class="flex-wrap mb-2">
          <button class="btn btn-sm btn-outline" id="btn-toggle-scaffold">${showScaffold ? 'Hide' : 'Show'} Step-by-Step Scaffold Hints</button>
          <span class="text-sm text-muted">Tip: Try writing cold first for maximum active recall!</span>
        </div>

        ${showScaffold ? `
          <div style="background:var(--accent-gold-soft); border-left:4px solid var(--accent-gold); padding:12px 16px; border-radius:0 10px 10px 0; margin-bottom:14px; font-size:0.88rem;">
            <strong>Suggested Structure:</strong>
            <ul style="margin:6px 0 0; padding-left:18px;">
              ${p.scaffolds.map(s => `<li>${escapeHtml(s)}</li>`).join("")}
            </ul>
          </div>
        ` : ""}

        <textarea id="writing-textarea" class="pee-textarea" placeholder="Write your full English exam answer here using exact Geography key terms and causal connectives (because, therefore, as a result, whereas)...">${escapeHtml(saved.text)}</textarea>

        <div class="flex-between mt-2">
          <div class="flex-wrap">
            <button class="btn btn-primary" id="btn-check-writing">Run Auto-Rubric Check</button>
            <button class="btn btn-outline" id="btn-toggle-model">${showModel ? 'Hide' : 'Compare with'} Full-Mark Model Answer</button>
          </div>
          ${checkedState ? `
            <span class="pill ${evalRes.hits >= 3 ? 'pill-teal' : 'pill-sienna'} mono" style="font-size:0.9rem; padding:6px 14px;">
              Criteria Hit: ${evalRes.hits}/${evalRes.total} · Est. ${evalRes.estMarks}/${p.marks} marks
            </span>
          ` : ""}
        </div>

        <!-- Live Rubric Checklist -->
        <div class="mt-2" style="background:var(--bg-elevated); border:1px solid var(--border-light); border-radius:12px; padding:14px 16px;">
          <div class="text-sm" style="font-weight:700; color:var(--bg-navy); margin-bottom:8px;">Examiner Marking Criteria Checklist:</div>
          <div class="flex-wrap">
            ${evalRes.results.map(r => `
              <span class="rubric-chip ${checkedState || saved.text.length > 15 ? (r.hit ? 'hit' : 'miss') : ''}">
                ${r.hit ? '✓' : '○'} ${escapeHtml(r.label)}
              </span>
            `).join("")}
          </div>
        </div>

        ${showModel ? `
          <div class="mt-2" style="background:var(--accent-teal-soft); border:1.5px solid var(--accent-teal); border-radius:12px; padding:16px 18px;">
            <div class="section-kicker" style="color:var(--accent-teal); margin-bottom:4px;">Full-Mark Model Answer (Key Terms &amp; Connectives Highlighted)</div>
            <p style="margin:0; font-size:0.95rem; line-height:1.68; color:#0F3D2E;">${formatBold(p.modelAnswer)}</p>
          </div>
        ` : ""}
      </div>
    `;

    // Bindings
    container.querySelectorAll("[data-wid]").forEach(b => {
      b.addEventListener("click", () => {
        activePromptId = b.getAttribute("data-wid");
        showScaffold = false;
        showModel = false;
        checkedState = false;
        renderWriting(container);
      });
    });

    const ta = document.getElementById("writing-textarea");
    if (ta) {
      ta.addEventListener("input", () => {
        const txt = ta.value;
        const ev = evaluateDraft(p, txt);
        state.writingDrafts[p.id] = { text: txt, score: ev.hits, max: ev.total };
        Store.saveState();
      });
    }

    const scBtn = document.getElementById("btn-toggle-scaffold");
    if (scBtn) scBtn.addEventListener("click", () => { showScaffold = !showScaffold; renderWriting(container); });

    const modBtn = document.getElementById("btn-toggle-model");
    if (modBtn) modBtn.addEventListener("click", () => { showModel = !showModel; renderWriting(container); });

    const chkBtn = document.getElementById("btn-check-writing");
    if (chkBtn) chkBtn.addEventListener("click", () => {
      const txt = ta ? ta.value : "";
      const ev = evaluateDraft(p, txt);
      state.writingDrafts[p.id] = { text: txt, score: ev.hits, max: ev.total };
      checkedState = true;
      if (ev.hits < 3) {
        Store.logMistake("write:" + p.id, "4–6m Writing", p.prompt.slice(0, 68), p.topic, "Incomplete Causal Chain");
      } else {
        Store.resolveMistake("write:" + p.id);
      }
      Store.saveState();
      Store.toast(`Rubric check complete: ${ev.hits}/${ev.total} criteria hit!`);
      renderWriting(container);
    });

    const markW = document.getElementById("btn-mark-writing");
    if (markW) markW.addEventListener("click", () => {
      Store.setDayStep(state.activeDay, "writing", true);
      Store.toast("Day " + state.activeDay + " Writing block marked complete!");
    });
  }

  window.GeoApp.Views = window.GeoApp.Views || {};
  window.GeoApp.Views.renderWriting = renderWriting;
})();
