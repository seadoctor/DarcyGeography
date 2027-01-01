(function () {
  window.GeoApp = window.GeoApp || {};

  let subMode = "deck";
  let queueDay = null;
  let sessionQueue = [];
  let cardFlipped = false;
  let recallCountdown = 0, backCountdown = 0, recallTimerId = null, cardShownAt = 0;
  let duelIdx = 0, duelStreak = 0, duelAnswered = null;
  let glossaryQuery = "";

  function esc(s) { return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
  function clearRecallTimer() { if (recallTimerId) { clearInterval(recallTimerId); recallTimerId = null; } }

  function startFrontCountdown() {
    clearRecallTimer();
    recallCountdown = 3;
    backCountdown = 0;
    cardShownAt = Date.now();
    recallTimerId = setInterval(() => {
      recallCountdown = Math.max(0, recallCountdown - 1);
      const btn = document.getElementById("btn-flip-card");
      const hint = document.getElementById("recall-hint");
      if (recallCountdown === 0) {
        clearRecallTimer();
        if (btn) { btn.disabled = false; btn.textContent = "Flip to Check Answer"; }
        if (hint) hint.textContent = "Ready — tap to check your spoken definition!";
      } else {
        if (btn) btn.textContent = `Say definition aloud first… (${recallCountdown}s)`;
      }
    }, 1000);
  }

  function startBackCountdown() {
    clearRecallTimer();
    backCountdown = 2;
    recallTimerId = setInterval(() => {
      backCountdown = Math.max(0, backCountdown - 1);
      const btns = document.querySelectorAll("[data-rate]");
      const bHint = document.getElementById("geo-back-hint");
      if (backCountdown === 0) {
        clearRecallTimer();
        btns.forEach(b => { b.disabled = false; });
        if (bHint) bHint.textContent = "Now rate honestly — tap Needs Practice if you missed key words!";
      } else {
        if (bHint) bHint.textContent = `Read the full-mark definition & examiner trap carefully… (${backCountdown}s)`;
      }
    }, 1000);
  }

  function initSessionQueue(day, forceAll) {
    const terms = window.GeoApp.TERMS || [];
    const state = window.GeoApp.Store.getState();
    queueDay = day;
    let list;
    if (day === 9) {
      list = terms.filter(t => !state.termProgress[t.id] || state.termProgress[t.id].status !== "mastered");
      if (!list.length && forceAll) list = terms.slice(0, 10);
    } else {
      const todayAll = terms.filter(t => t.day === day);
      const todayPending = todayAll.filter(t => !state.termProgress[t.id] || state.termProgress[t.id].status !== "mastered");
      const weakPrev = terms.filter(t => t.day < day && state.termProgress[t.id] && state.termProgress[t.id].status === "weak").slice(0, 2);
      list = forceAll ? todayAll : weakPrev.concat(todayPending);
    }
    sessionQueue = list.map(t => t.id);
    cardFlipped = false;
    recallCountdown = 0; backCountdown = 0; cardShownAt = 0;
  }

  function renderTerms(container, opts) {
    const Store = window.GeoApp.Store;
    const state = Store.getState();
    const day = state.activeDay;
    const dayObj = (window.GeoApp.SYLLABUS || []).find(d => d.day === day) || window.GeoApp.SYLLABUS[0];
    if (opts && opts.day) {
      subMode = day === 9 && (window.GeoApp.TERMS || []).every(t => state.termProgress[t.id] && state.termProgress[t.id].status === "mastered") ? "duels" : "deck";
      initSessionQueue(day, false);
    } else if (queueDay !== day) {
      initSessionQueue(day, false);
    }

    const steps = Store.getDaySteps(day);
    const stageDone = !!steps.warmup;
    const dayTerms = (window.GeoApp.TERMS || []).filter(t => t.day === day);
    const masteredToday = dayTerms.filter(t => state.termProgress[t.id] && state.termProgress[t.id].status === "mastered").length;
    const curId = sessionQueue[0];
    const current = curId ? (window.GeoApp.TERMS || []).find(t => t.id === curId) : null;

    if (subMode === "deck" && current && !cardFlipped && !recallTimerId && recallCountdown === 0 && cardShownAt === 0) {
      startFrontCountdown();
    } else if (!current || subMode !== "deck") {
      clearRecallTimer();
    }

    const ribbon = window.GeoApp.renderGuidedRibbon(0, "Active-Recall Key Terms");
    const handoff = stageDone ? `
      <div class="handoff-banner">
        <div>
          <h3>✓ Stage 1 Complete — All Day ${day} Key Terms Mastered!</h3>
          <p>Great active recall! Stage 2 (Visual Geo-Lab) is now unlocked.</p>
        </div>
        <button class="btn btn-gold" id="btn-to-stage2">Continue to Stage 2: Visual Lab →</button>
      </div>` : "";

    let body = "";
    if (subMode === "deck") {
      const donePct = dayTerms.length ? Math.round((masteredToday / dayTerms.length) * 100) : (stageDone ? 100 : 0);
      body = `
        <div class="card">
          <div class="noshots-tip">💡 <strong>No need to screenshot:</strong> You can check the <em>Unlocked Glossary</em> tab anytime between stages — then keep Stage 3 &amp; 4 closed-book to train real exam memory!</div>
          <div class="flex-between mb-1">
            <div>
              <span class="pill pill-navy">Day ${day} Focused Queue</span>
              <span class="text-sm text-muted" style="margin-left:8px;">Cards rated "Needs Practice" loop back automatically — zero cards skipped!</span>
            </div>
            <span class="mono" style="font-weight:700; color:var(--bg-navy);">${dayTerms.length ? `${masteredToday} / ${dayTerms.length} Mastered` : `${sessionQueue.length} Remaining`}</span>
          </div>
          <div class="bar-track mb-2"><div class="bar-fill teal" style="width:${donePct}%;"></div></div>

          ${current ? `
            <div class="flashcard-stage">
              <div class="flashcard ${cardFlipped ? 'flipped' : ''}" id="active-flashcard">
                <div class="flashcard-face">
                  <div class="flex-between">
                    <span class="pill pill-navy">${esc(current.lesson)} · Day ${current.day}</span>
                    <div class="flex-wrap">
                      <span class="pill pill-gold mono">${sessionQueue.length} left in queue</span>
                      <button class="btn btn-sm btn-outline" id="btn-speak-term">🔊 Listen</button>
                    </div>
                  </div>
                  <div style="text-align:center; padding:18px 0;">
                    <div class="text-muted text-sm" style="text-transform:uppercase; letter-spacing:0.08em;">Speak the exact definition aloud before flipping</div>
                    <div class="term-word">${esc(current.term)}</div>
                  </div>
                  <div class="flex-between text-muted text-sm">
                    <span id="recall-hint">${recallCountdown > 0 ? "Pause & recall the key words aloud…" : "Ready — tap to check your spoken definition!"}</span>
                    <span>Active Recall</span>
                  </div>
                </div>

                <div class="flashcard-face flashcard-back">
                  <div class="flex-between">
                    <strong style="color:var(--bg-navy); font-family:var(--font-serif); font-size:1.14rem;">${esc(current.term)}</strong>
                    <button class="btn btn-sm btn-outline" id="btn-speak-back">🔊</button>
                  </div>
                  <div style="margin:12px 0;">
                    <div class="text-sm text-muted" style="font-weight:700; text-transform:uppercase; letter-spacing:0.06em;">Full-Mark Definition</div>
                    <p style="margin:4px 0 12px; font-size:0.98rem;">${esc(current.def)}</p>
                    <div class="trap-callout"><strong>⚠️ Examiner Trap:</strong> ${esc(current.trap)}</div>
                  </div>
                  <div id="geo-back-hint" class="text-muted text-sm">${backCountdown > 0 ? `Read the full-mark definition & examiner trap carefully… (${backCountdown}s)` : "Now rate honestly — tap Needs Practice if you missed key words!"}</div>
                </div>
              </div>
            </div>

            <div class="flex-wrap" style="justify-content:center; gap:12px;">
              ${!cardFlipped ? `
                <button class="btn btn-primary" id="btn-flip-card" ${recallCountdown > 0 ? 'disabled' : ''} style="min-width:250px;">
                  ${recallCountdown > 0 ? `Say definition aloud first… (${recallCountdown}s)` : 'Flip to Check Answer'}
                </button>
              ` : `
                <button class="btn btn-accent" data-rate="again" ${backCountdown > 0 ? 'disabled' : ''}>✕ Needs Practice (Loop Back)</button>
                <button class="btn btn-gold" data-rate="hard" ${backCountdown > 0 ? 'disabled' : ''}>◐ Almost There (Loop Back)</button>
                <button class="btn btn-teal" data-rate="good" ${backCountdown > 0 ? 'disabled' : ''}>✓ Said It Accurately</button>
              `}
            </div>
          ` : `
            <div style="text-align:center; padding:26px 14px;">
              <h3 style="margin-bottom:6px;">🎉 Day ${day} Key Terms Queue Cleared!</h3>
              <p class="text-muted mb-2">Every single term for Day ${day} has been actively recalled with zero skipped cards.</p>
              <div class="flex-wrap" style="justify-content:center;">
                <button class="btn btn-outline btn-sm" id="btn-replay-day-cards">Review Day ${day} Cards Again</button>
                <button class="btn btn-primary" id="btn-to-stage2-b">Proceed to Stage 2: Visual Lab →</button>
              </div>
            </div>`}
        </div>
      `;
    } else if (subMode === "duels") {
      const duels = window.GeoApp.DUELS || [];
      const d = duels[duelIdx % duels.length];
      body = `
        <div class="card">
          <div class="flex-between mb-2">
            <span class="pill pill-sienna">Confusable-Pair Duel</span>
            <span class="pill pill-teal mono">Solved: ${state.duelCorrectCount || 0}</span>
          </div>
          <div style="background:var(--bg-subtle); padding:16px 18px; border-radius:12px; border-left:4px solid var(--bg-navy); font-weight:500;">"${esc(d.prompt)}"</div>
          <div class="grid-2 mt-2">
            ${d.pair.map((lbl, idx) => {
              let cls = "option-btn";
              if (duelAnswered !== null) { if (idx === d.ans) cls += " correct"; else if (idx === duelAnswered) cls += " wrong"; }
              return `<button class="${cls}" style="justify-content:center; text-align:center; min-height:70px; font-weight:700;" data-duel="${idx}" ${duelAnswered!==null?'disabled':''}>${esc(lbl)}</button>`;
            }).join("")}
          </div>
          ${duelAnswered !== null ? `
            <div class="mt-2" style="background:${duelAnswered===d.ans?'var(--accent-teal-soft)':'var(--accent-sienna-soft)'}; border-left:4px solid ${duelAnswered===d.ans?'var(--accent-teal)':'var(--accent-sienna)'}; padding:12px 15px; border-radius:0 10px 10px 0;">
              <strong>${duelAnswered===d.ans?'✓ Spot-on!':'✕ Careful:'}</strong> ${esc(d.why)}
            </div>
            <div class="mt-2" style="text-align:right;"><button class="btn btn-primary btn-sm" id="btn-next-duel">Next Pair →</button></div>` : ""}
        </div>
      `;
    } else {
      const q = glossaryQuery.trim().toLowerCase();
      const filtered = (window.GeoApp.TERMS || []).filter(t =>
        (state.parentFreeMode || t.day <= Store.getHighestUnlockedDay()) &&
        (!q || t.term.toLowerCase().includes(q) || t.def.toLowerCase().includes(q))
      );
      body = `
        <div class="card">
          <input type="search" id="geo-gloss-q" value="${esc(glossaryQuery)}" placeholder="Search unlocked key terms…" style="width:100%; min-height:42px; padding:8px 14px; border:1.5px solid var(--border-strong); border-radius:10px; margin-bottom:14px;">
          <div class="grid-2">
            ${filtered.map(t => `
              <div style="border:1px solid var(--border-light); border-radius:12px; padding:13px 15px; background:#FDFCF9;">
                <strong style="color:var(--bg-navy); font-family:var(--font-serif);">${esc(t.term)}</strong>
                <div class="text-sm mt-1 mb-1">${esc(t.def)}</div>
                <div class="trap-callout" style="font-size:0.8rem; padding:6px 9px;">⚠️ ${esc(t.trap)}</div>
              </div>`).join("")}
          </div>
        </div>
      `;
    }

    container.innerHTML = ribbon + handoff + `
      <div class="section-header">
        <div>
          <div class="section-kicker">Stage 1 · Active Recall &amp; Trap Elimination</div>
          <h2 class="section-title">Day ${day} Key Terms</h2>
        </div>
        <div class="segmented">
          <button class="seg-btn ${subMode==='deck'?'active':''}" data-sub="deck">Day ${day} Cards</button>
          <button class="seg-btn ${subMode==='duels'?'active':''}" data-sub="duels">⚡ Trap Duels</button>
          <button class="seg-btn ${subMode==='glossary'?'active':''}" data-sub="glossary">Unlocked Glossary</button>
        </div>
      </div>
      ${body}
    `;

    container.querySelectorAll("[data-sub]").forEach(b => b.addEventListener("click", () => { clearRecallTimer(); recallCountdown = 0; backCountdown = 0; cardShownAt = 0; subMode = b.getAttribute("data-sub"); renderTerms(container); }));

    const fc = document.getElementById("active-flashcard");
    if (fc) fc.addEventListener("click", e => {
      if (e.target.closest("button")) return;
      if (!cardFlipped && recallCountdown > 0) { Store.toast("Say the definition aloud first!"); return; }
      if (!cardFlipped) { cardFlipped = true; startBackCountdown(); renderTerms(container); }
    });
    const fb = document.getElementById("btn-flip-card");
    if (fb) fb.addEventListener("click", () => { cardFlipped = true; startBackCountdown(); renderTerms(container); });

    ["btn-speak-term", "btn-speak-back"].forEach(id => {
      const b = document.getElementById(id);
      if (b && current) b.addEventListener("click", e => { e.stopPropagation(); Store.speak(current.term); });
    });

    container.querySelectorAll("[data-rate]").forEach(b => b.addEventListener("click", () => {
      if (!current || backCountdown > 0) return;
      const q = b.getAttribute("data-rate");
      const elapsed = cardShownAt ? (Date.now() - cardShownAt) : 7000;
      Store.recordTermReview(current.id, q, elapsed);
      const finishedId = sessionQueue.shift();
      if (q !== "good") sessionQueue.push(finishedId);
      cardFlipped = false; recallCountdown = 0; backCountdown = 0; cardShownAt = 0; clearRecallTimer();
      renderTerms(container);
    }));

    const rep = document.getElementById("btn-replay-day-cards");
    if (rep) rep.addEventListener("click", () => { initSessionQueue(day, true); cardShownAt = 0; renderTerms(container); });

    ["btn-to-stage2", "btn-to-stage2-b"].forEach(id => {
      const b = document.getElementById(id);
      if (b) b.addEventListener("click", () => window.GeoApp.navigate("labs", { labId: dayObj.labId }));
    });

    container.querySelectorAll("[data-duel]").forEach(b => b.addEventListener("click", () => {
      const d = window.GeoApp.DUELS[duelIdx % window.GeoApp.DUELS.length];
      duelAnswered = Number(b.getAttribute("data-duel"));
      if (duelAnswered === d.ans) {
        duelStreak++;
        state.duelCorrectCount = (state.duelCorrectCount || 0) + 1;
        Store.resolveMistake("duel:" + d.id);
        if (day === 9 && state.duelCorrectCount >= 3) Store.setDayStep(9, "warmup", true);
        else Store.saveState();
      } else {
        duelStreak = 0;
        Store.logMistake("duel:" + d.id, "Trap Duel", d.pair.join(" vs "), "general", "Confused Opposite Concept");
      }
      renderTerms(container);
    }));
    const nd = document.getElementById("btn-next-duel");
    if (nd) nd.addEventListener("click", () => { duelIdx++; duelAnswered = null; renderTerms(container); });

    const gq = document.getElementById("geo-gloss-q");
    if (gq) gq.addEventListener("input", () => { glossaryQuery = gq.value; const pos = gq.selectionStart; renderTerms(container); const g2 = document.getElementById("geo-gloss-q"); if (g2) { g2.focus(); g2.setSelectionRange(pos, pos); } });
  }

  window.GeoApp.Views = window.GeoApp.Views || {};
  window.GeoApp.Views.renderTerms = renderTerms;
  window.GeoApp.clearRecallTimer = clearRecallTimer;
})();
