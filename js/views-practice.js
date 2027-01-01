(function () {
  window.GeoApp = window.GeoApp || {};

  let mode = "mcq";
  let queueDay = null;
  let mcqQueue = [];
  let mcqAnswered = null;
  let optionOrders = {};
  let readPauseSec = 0, readPauseTid = null, qShownAt = Date.now();
  let clozeIdx = 0, clozeChecked = false, clozeSelections = {};

  let mockQueue = [], mockAnswers = {}, mockSubmitted = false, mockSecondsLeft = 0, mockTimerId = null;

  function esc(s) { return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
  function clearReadPause() { if (readPauseTid) { clearInterval(readPauseTid); readPauseTid = null; } }
  function clearMockTimer() {
    clearReadPause();
    if (mockTimerId) { clearInterval(mockTimerId); mockTimerId = null; }
  }
  function fmt(sec) { return String(Math.floor(sec/60)).padStart(2,"0") + ":" + String(sec%60).padStart(2,"0"); }
  function shuffle(arr) { const a = arr.slice(); for (let i=a.length-1; i>0; i--) { const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }

  function getOptionOrder(q) {
    if (!optionOrders[q.id] || optionOrders[q.id].length !== q.options.length) {
      optionOrders[q.id] = shuffle(q.options.map((_, i) => i));
    }
    return optionOrders[q.id];
  }

  function startReadPause() {
    clearReadPause();
    qShownAt = Date.now();
    readPauseSec = 3;
    readPauseTid = setInterval(() => {
      readPauseSec = Math.max(0, readPauseSec - 1);
      const banner = document.getElementById("mcq-read-banner");
      const btns = document.querySelectorAll("[data-ans]");
      if (readPauseSec === 0) {
        clearReadPause();
        if (banner) banner.style.display = "none";
        btns.forEach(b => { b.disabled = false; });
      } else {
        if (banner) banner.innerHTML = `<span>👀 Read the question and all 4 options carefully before choosing…</span><span class="mono">${readPauseSec}s</span>`;
      }
    }, 1000);
  }

  function initMcqQueue(day, includeAll) {
    const all = window.GeoApp.MCQS || [];
    const state = window.GeoApp.Store.getState();
    queueDay = day;
    const today = all.filter(q => q.day === day);
    const pending = today.filter(q => !(state.quizResults[q.id] && state.quizResults[q.id].correct));
    mcqQueue = (includeAll ? today : pending).map(q => q.id);
    optionOrders = {};
    mcqAnswered = null;
    readPauseSec = 0;
    clearReadPause();
  }

  function startTimedSession(type, container) {
    clearMockTimer();
    const all = (window.GeoApp.MCQS || []).slice();
    if (type === "retake") {
      mockQueue = shuffle(all.filter(q => q.unit === 1)).slice(0, 12);
      mockSecondsLeft = 15 * 60;
    } else {
      const u1 = shuffle(all.filter(q => q.unit === 1)).slice(0, 10);
      const u2 = shuffle(all.filter(q => q.unit === 2)).slice(0, 10);
      mockQueue = shuffle(u1.concat(u2));
      mockSecondsLeft = 22 * 60;
    }
    mockAnswers = {}; mockSubmitted = false;
    mockTimerId = setInterval(() => {
      mockSecondsLeft = Math.max(0, mockSecondsLeft - 1);
      const el = document.getElementById("mock-timer-readout");
      if (el) el.textContent = fmt(mockSecondsLeft);
      if (mockSecondsLeft === 0 && !mockSubmitted) submitTimedSession(container);
    }, 1000);
  }

  function submitTimedSession(container) {
    clearMockTimer();
    mockSubmitted = true;
    const Store = window.GeoApp.Store;
    const state = Store.getState();
    mockQueue.forEach(q => {
      const ok = mockAnswers[q.id] === q.ans;
      Store.recordQuizAnswer(q, ok, ok ? "" : "Incomplete Causal Chain");
    });
    if (!state.mockSubmittedDays) state.mockSubmittedDays = {};
    state.mockSubmittedDays[String(state.activeDay)] = true;
    if (state.activeDay === 9) Store.setDayStep(9, "drill", true);
    else Store.saveState();
    renderPractice(container);
  }

  function renderPractice(container, opts) {
    const Store = window.GeoApp.Store;
    const state = Store.getState();
    const day = state.activeDay;
    const dayObj = (window.GeoApp.SYLLABUS || []).find(d => d.day === day) || window.GeoApp.SYLLABUS[0];

    if (opts && opts.mode) {
      clearMockTimer();
      mode = opts.mode;
      if (mode === "mcq") initMcqQueue(day, false);
      if (mode === "mock" || mode === "retake") startTimedSession(mode, container);
    } else if (queueDay !== day) {
      mode = day === 9 ? "mock" : "mcq";
      if (mode === "mcq") initMcqQueue(day, false);
      else startTimedSession("mock", container);
    }

    const steps = Store.getDaySteps(day);
    const stageDone = !!steps.drill;
    const dayMcqs = (window.GeoApp.MCQS || []).filter(q => q.day === day);
    const dayCorrect = dayMcqs.filter(q => state.quizResults[q.id] && state.quizResults[q.id].correct).length;
    const ribbon = window.GeoApp.renderGuidedRibbon(2, day === 9 ? "20-Question Timed Synthesis Mock" : "Precision MCQ Verification");

    const handoff = stageDone ? `
      <div class="handoff-banner">
        <div>
          <h3>✓ Stage 3 Complete — Day ${day} Drills Verified!</h3>
          <p>${day === 9 ? "Timed Mock submitted!" : `All ${dayMcqs.length} Day ${day} exam MCQs answered accurately.`} Stage 4 (Exam Writing) is now unlocked.</p>
        </div>
        <button class="btn btn-gold" id="btn-to-stage4">Continue to Stage 4: Exam Writing →</button>
      </div>` : "";

    let body = "";
    if (mode === "mcq") {
      const qId = mcqQueue[0];
      const q = qId ? (window.GeoApp.MCQS || []).find(x => x.id === qId) : null;
      const res = q ? state.quizResults[q.id] : null;
      const curTag = (res && res.lastErrorTag) || "Confused Opposite Concept";
      const letters = ["A", "B", "C", "D"];
      const pct = dayMcqs.length ? Math.round((dayCorrect / dayMcqs.length) * 100) : 100;

      if (q && mcqAnswered === null && !readPauseTid && readPauseSec === 0) {
        startReadPause();
      } else if (!q || mcqAnswered !== null) {
        clearReadPause();
      }

      const ord = q ? getOptionOrder(q) : [];

      body = `
        <div class="card">
          <div class="flex-between mb-1">
            <div>
              <span class="pill pill-navy">Day ${day} Verification Queue</span>
              <span class="text-sm text-muted" style="margin-left:8px;">Options are shuffled &amp; missed questions loop back until mastered!</span>
            </div>
            <span class="mono" style="font-weight:700; color:var(--bg-navy);">${dayCorrect} / ${dayMcqs.length} Correct</span>
          </div>
          <div class="bar-track mb-2"><div class="bar-fill teal" style="width:${pct}%;"></div></div>

          ${q ? `
            <span class="pill pill-navy mb-1">Unit ${q.unit} · Day ${q.day}</span>
            <h3 style="font-size:1.16rem; line-height:1.42; margin:8px 0 12px;">${esc(q.q)}</h3>
            ${mcqAnswered === null && readPauseSec > 0 ? `<div class="read-pause-banner" id="mcq-read-banner"><span>👀 Read the question and all 4 options carefully before choosing…</span><span class="mono">${readPauseSec}s</span></div>` : ""}
            <div class="option-list">
              ${ord.map((origIdx, dispIdx) => {
                const op = q.options[origIdx];
                let cls = "option-btn";
                if (mcqAnswered !== null) {
                  if (origIdx === q.ans) cls += " correct";
                  else if (origIdx === mcqAnswered && origIdx !== q.ans) cls += " wrong";
                }
                const dis = mcqAnswered !== null || readPauseSec > 0;
                return `<button class="${cls}" data-ans="${origIdx}" ${dis ? 'disabled' : ''}><span class="option-letter">${letters[dispIdx]}</span><span>${esc(op)}</span></button>`;
              }).join("")}
            </div>

            ${mcqAnswered !== null ? `
              <div style="background:${mcqAnswered===q.ans?'var(--accent-teal-soft)':'var(--accent-sienna-soft)'}; border-left:4px solid ${mcqAnswered===q.ans?'var(--accent-teal)':'var(--accent-sienna)'}; padding:14px 16px; border-radius:0 12px 12px 0; margin-top:12px;">
                <strong>${mcqAnswered===q.ans?'✓ Spot-on!':'✕ Misconception caught — this question will return once more!'}</strong>
                <div class="mt-1 text-sm">${esc(q.exp)}</div>
                ${mcqAnswered !== q.ans ? `
                  <div class="mt-2" style="padding-top:10px; border-top:1px solid rgba(196,87,45,0.2);">
                    <div style="font-size:0.78rem; font-weight:700;">Tag why you missed this:</div>
                    <div class="error-tag-bar">${Store.ERROR_TAGS.map(t => `<button class="err-chip ${curTag===t?'selected':''}" data-etag="${esc(t)}">${esc(t)}</button>`).join("")}</div>
                  </div>` : ""}
              </div>
              <div class="mt-2" style="text-align:right;">
                <button class="btn btn-primary" id="btn-mcq-advance">${mcqQueue.length > 1 || mcqAnswered !== q.ans ? 'Next Question →' : 'Finish Stage 3 →'}</button>
              </div>` : ""}
          ` : `
            <div style="text-align:center; padding:26px 14px;">
              <h3 style="margin-bottom:6px;">🎉 All Day ${day} Exam Questions Mastered!</h3>
              <p class="text-muted mb-2">Every single Day ${day} MCQ has been answered accurately.</p>
              <div class="flex-wrap" style="justify-content:center;">
                <button class="btn btn-outline btn-sm" id="btn-replay-mcq">Practice Day ${day} Again</button>
                <button class="btn btn-primary" id="btn-to-stage4-b">Continue to Stage 4: Exam Writing →</button>
              </div>
            </div>`}
        </div>
      `;
    } else if (mode === "cloze") {
      clearReadPause();
      const clozes = window.GeoApp.CLOZES || [];
      const c = clozes[clozeIdx] || clozes[0];
      const total = c.segments.filter(s => s.blank !== undefined).length;
      let hits = 0;
      const html = c.segments.map(seg => {
        if (seg.text) return esc(seg.text);
        const k = c.id + "_" + seg.blank;
        const val = clozeSelections[k] || "";
        let cls = "cloze-select";
        if (clozeChecked) { if (val === seg.ans) { cls += " correct"; hits++; } else cls += " wrong"; }
        return `<select class="${cls}" data-ckey="${k}"><option value="">[ choose term ]</option>${seg.options.map(op => `<option value="${esc(op)}" ${val===op?'selected':''}>${esc(op)}</option>`).join("")}</select>`;
      }).join("");
      body = `
        <div class="card">
          <div class="flex-between mb-2">
            <div class="flex-wrap">${clozes.map((cl, i) => `<button class="btn btn-sm ${i===clozeIdx?'btn-primary':'btn-outline'}" data-cidx="${i}">${i+1}. ${esc(cl.title.split("·")[1] || cl.title)}</button>`).join("")}</div>
            ${state.clozeScores[c.id] ? `<span class="pill pill-teal mono">Best: ${state.clozeScores[c.id].best}/${state.clozeScores[c.id].total}</span>` : ""}
          </div>
          <h3 style="margin:6px 0 12px;">${esc(c.title)}</h3>
          <div style="background:#FAF8F3; border:1.5px solid var(--border-strong); border-radius:14px; padding:18px 20px; font-size:1.02rem; line-height:2.1;">${html}</div>
          <div class="flex-between mt-2">
            <div class="flex-wrap"><button class="btn btn-primary" id="btn-chk-cloze">Check Cloze</button><button class="btn btn-outline" id="btn-rst-cloze">Reset</button></div>
            ${clozeChecked ? `<span class="pill ${hits===total?'pill-teal':'pill-sienna'} mono">Score: ${hits}/${total}</span>` : ""}
          </div>
        </div>
      `;
    } else {
      clearReadPause();
      if (!mockQueue.length) startTimedSession(mode, container);
      const answered = Object.keys(mockAnswers).length;
      let score = 0;
      if (mockSubmitted) mockQueue.forEach(q => { if (mockAnswers[q.id] === q.ans) score++; });
      const pct = mockQueue.length ? Math.round((score / mockQueue.length) * 100) : 0;
      body = `
        <div class="card">
          <div class="flex-between mb-2">
            <div><div class="section-kicker">Timed Exam Simulation</div><h3 style="margin:0;">${mode==='retake'?'Unit 1 Meteorology Retake (12 Qs)':'Full 2-Unit Synthesis Mock (20 Qs)'}</h3></div>
            <div class="flex-wrap">
              <span class="pill ${mockSecondsLeft < 180 ? 'pill-sienna' : 'pill-navy'} mono" style="font-size:0.95rem; padding:6px 14px;">⏱ <span id="mock-timer-readout">${fmt(mockSecondsLeft)}</span></span>
              <button class="btn btn-sm btn-outline" id="btn-new-mock">New Paper</button>
            </div>
          </div>
          ${mockSubmitted ? `<div style="background:${pct>=75?'var(--accent-teal-soft)':'var(--accent-sienna-soft)'}; padding:16px; border-radius:12px; margin-bottom:14px;"><h3 style="margin:0 0 4px;">Final Score: ${score}/${mockQueue.length} (${pct}%)</h3><div class="text-sm">${pct>=80?'🏆 Strong mastery!':'📌 Review every red explanation below.'}</div></div>` : ""}
          ${mockQueue.map((q, i) => {
            const pk = mockAnswers[q.id];
            const ord = getOptionOrder(q);
            return `
              <div style="border:1px solid var(--border-light); border-radius:12px; padding:13px 15px; margin-bottom:10px; background:#FDFCF9;">
                <strong style="color:var(--bg-navy);">Q${i+1}. ${esc(q.q)}</strong>
                <div class="option-list" style="margin:8px 0 4px;">
                  ${ord.map(oi => {
                    const op = q.options[oi];
                    let cls = "option-btn";
                    if (mockSubmitted) { if (oi === q.ans) cls += " correct"; else if (oi === pk) cls += " wrong"; }
                    const st = (!mockSubmitted && pk === oi) ? "border-color:var(--bg-navy); background:var(--bg-navy-soft); font-weight:700;" : "";
                    return `<button class="${cls}" style="min-height:38px; padding:8px 12px; font-size:0.88rem; ${st}" data-mq="${q.id}" data-mi="${oi}" ${mockSubmitted?'disabled':''}>${esc(op)}</button>`;
                  }).join("")}
                </div>
                ${mockSubmitted ? `<div class="text-sm mt-1" style="color:${pk===q.ans?'var(--accent-teal)':'var(--accent-sienna)'};"><strong>${pk===q.ans?'✓':'✕'}</strong> ${esc(q.exp)}</div>` : ""}
              </div>`;
          }).join("")}
          ${!mockSubmitted ? `<div style="text-align:center; margin-top:14px;"><button class="btn btn-teal" id="btn-submit-mock" style="min-width:250px;">Submit &amp; Mark Paper (${answered}/${mockQueue.length})</button></div>` : ""}
        </div>
      `;
    }

    container.innerHTML = ribbon + handoff + `
      <div class="section-header">
        <div>
          <div class="section-kicker">Stage 3 · Retrieval Verification</div>
          <h2 class="section-title">Day ${day} Precision Practice</h2>
        </div>
        <div class="segmented">
          ${day < 9 ? `<button class="seg-btn ${mode==='mcq'?'active':''}" data-pm="mcq">Day ${day} MCQs (${dayMcqs.length})</button>` : ""}
          <button class="seg-btn ${mode==='cloze'?'active':''}" data-pm="cloze">Bonus Cloze</button>
          ${(day === 4 || state.parentFreeMode) ? `<button class="seg-btn ${mode==='retake'?'active':''}" data-pm="retake">Unit 1 Retake</button>` : ""}
          ${(day === 9 || state.parentFreeMode) ? `<button class="seg-btn ${mode==='mock'?'active':''}" data-pm="mock">20-Q Timed Mock</button>` : ""}
        </div>
      </div>
      ${body}
    `;

    container.querySelectorAll("[data-pm]").forEach(b => b.addEventListener("click", () => {
      clearMockTimer();
      mode = b.getAttribute("data-pm");
      if (mode === "mcq") initMcqQueue(day, false);
      if (mode === "mock" || mode === "retake") startTimedSession(mode, container);
      renderPractice(container);
    }));

    container.querySelectorAll("[data-ans]").forEach(b => b.addEventListener("click", () => {
      if (readPauseSec > 0) return;
      const q = (window.GeoApp.MCQS || []).find(x => x.id === mcqQueue[0]);
      if (!q) return;
      mcqAnswered = Number(b.getAttribute("data-ans"));
      clearReadPause();
      Store.recordQuizAnswer(q, mcqAnswered === q.ans, mcqAnswered === q.ans ? "" : "Confused Opposite Concept", Date.now() - qShownAt);
      renderPractice(container);
    }));
    container.querySelectorAll("[data-etag]").forEach(b => b.addEventListener("click", () => {
      const q = (window.GeoApp.MCQS || []).find(x => x.id === mcqQueue[0]);
      if (!q) return;
      const t = b.getAttribute("data-etag");
      state.quizResults[q.id].lastErrorTag = t; Store.updateMistakeTag("mcq:" + q.id, t); Store.toast("Tagged: " + t); renderPractice(container);
    }));
    const adv = document.getElementById("btn-mcq-advance");
    if (adv) adv.addEventListener("click", () => {
      const q = (window.GeoApp.MCQS || []).find(x => x.id === mcqQueue[0]);
      const id = mcqQueue.shift();
      if (q && mcqAnswered !== q.ans) {
        delete optionOrders[id];
        mcqQueue.push(id);
      }
      mcqAnswered = null; readPauseSec = 0; clearReadPause();
      renderPractice(container);
    });
    const rep = document.getElementById("btn-replay-mcq");
    if (rep) rep.addEventListener("click", () => { initMcqQueue(day, true); renderPractice(container); });

    ["btn-to-stage4", "btn-to-stage4-b"].forEach(id => {
      const b = document.getElementById(id);
      if (b) b.addEventListener("click", () => window.GeoApp.navigate("writing", { promptId: dayObj.writingIds[0] }));
    });

    container.querySelectorAll("[data-cidx]").forEach(b => b.addEventListener("click", () => { clozeIdx = Number(b.getAttribute("data-cidx")); clozeChecked = false; renderPractice(container); }));
    container.querySelectorAll("[data-ckey]").forEach(s => s.addEventListener("change", () => { clozeSelections[s.getAttribute("data-ckey")] = s.value; clozeChecked = false; }));
    const cc = document.getElementById("btn-chk-cloze");
    if (cc) cc.addEventListener("click", () => {
      const c = window.GeoApp.CLOZES[clozeIdx];
      const bl = c.segments.filter(s => s.blank !== undefined);
      let h = 0; bl.forEach(s => { if (clozeSelections[c.id + "_" + s.blank] === s.ans) h++; });
      clozeChecked = true; const prev = state.clozeScores[c.id];
      if (!prev || h >= prev.best) { state.clozeScores[c.id] = { best: h, total: bl.length }; Store.saveState(); }
      renderPractice(container);
    });
    const rc = document.getElementById("btn-rst-cloze");
    if (rc) rc.addEventListener("click", () => {
      const c = window.GeoApp.CLOZES[clozeIdx]; c.segments.forEach(s => { if (s.blank !== undefined) delete clozeSelections[c.id + "_" + s.blank]; }); clozeChecked = false; renderPractice(container);
    });

    container.querySelectorAll("[data-mq]").forEach(b => b.addEventListener("click", () => { mockAnswers[b.getAttribute("data-mq")] = Number(b.getAttribute("data-mi")); renderPractice(container); }));
    const sm = document.getElementById("btn-submit-mock"); if (sm) sm.addEventListener("click", () => submitTimedSession(container));
    const nm = document.getElementById("btn-new-mock"); if (nm) nm.addEventListener("click", () => { startTimedSession(mode, container); renderPractice(container); });
  }

  window.GeoApp.Views = window.GeoApp.Views || {};
  window.GeoApp.Views.renderPractice = renderPractice;
  window.GeoApp.clearPracticeTimer = clearMockTimer;
})();
