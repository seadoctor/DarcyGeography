(function () {
  window.GeoApp = window.GeoApp || {};
  let activeId = null, showScaffold = false, showModel = false, checked = false;

  function esc(s) { return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
  function bold(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"); }

  function matchTerm(low, item) {
    if (Array.isArray(item)) return item.some(p => low.includes(p));
    return low.includes(item);
  }

  function indexOfTerm(low, item) {
    if (Array.isArray(item)) {
      const idxs = item.map(p => low.indexOf(p)).filter(i => i >= 0);
      return idxs.length ? Math.min.apply(null, idxs) : -1;
    }
    return low.indexOf(item);
  }

  function evaluate(p, text) {
    const raw = text || "";
    const low = " " + raw.toLowerCase();

    const results = p.rubric.map(c => {
      let hit = false;
      if (c.requiredAll) {
        hit = c.requiredAll.every(req => matchTerm(low, req));
      } else if (c.distinctGroups && c.minGroups) {
        const matched = c.distinctGroups.filter(grp => grp.some(pat => low.includes(pat))).length;
        hit = matched >= c.minGroups;
      } else {
        hit = c.patterns.some(pat => low.includes(pat));
      }
      return { label: c.label, hit, example: c.example || "" };
    });

    const warnings = [];
    (p.banned || []).forEach(b => {
      if (low.includes(b.pat)) {
        warnings.push({
          title: "Examiner Precision Alert",
          warn: b.warn,
          fix: b.fix || "Check the scaffold or full-mark model answer below."
        });
      }
    });

    if (p.equationCheck && raw.trim().length > 8) {
      const eq = p.equationCheck;
      const hasEqSign = eq.noEquals && raw.includes("=");
      const rIdxs = eq.reactants.map(r => indexOfTerm(low, r)).filter(i => i >= 0);
      const pIdxs = eq.products.map(pr => indexOfTerm(low, pr)).filter(i => i >= 0);
      const reversed = (rIdxs.length > 0 && pIdxs.length > 0 && Math.min.apply(null, pIdxs) < Math.min.apply(null, rIdxs));
      if (hasEqSign || reversed) {
        warnings.push({
          title: reversed ? "Word Equation Written Backwards" : "Use an Arrow (→), Never '=' in Word Equations",
          warn: eq.warn,
          fix: eq.fix
        });
      }
    }

    const hits = results.filter(r => r.hit).length;
    const est = Math.round((hits / p.rubric.length) * p.marks);
    const passed = (hits / p.rubric.length) >= 0.75 && warnings.length === 0;
    return { results, hits, total: p.rubric.length, warnings, est, passed };
  }

  function renderWriting(container, opts) {
    const Store = window.GeoApp.Store;
    const state = Store.getState();
    const syllabus = window.GeoApp.SYLLABUS || [];
    const day = state.activeDay;
    const dayObj = syllabus.find(d => d.day === day) || syllabus[0];
    const allPrompts = window.GeoApp.WRITING || [];
    const allowed = state.parentFreeMode
      ? allPrompts
      : allPrompts.filter(x => (dayObj.writingIds || []).includes(x.id));

    if (opts && opts.promptId && allowed.some(x => x.id === opts.promptId)) {
      activeId = opts.promptId; showScaffold = false; showModel = false; checked = false;
    } else if (!activeId || !allowed.some(x => x.id === activeId)) {
      activeId = (allowed[0] && allowed[0].id) || allPrompts[0].id;
      showScaffold = false; showModel = false; checked = false;
    }

    const p = allPrompts.find(x => x.id === activeId) || allPrompts[0];
    const saved = state.writingDrafts[p.id] || { text: "", score: 0, max: p.rubric.length, hasBanned: false };
    const ev = evaluate(p, saved.text);
    const words = (saved.text || "").trim() ? saved.text.trim().split(/\s+/).length : 0;
    const dayDone = Store.isDayComplete(day);
    const hasNext = day < syllabus.length;
    const ribbon = window.GeoApp.renderGuidedRibbon(3, "4–6 Mark Exam Writing");
    const missingItems = ev.results.filter(r => !r.hit);
    const showCoach = checked && !ev.passed;

    container.innerHTML = `
      ${ribbon}
      ${dayDone ? `
        <div class="handoff-banner">
          <div>
            <h3>🎉 Day ${day} Complete! ${hasNext ? `Day ${day + 1} is Now Unlocked!` : 'Full 9-Day Expedition Complete!'}</h3>
            <p>All 4 stages verified! ${hasNext ? 'Share your Parent Summary or jump straight into the next day.' : 'Export your final Parent Summary for review!'}</p>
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
        <span class="pill ${ev.passed ? 'pill-teal' : 'pill-gold'} mono">Pass Gate: ≥75% Criteria + 0 Alerts</span>
      </div>

      ${allowed.length > 1 ? `
        <div class="card" style="padding:14px 16px;">
          <div class="text-sm text-muted mb-1">${state.parentFreeMode ? 'All Prompts (Parent Mode):' : `Day ${day} Prompt(s) — pass at least 1 to complete Day ${day}:`}</div>
          <div class="flex-wrap">
            ${allowed.map(item => {
              const d = state.writingDrafts[item.id];
              const ok = d && d.max && (d.score / d.max) >= 0.75 && !d.hasBanned;
              return `<button class="btn btn-sm ${item.id===p.id?'btn-primary':'btn-outline'}" data-wid="${item.id}">${ok?'✓ ':''}${item.marks}m · ${esc(item.command || item.badge || 'Prompt')}</button>`;
            }).join("")}
          </div>
        </div>` : ""}

      <div class="card">
        <div class="flex-between mb-1">
          <div class="flex-wrap">
            ${p.command ? `<span class="pill pill-sienna">${esc(p.command)}</span>` : ""}
            ${p.badge ? `<span class="pill pill-navy">${esc(p.badge)}</span>` : `<span class="pill pill-navy">Day ${day}</span>`}
            <span class="pill pill-gold mono">${p.marks} Marks</span>
          </div>
          <span class="mono text-muted">${words} words</span>
        </div>

        <h3 style="font-size:1.22rem; margin:10px 0 6px;">${esc(p.prompt)}</h3>
        <p class="text-sm text-muted mb-2"><strong>Examiner Guidance:</strong> ${esc(p.guidance)}</p>

        <div class="flex-wrap mb-2">
          <button class="btn btn-sm btn-outline" id="btn-scaf">${showScaffold?'Hide':'Show'} Step-by-Step Scaffold</button>
          <span class="text-sm text-muted">🛡️ Type in your own words (paste disabled) — if anything is missing, the Fix Coach will show you exact examples!</span>
        </div>

        ${showScaffold ? `<div style="background:var(--accent-gold-soft); border-left:4px solid var(--accent-gold); padding:12px 16px; border-radius:0 10px 10px 0; margin-bottom:14px; font-size:0.88rem;"><ul style="margin:0; padding-left:18px;">${p.scaffolds.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>` : ""}

        <textarea id="writing-ta" class="pee-textarea" placeholder="Write your full exam answer here using PEE connectives (because, therefore, which means) and named examples...">${esc(saved.text)}</textarea>

        <div class="flex-between mt-2">
          <div class="flex-wrap">
            <button class="btn btn-primary" id="btn-chk-w">Check Answer &amp; Verify Stage 4</button>
            <button class="btn btn-outline" id="btn-mod-w">${showModel?'Hide':'Compare with'} Full-Mark Model Answer</button>
          </div>
          ${checked ? `<span class="pill ${ev.passed?'pill-teal':'pill-sienna'} mono" style="padding:6px 14px;">Criteria: ${ev.hits}/${ev.total} · Est. ${ev.est}/${p.marks}m</span>` : ""}
        </div>

        ${showCoach ? `
          <div class="coach-box">
            <h4>💡 Guided Fix Coach — Learn From These Examples &amp; Upgrade Your Answer</h4>
            <p class="text-sm" style="margin:0 0 10px; color:#6D3B1A;">Almost there! Study the exact correct examples below, update your own typed answer above, and click <strong>Check Answer</strong> again to pass Stage 4:</p>
            ${ev.warnings.map(w => `
              <div class="coach-fix-item">
                <strong style="color:#A82436;">⚠️ ${esc(w.title)}:</strong> ${esc(w.warn)}
                <div class="coach-fix-example"><strong>✓ Correct Example to Learn &amp; Rewrite:</strong> ${esc(w.fix)}</div>
              </div>`).join("")}
            ${missingItems.map(m => `
              <div class="coach-fix-item">
                <strong style="color:#8A5807;">○ Missing Marking Point:</strong> ${esc(m.label)}
                ${m.example ? `<div class="coach-fix-example"><strong>✓ Example Phrasing to Include:</strong> ${esc(m.example)}</div>` : ""}
              </div>`).join("")}
            <div class="mt-1">
              <button class="btn btn-sm btn-outline" id="btn-coach-model">${showModel ? 'Hide' : 'Study'} Full-Mark Model Answer Below</button>
            </div>
          </div>` : ""}

        <div class="mt-2" style="background:var(--bg-elevated); border:1px solid var(--border-light); border-radius:12px; padding:14px 16px;">
          <div class="text-sm" style="font-weight:700; color:var(--bg-navy); margin-bottom:8px;">Live Mark-Scheme Criteria:</div>
          <div class="flex-wrap">${ev.results.map(r => `<span class="rubric-chip ${checked||saved.text.length>15?(r.hit?'hit':'miss'):''}">${r.hit?'✓':'○'} ${esc(r.label)}</span>`).join("")}</div>
        </div>

        ${showModel ? `<div style="background:var(--accent-teal-soft); border-left:4px solid var(--accent-teal); padding:16px 18px; border-radius:0 12px 12px 0; margin-top:16px;"><div class="section-kicker" style="color:var(--accent-teal); margin-bottom:4px;">Full-Mark Model Answer (Read &amp; Express in Your Own Words)</div><p style="margin:0; font-size:0.95rem; line-height:1.68;">${bold(p.modelAnswer)}</p></div>` : ""}
      </div>
    `;

    container.querySelectorAll("[data-wid]").forEach(b => b.addEventListener("click", () => {
      activeId = b.getAttribute("data-wid"); showScaffold = false; showModel = false; checked = false; renderWriting(container);
    }));

    const ta = document.getElementById("writing-ta");
    if (ta) {
      ta.addEventListener("paste", e => {
        if (!state.parentFreeMode) {
          e.preventDefault();
          Store.recordPasteBlock(day);
          Store.toast("Paste disabled — type in your own words to lock it into exam memory!");
        }
      });
      ta.addEventListener("input", () => {
        const e2 = evaluate(p, ta.value);
        state.writingDrafts[p.id] = { text: ta.value, score: e2.hits, max: e2.total, hasBanned: e2.warnings.length > 0 };
        Store.saveState();
      });
    }

    const sc = document.getElementById("btn-scaf"); if (sc) sc.addEventListener("click", () => { showScaffold = !showScaffold; renderWriting(container); });
    const md = document.getElementById("btn-mod-w"); if (md) md.addEventListener("click", () => { showModel = !showModel; renderWriting(container); });
    const cm = document.getElementById("btn-coach-model"); if (cm) cm.addEventListener("click", () => { showModel = !showModel; renderWriting(container); });

    const cw = document.getElementById("btn-chk-w");
    if (cw) cw.addEventListener("click", () => {
      const txt = ta ? ta.value : "";
      const e2 = evaluate(p, txt);
      state.writingDrafts[p.id] = { text: txt, score: e2.hits, max: e2.total, hasBanned: e2.warnings.length > 0 };
      checked = true;
      if (e2.warnings.length) {
        Store.logMistake("write:" + p.id, "4–6m Essay", p.prompt.slice(0, 68), p.topic, "Missing Key Term");
        Store.toast("See the Guided Fix Coach below for the exact correct example!");
      } else if (!e2.passed) {
        Store.logMistake("write:" + p.id, "4–6m Essay", p.prompt.slice(0, 68), p.topic, "Incomplete Causal Chain");
        Store.toast(`Hit ${e2.hits}/${e2.total} points — check the Guided Fix Coach examples below!`);
      } else {
        Store.resolveMistake("write:" + p.id);
        Store.setDayStep(day, "writing", true);
        Store.toast(`🎉 Stage 4 passed (${e2.hits}/${e2.total})! Day ${day} complete!`);
      }
      renderWriting(container);
    });

    const ws = document.getElementById("btn-w-stats"); if (ws) ws.addEventListener("click", () => window.GeoApp.navigate("analytics"));
    const wnd = document.getElementById("btn-w-nextday");
    if (wnd) wnd.addEventListener("click", () => {
      state.activeDay = Math.min(syllabus.length, day + 1);
      Store.saveState();
      window.GeoApp.navigate("dashboard");
    });
  }

  window.GeoApp.Views = window.GeoApp.Views || {};
  window.GeoApp.Views.renderWriting = renderWriting;
})();
