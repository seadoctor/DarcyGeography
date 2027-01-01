(function () {
  window.GeoApp = window.GeoApp || {};

  let activePromptId = null;
  let showScaffold = false, showModel = false, checkedState = false;

  function esc(s) { return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
  function bold(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"); }

  function evaluateDraft(p, text) {
    const low = (text || "").toLowerCase();
    const results = p.rubric.map(c => ({ label: c.label, hit: c.patterns.some(pat => low.includes(pat)) }));
    const hits = results.filter(r => r.hit).length;
    const estMarks = Math.round((hits / p.rubric.length) * p.marks);
    return { results, hits, total: p.rubric.length, estMarks, passed: (hits / p.rubric.length) >= 0.75 };
  }

  function renderWriting(container, opts) {
    const Store = window.GeoApp.Store;
    const state = Store.getState();
    const syllabus = window.GeoApp.SYLLABUS || [];
    const day = state.activeDay;
    const dayObj = syllabus.find(d => d.day === day) || syllabus[0];
    const allPrompts = window.GeoApp.WRITING || [];

    const allowedPrompts = state.parentFreeMode
      ? allPrompts
      : allPrompts.filter(x => (dayObj.writingIds || []).includes(x.id));

    if (opts && opts.promptId && allowedPrompts.some(x => x.id === opts.promptId)) {
      activePromptId = opts.promptId; showScaffold = false; showModel = false; checkedState = false;
    } else if (!activePromptId || !allowedPrompts.some(x => x.id === activePromptId)) {
      activePromptId = (allowedPrompts[0] && allowedPrompts[0].id) || allPrompts[0].id;
      showScaffold = false; showModel = false; checkedState = false;
    }

    const p = allPrompts.find(x => x.id === activePromptId) || allPrompts[0];
    const saved = state.writingDrafts[p.id] || { text: "", score: 0, max: p.rubric.length };
    const ev = evaluateDraft(p, saved.text);
    const words = (saved.text || "").trim() ? saved.text.trim().split(/\s+/).length : 0;
    const unlockedHelp = state.parentFreeMode || (words >= 20 && (checkedState || !!saved.checkedOnce));
    const dayDone = Store.isDayComplete(day);
    const hasNext = day < syllabus.length;
    const ribbon = window.GeoApp.renderGuidedRibbon(3, "4–6 Mark Exam Writing");

    container.innerHTML = `
      ${ribbon}
      ${dayDone ? `
        <div class="handoff-banner">
          <div>
            <h3>🎉 Day ${day} Complete! ${hasNext ? `Day ${day + 1} is Now Unlocked!` : 'Full 9-Day Expedition Complete!'}</h3>
            <p>All 4 stages verified. ${hasNext ? 'Take a quick break, share your Parent Summary, or launch the next day.' : 'Export your final summary for review!'}</p>
          </div>
          <div class="flex-wrap">
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.16); color:#FFF; border-color:rgba(255,255,255,0.35);" id="btn-w-stats">📋 Parent Summary</button>
            ${hasNext ? `<button class="btn btn-gold" id="btn-w-nextday">Unlock &amp; Start Day ${day + 1} →</button>` : ""}
          </div>
        </div>` : ""}

      <div class="section-header">
        <div>
          <div class="section-kicker">Stage 4 · Causal Chains &amp; PEE Structure</div>
          <h2 class="section-title">Day ${day} Exam Writing</h2>
        </div>
        <span class="pill ${ev.passed ? 'pill-teal' : 'pill-gold'} mono">Pass Gate: ≥75% Rubric Criteria</span>
      </div>

      ${allowedPrompts.length > 1 ? `
        <div class="card" style="padding:14px 16px;">
          <div class="text-sm text-muted mb-1">${state.parentFreeMode ? 'All Prompts (Parent Mode):' : `Day ${day} Writing Prompt(s) — complete at least 1 to finish Day ${day}:`}</div>
          <div class="flex-wrap">
            ${allowedPrompts.map(item => {
              const d = state.writingDrafts[item.id];
              const ok = d && d.max && (d.score / d.max) >= 0.75;
              return `<button class="btn btn-sm ${item.id===p.id?'btn-primary':'btn-outline'}" data-wid="${item.id}">${ok?'✓ ':''}${item.marks}m · ${esc(item.command)}</button>`;
            }).join("")}
          </div>
        </div>` : ""}

      <div class="card">
        <div class="flex-between mb-1">
          <div class="flex-wrap">
            <span class="pill pill-sienna">${esc(p.command)}</span>
            <span class="pill pill-navy">Unit ${p.unit} · Day ${day}</span>
            <span class="pill pill-gold mono">${p.marks} Marks</span>
            ${saved.usedScaffold ? '<span class="pill pill-sienna">Scaffold Used</span>' : ''}
          </div>
          <span class="mono text-muted">${words} words</span>
        </div>
        <h3 style="font-size:1.22rem; margin:10px 0 6px;">${esc(p.prompt)}</h3>
        <p class="text-sm text-muted mb-2"><strong>Examiner Guidance:</strong> ${esc(p.guidance)}</p>

        <div class="flex-wrap mb-2">
          <button class="btn btn-sm btn-outline" id="btn-scaf" ${unlockedHelp ? '' : 'disabled'}>
            ${unlockedHelp ? (showScaffold ? 'Hide Sentence Starters' : 'Show Sentence Starters') : '🔒 Write ≥20 words & Check first to unlock Starters'}
          </button>
          <span class="text-sm text-muted">Try closed-book independently first — earn an Independent Essay credit!</span>
        </div>

        ${showScaffold && unlockedHelp ? `<div style="background:var(--accent-gold-soft); border-left:4px solid var(--accent-gold); padding:12px 16px; border-radius:0 10px 10px 0; margin-bottom:14px; font-size:0.88rem;"><ul style="margin:0; padding-left:18px;">${p.scaffolds.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>` : ""}

        <textarea id="writing-textarea" class="pee-textarea" placeholder="Write your full exam answer in your own words using PEE connectives (because, therefore, this leads to) and named examples...">${esc(saved.text)}</textarea>

        <div class="flex-between mt-2">
          <div class="flex-wrap">
            <button class="btn btn-primary" id="btn-check-writing">Check Answer &amp; Verify Stage 4</button>
            <button class="btn btn-outline" id="btn-toggle-model" ${unlockedHelp ? '' : 'disabled'}>
              ${unlockedHelp ? (showModel ? 'Hide Model Answer' : 'Compare with Model Answer') : '🔒 Check ≥20-word Draft First'}
            </button>
          </div>
          ${checkedState ? `<span class="pill ${ev.passed?'pill-teal':'pill-sienna'} mono" style="padding:6px 14px;">Criteria: ${ev.hits}/${ev.total} · Est. ${ev.estMarks}/${p.marks}m</span>` : ""}
        </div>

        <div class="mt-2" style="background:var(--bg-elevated); border:1px solid var(--border-light); border-radius:12px; padding:14px 16px;">
          <div class="text-sm" style="font-weight:700; color:var(--bg-navy); margin-bottom:8px;">Live Mark-Scheme Rubric:</div>
          <div class="flex-wrap">${ev.results.map(r => `<span class="rubric-chip ${checkedState||saved.text.length>15?(r.hit?'hit':'miss'):''}">${r.hit?'✓':'○'} ${esc(r.label)}</span>`).join("")}</div>
        </div>

        ${showModel && unlockedHelp ? `<div style="background:var(--accent-teal-soft); border-left:4px solid var(--accent-teal); padding:16px 18px; border-radius:0 12px 12px 0; margin-top:16px;"><div class="section-kicker" style="color:var(--accent-teal); margin-bottom:4px;">Full-Mark Model Answer</div><p style="margin:0; font-size:0.95rem; line-height:1.68;">${bold(p.modelAnswer)}</p></div>` : ""}
      </div>
    `;

    container.querySelectorAll("[data-wid]").forEach(b => b.addEventListener("click", () => {
      activePromptId = b.getAttribute("data-wid"); showScaffold = false; showModel = false; checkedState = false; renderWriting(container);
    }));
    const ta = document.getElementById("writing-textarea");
    if (ta) {
      ta.addEventListener("input", () => {
        const e2 = evaluateDraft(p, ta.value);
        state.writingDrafts[p.id] = Object.assign({}, state.writingDrafts[p.id] || {}, { text: ta.value, score: e2.hits, max: e2.total });
        Store.saveState();
      });
      ta.addEventListener("paste", e => {
        e.preventDefault();
        Store.recordPasteAttempt();
        Store.toast("Type in your own words to lock it into exam memory!");
      });
    }
    const sc = document.getElementById("btn-scaf");
    if (sc) sc.addEventListener("click", () => {
      if (!unlockedHelp) return;
      showScaffold = !showScaffold;
      if (showScaffold) Store.recordScaffoldUse(p.id);
      renderWriting(container);
    });
    const md = document.getElementById("btn-toggle-model");
    if (md) md.addEventListener("click", () => {
      if (!unlockedHelp) return;
      showModel = !showModel;
      if (showModel) Store.recordModelUse(p.id);
      renderWriting(container);
    });
    const cw = document.getElementById("btn-check-writing");
    if (cw) cw.addEventListener("click", () => {
      const txt = ta ? ta.value : "";
      const wCount = txt.trim() ? txt.trim().split(/\s+/).length : 0;
      const e2 = evaluateDraft(p, txt);
      state.writingDrafts[p.id] = Object.assign({}, state.writingDrafts[p.id] || {}, { text: txt, score: e2.hits, max: e2.total, checkedOnce: wCount >= 20 || !!(state.writingDrafts[p.id] && state.writingDrafts[p.id].checkedOnce) });
      checkedState = true;
      if (e2.passed) {
        Store.resolveMistake("write:" + p.id);
        Store.setDayStep(day, "writing", true);
        Store.toast(`🎉 Stage 4 passed (${e2.hits}/${e2.total})! Day ${day} complete!`);
      } else {
        Store.logMistake("write:" + p.id, "4–6m Essay", p.prompt.slice(0, 68), p.topic, "Incomplete Causal Chain");
        Store.toast(wCount < 20 ? `Write at least 20 words first (${wCount}/20) — then check again!` : `Hit ${e2.hits}/${e2.total} criteria — add the orange missing points to pass Stage 4!`);
      }
      renderWriting(container);
    });
    const ws = document.getElementById("btn-w-stats"); if (ws) ws.addEventListener("click", () => window.GeoApp.navigate("analytics"));
    const wnd = document.getElementById("btn-w-nextday");
    if (wnd) wnd.addEventListener("click", () => { state.activeDay = Math.min(syllabus.length, day + 1); Store.saveState(); window.GeoApp.navigate("dashboard"); });
  }

  window.GeoApp.Views = window.GeoApp.Views || {};
  window.GeoApp.Views.renderWriting = renderWriting;
})();
