(function () {
  window.GeoApp = window.GeoApp || {};

  let mode = "mcq"; // "mcq" | "cloze" | "retake" | "mock"
  let mcqFilter = "day"; // "day" | "u1" | "u2" | "all" | "missed"
  let mcqIdx = 0;
  let mcqAnswered = null;
  let clozeIdx = 0;
  let clozeChecked = false;
  let clozeSelections = {};

  // Timed Mock / Retake state
  let mockQueue = [];
  let mockAnswers = {};
  let mockSubmitted = false;
  let mockSecondsLeft = 0;
  let mockTimerId = null;

  function escapeHtml(s) {
    return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }

  function clearMockTimer() {
    if (mockTimerId) {
      clearInterval(mockTimerId);
      mockTimerId = null;
    }
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function startTimedSession(type, container) {
    clearMockTimer();
    const all = (window.GeoApp.MCQS || []).slice();
    if (type === "retake") {
      // Unit 1 Meteorology Retake (12 high-yield Unit 1 questions)
      const u1 = all.filter(q => q.unit === 1);
      mockQueue = shuffle(u1).slice(0, 12);
      mockSecondsLeft = 15 * 60;
    } else {
      // Full 2-Unit Synthesis Mock (20 balanced questions: 10 U1 + 10 U2)
      const u1 = shuffle(all.filter(q => q.unit === 1)).slice(0, 10);
      const u2 = shuffle(all.filter(q => q.unit === 2)).slice(0, 10);
      mockQueue = shuffle(u1.concat(u2));
      mockSecondsLeft = 22 * 60;
    }
    mockAnswers = {};
    mockSubmitted = false;
    mockTimerId = setInterval(() => {
      mockSecondsLeft = Math.max(0, mockSecondsLeft - 1);
      const el = document.getElementById("mock-timer-readout");
      if (el) el.textContent = formatTime(mockSecondsLeft);
      if (mockSecondsLeft === 0 && !mockSubmitted) {
        submitTimedSession(container);
      }
    }, 1000);
  }

  function submitTimedSession(container) {
    clearMockTimer();
    mockSubmitted = true;
    const Store = window.GeoApp.Store;
    mockQueue.forEach(q => {
      const pick = mockAnswers[q.id];
      const ok = pick === q.ans;
      Store.recordQuizAnswer(q, ok, ok ? "" : "Confused Opposite Concept");
    });
    renderPractice(container);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getMcqList() {
    const all = window.GeoApp.MCQS || [];
    const state = window.GeoApp.Store.getState();
    if (mcqFilter === "day") {
      if (state.activeDay === 9) return all;
      const dayQs = all.filter(q => q.day === state.activeDay);
      // Interleave up to 2 previously missed questions!
      const missedPrev = all.filter(q => q.day < state.activeDay && state.quizResults[q.id] && !state.quizResults[q.id].correct).slice(0, 2);
      return missedPrev.concat(dayQs);
    }
    if (mcqFilter === "u1") return all.filter(q => q.unit === 1);
    if (mcqFilter === "u2") return all.filter(q => q.unit === 2);
    if (mcqFilter === "missed") return all.filter(q => state.quizResults[q.id] && !state.quizResults[q.id].correct);
    return all;
  }

  function renderPractice(container, opts) {
    const Store = window.GeoApp.Store;
    const state = Store.getState();

    if (opts && opts.mode) {
      clearMockTimer();
      mode = opts.mode;
      if (opts.filterDay) { mcqFilter = "day"; mcqIdx = 0; mcqAnswered = null; }
      if (mode === "retake" || mode === "mock") {
        startTimedSession(mode, container);
      }
    }

    const header = `
      <div class="section-header">
        <div>
          <div class="section-kicker">Active Retrieval &amp; Exam Precision</div>
          <h2 class="section-title">Precision Practice &amp; Mock Exams</h2>
        </div>
        <div class="segmented">
          <button class="seg-btn ${mode==='mcq'?'active':''}" data-pmode="mcq">MCQs (48)</button>
          <button class="seg-btn ${mode==='cloze'?'active':''}" data-pmode="cloze">Exact Cloze (3)</button>
          <button class="seg-btn ${mode==='retake'?'active':''}" data-pmode="retake">Unit 1 Retake</button>
          <button class="seg-btn ${mode==='mock'?'active':''}" data-pmode="mock">Day 9 Full Mock</button>
        </div>
      </div>
    `;

    let body = "";

    if (mode === "mcq") {
      const list = getMcqList();
      if (mcqIdx >= list.length) mcqIdx = 0;
      const q = list[mcqIdx];
      const letters = ["A", "B", "C", "D"];
      const res = q ? state.quizResults[q.id] : null;
      const activeErrTag = (res && res.lastErrorTag) || "Confused Opposite Concept";

      body = `
        <div class="card">
          <div class="flex-between mb-2">
            <div class="flex-wrap">
              <button class="btn btn-sm ${mcqFilter==='day'?'btn-primary':'btn-outline'}" data-mf="day">Day ${state.activeDay} + Interleaved</button>
              <button class="btn btn-sm ${mcqFilter==='missed'?'btn-accent':'btn-outline'}" data-mf="missed">Redo Missed</button>
              <button class="btn btn-sm ${mcqFilter==='u1'?'btn-primary':'btn-outline'}" data-mf="u1">Unit 1 (28)</button>
              <button class="btn btn-sm ${mcqFilter==='u2'?'btn-primary':'btn-outline'}" data-mf="u2">Unit 2 (20)</button>
              <button class="btn btn-sm ${mcqFilter==='all'?'btn-primary':'btn-outline'}" data-mf="all">All 48</button>
            </div>
            <span class="mono text-muted">${list.length ? (mcqIdx + 1) + " / " + list.length : "0 / 0"}</span>
          </div>

          ${q ? `
            <div class="flex-wrap mb-1">
              <span class="pill pill-navy">Unit ${q.unit} · Day ${q.day}</span>
              ${res && res.correct ? '<span class="pill pill-teal">✓ Previously Correct</span>' : ''}
            </div>
            <h3 style="font-size:1.18rem; line-height:1.4; margin:10px 0 14px;">${escapeHtml(q.q)}</h3>
            <div class="option-list">
              ${q.options.map((op, i) => {
                let cls = "option-btn";
                if (mcqAnswered !== null) {
                  if (i === q.ans) cls += " correct";
                  else if (i === mcqAnswered && i !== q.ans) cls += " wrong";
                }
                return `
                  <button class="${cls}" data-ans="${i}" ${mcqAnswered !== null ? 'disabled' : ''}>
                    <span class="option-letter">${letters[i]}</span>
                    <span>${escapeHtml(op)}</span>
                  </button>`;
              }).join("")}
            </div>

            ${mcqAnswered !== null ? `
              <div style="padding:15px 17px; border-radius:12px; background:${mcqAnswered===q.ans ? 'var(--accent-teal-soft)' : 'var(--accent-danger-soft)'};">
                <strong>${mcqAnswered===q.ans ? '✓ Correct!' : '✕ Not quite — inspect the explanation:'}</strong>
                <div class="mt-1 text-sm">${escapeHtml(q.exp)}</div>
                ${mcqAnswered !== q.ans ? `
                  <div class="mt-2" style="padding-top:10px; border-top:1px solid rgba(184,50,50,0.2);">
                    <div style="font-size:0.78rem; font-weight:700; color:#7A1C1C;">Tag why you missed this (improves your Diagnostic Report):</div>
                    <div class="error-tag-bar">
                      ${Store.ERROR_TAGS.map(tag => `
                        <button class="err-chip ${activeErrTag===tag?'selected':''}" data-errtag="${escapeHtml(tag)}">${escapeHtml(tag)}</button>
                      `).join("")}
                    </div>
                  </div>
                ` : ""}
              </div>
            ` : ""}

            <div class="flex-between mt-3" style="border-top:1px solid var(--border-light); padding-top:14px;">
              <button class="btn btn-sm btn-ghost" id="mcq-prev">← Prev</button>
              <button class="btn btn-sm btn-outline" id="btn-mark-drill">✓ Mark Day ${state.activeDay} Practice Complete</button>
              <button class="btn btn-sm btn-primary" id="mcq-next">Next Question →</button>
            </div>
          ` : `
            <div style="text-align:center; padding:32px;">
              <h3>🎉 Zero missed MCQs in this filter!</h3>
              <p class="text-muted">Try the Exact Cloze passages or jump to the Timed Mock Exam.</p>
              <button class="btn btn-primary mt-1" data-mf="all">Practice All 48 MCQs</button>
            </div>
          `}
        </div>
      `;
    } else if (mode === "cloze") {
      const clozes = window.GeoApp.CLOZES || [];
      const c = clozes[clozeIdx] || clozes[0];
      const savedScore = state.clozeScores[c.id];
      const totalBlanks = c.segments.filter(s => s.blank !== undefined).length;
      let curCorrect = 0;

      const passageHtml = c.segments.map(seg => {
        if (seg.text) return escapeHtml(seg.text);
        const key = c.id + "_" + seg.blank;
        const val = clozeSelections[key] || "";
        let cls = "cloze-select";
        if (clozeChecked) {
          if (val === seg.ans) { cls += " correct"; curCorrect++; }
          else cls += " wrong";
        }
        return `
          <select class="${cls}" data-cloze-key="${key}">
            <option value="">[ choose term ]</option>
            ${seg.options.map(op => `<option value="${escapeHtml(op)}" ${val===op?'selected':''}>${escapeHtml(op)}</option>`).join("")}
          </select>
        `;
      }).join("");

      body = `
        <div class="card">
          <div class="flex-between mb-2">
            <div class="flex-wrap">
              ${clozes.map((cl, idx) => `
                <button class="btn btn-sm ${idx===clozeIdx?'btn-primary':'btn-outline'}" data-cidx="${idx}">${idx+1}. ${escapeHtml(cl.title.split("·")[1] || cl.title)}</button>
              `).join("")}
            </div>
            ${savedScore ? `<span class="pill pill-teal mono">Best: ${savedScore.best}/${savedScore.total}</span>` : ""}
          </div>

          <div class="pill pill-sienna mb-1">${escapeHtml(c.badge)}</div>
          <h3 style="margin:4px 0 14px;">${escapeHtml(c.title)}</h3>

          <div style="background:#FDFCF9; border:1.5px solid var(--border-strong); border-radius:14px; padding:22px 24px; font-size:1.05rem; line-height:2.1;">
            ${passageHtml}
          </div>

          <div class="flex-between mt-2">
            <div class="flex-wrap">
              <button class="btn btn-primary" id="btn-check-cloze">Check Exact Terms</button>
              <button class="btn btn-outline" id="btn-reset-cloze">Reset</button>
            </div>
            ${clozeChecked ? `
              <span class="pill ${curCorrect===totalBlanks?'pill-teal':'pill-sienna'} mono" style="font-size:0.9rem; padding:6px 14px;">
                Score: ${curCorrect} / ${totalBlanks} ${curCorrect===totalBlanks ? '· Full Marks!' : '· Check red blanks'}
              </span>
            ` : ""}
          </div>
          ${clozeChecked && curCorrect < totalBlanks ? `
            <div class="trap-callout mt-2">
              <strong>Correct sequence:</strong> ${c.segments.filter(s => s.blank !== undefined).map((s, idx) => `(${idx+1}) <strong>${escapeHtml(s.ans)}</strong>`).join(" · ")}
            </div>
          ` : ""}
        </div>
      `;
    } else {
      // Timed Unit 1 Retake or Day 9 Full 2-Unit Mock
      const isRetake = mode === "retake";
      if (!mockQueue.length) startTimedSession(mode, container);

      const answeredCount = Object.keys(mockAnswers).length;
      let score = 0;
      if (mockSubmitted) {
        mockQueue.forEach(q => { if (mockAnswers[q.id] === q.ans) score++; });
      }
      const pct = mockQueue.length ? Math.round((score / mockQueue.length) * 100) : 0;

      body = `
        <div class="card">
          <div class="flex-between mb-2">
            <div>
              <div class="section-kicker">${isRetake ? "Beat the Baseline · Unit 1 Mastery Check" : "Day 9 Final Readiness Assessment"}</div>
              <h3 style="margin:0;">${isRetake ? "Meteorology Assessment Retake (12 Core Qs)" : "Full 2-Unit Mixed Mock Exam (20 Qs)"}</h3>
            </div>
            <div class="flex-wrap">
              <span class="pill ${mockSecondsLeft < 180 ? 'pill-danger' : 'pill-navy'} mono" style="font-size:0.95rem; padding:6px 14px;">
                ⏱ <span id="mock-timer-readout">${formatTime(mockSecondsLeft)}</span>
              </span>
              <button class="btn btn-sm btn-outline" id="btn-restart-mock">New Paper</button>
            </div>
          </div>

          ${mockSubmitted ? `
            <div style="background:${pct >= 80 ? 'var(--accent-teal-soft)' : 'var(--accent-gold-soft)'}; border:2px solid ${pct >= 80 ? 'var(--accent-teal)' : 'var(--accent-gold)'}; border-radius:14px; padding:18px 20px; margin-bottom:18px;">
              <div class="flex-between">
                <div>
                  <h3 style="margin:0 0 4px;">Final Score: ${score} / ${mockQueue.length} (${pct}%)</h3>
                  <div class="text-sm">${pct >= 85 ? "🏆 Outstanding mastery! Ready for top-band Geography exams." : pct >= 70 ? "👍 Solid progress! Review any red questions below and drill their key terms." : "📌 Keep building momentum—inspect each explanation below and redo weak terms."}</div>
                </div>
                ${isRetake ? `<button class="btn btn-primary" id="btn-jump-gh">Also Complete Part 2 Writing &amp; Cloze →</button>` : ""}
              </div>
            </div>
          ` : `
            <p class="text-sm text-muted mb-2">Answer all ${mockQueue.length} questions under timed conditions (${answeredCount}/${mockQueue.length} answered), then submit for instant marking &amp; mistake logging.</p>
          `}

          ${mockQueue.map((q, idx) => {
            const pick = mockAnswers[q.id];
            return `
              <div style="border:1px solid var(--border-light); border-radius:12px; padding:15px 17px; margin-bottom:12px; background:#FDFCF9;">
                <div class="flex-between mb-1">
                  <strong style="color:var(--bg-navy);">Q${idx + 1}. ${escapeHtml(q.q)}</strong>
                  <span class="pill pill-navy" style="font-size:0.7rem;">Unit ${q.unit}</span>
                </div>
                <div class="option-list" style="margin:8px 0 4px;">
                  ${q.options.map((op, i) => {
                    let cls = "option-btn";
                    if (!mockSubmitted && pick === i) cls += " active";
                    if (mockSubmitted) {
                      if (i === q.ans) cls += " correct";
                      else if (i === pick && i !== q.ans) cls += " wrong";
                    }
                    const selStyle = (!mockSubmitted && pick === i) ? "border-color:var(--bg-navy); background:var(--bg-navy-soft); font-weight:700;" : "";
                    return `<button class="${cls}" style="min-height:40px; padding:8px 12px; font-size:0.88rem; ${selStyle}" data-mq="${q.id}" data-mi="${i}" ${mockSubmitted ? 'disabled' : ''}>${escapeHtml(op)}</button>`;
                  }).join("")}
                </div>
                ${mockSubmitted ? `<div class="text-sm mt-1" style="color:${pick===q.ans?'var(--accent-teal)':'var(--accent-danger)'};"><strong>${pick===q.ans?'✓':'✕'}</strong> ${escapeHtml(q.exp)}</div>` : ""}
              </div>
            `;
          }).join("")}

          ${!mockSubmitted ? `
            <div style="text-align:center; margin-top:16px;">
              <button class="btn btn-teal" id="btn-submit-mock" style="min-width:260px;">Submit &amp; Mark Exam (${answeredCount}/${mockQueue.length})</button>
            </div>
          ` : ""}
        </div>
      `;
    }

    container.innerHTML = header + body;

    // Mode tabs
    container.querySelectorAll("[data-pmode]").forEach(b => {
      b.addEventListener("click", () => {
        clearMockTimer();
        mode = b.getAttribute("data-pmode");
        if (mode === "retake" || mode === "mock") startTimedSession(mode, container);
        renderPractice(container);
      });
    });

    // MCQ bindings
    container.querySelectorAll("[data-mf]").forEach(b => {
      b.addEventListener("click", () => {
        mcqFilter = b.getAttribute("data-mf");
        mcqIdx = 0;
        mcqAnswered = null;
        renderPractice(container);
      });
    });
    container.querySelectorAll("[data-ans]").forEach(b => {
      b.addEventListener("click", () => {
        const list = getMcqList();
        const q = list[mcqIdx];
        if (!q) return;
        const pick = Number(b.getAttribute("data-ans"));
        mcqAnswered = pick;
        Store.recordQuizAnswer(q, pick === q.ans, pick === q.ans ? "" : "Confused Opposite Concept");
        renderPractice(container);
      });
    });
    container.querySelectorAll("[data-errtag]").forEach(b => {
      b.addEventListener("click", () => {
        const list = getMcqList();
        const q = list[mcqIdx];
        if (!q) return;
        const tag = b.getAttribute("data-errtag");
        state.quizResults[q.id].lastErrorTag = tag;
        Store.updateMistakeTag("mcq:" + q.id, tag);
        Store.toast("Tagged mistake as: " + tag);
        renderPractice(container);
      });
    });
    const mPrev = document.getElementById("mcq-prev");
    if (mPrev) mPrev.addEventListener("click", () => {
      const len = Math.max(1, getMcqList().length);
      mcqIdx = (mcqIdx - 1 + len) % len;
      mcqAnswered = null;
      renderPractice(container);
    });
    const mNext = document.getElementById("mcq-next");
    if (mNext) mNext.addEventListener("click", () => {
      const len = Math.max(1, getMcqList().length);
      mcqIdx = (mcqIdx + 1) % len;
      mcqAnswered = null;
      renderPractice(container);
    });
    const markDrill = document.getElementById("btn-mark-drill");
    if (markDrill) markDrill.addEventListener("click", () => {
      Store.setDayStep(state.activeDay, "drill", true);
      Store.toast("Day " + state.activeDay + " Practice block marked complete!");
    });

    // Cloze bindings
    container.querySelectorAll("[data-cidx]").forEach(b => {
      b.addEventListener("click", () => {
        clozeIdx = Number(b.getAttribute("data-cidx"));
        clozeChecked = false;
        renderPractice(container);
      });
    });
    container.querySelectorAll("[data-cloze-key]").forEach(sel => {
      sel.addEventListener("change", () => {
        clozeSelections[sel.getAttribute("data-cloze-key")] = sel.value;
        clozeChecked = false;
      });
    });
    const checkCloze = document.getElementById("btn-check-cloze");
    if (checkCloze) checkCloze.addEventListener("click", () => {
      const c = window.GeoApp.CLOZES[clozeIdx];
      let hits = 0;
      const blanks = c.segments.filter(s => s.blank !== undefined);
      blanks.forEach(s => {
        if (clozeSelections[c.id + "_" + s.blank] === s.ans) hits++;
      });
      clozeChecked = true;
      const prev = state.clozeScores[c.id];
      if (!prev || hits >= prev.best) {
        state.clozeScores[c.id] = { best: hits, total: blanks.length };
        Store.saveState();
      }
      if (hits < blanks.length) {
        Store.logMistake("cloze:" + c.id, "Precision Cloze", c.title, c.unit === 1 ? "climate_change" : "dtm_pyramids", "Missing Key Term");
      } else {
        Store.resolveMistake("cloze:" + c.id);
      }
      renderPractice(container);
    });
    const resetCloze = document.getElementById("btn-reset-cloze");
    if (resetCloze) resetCloze.addEventListener("click", () => {
      const c = window.GeoApp.CLOZES[clozeIdx];
      c.segments.forEach(s => { if (s.blank !== undefined) delete clozeSelections[c.id + "_" + s.blank]; });
      clozeChecked = false;
      renderPractice(container);
    });

    // Timed mock bindings
    container.querySelectorAll("[data-mq]").forEach(b => {
      b.addEventListener("click", () => {
        mockAnswers[b.getAttribute("data-mq")] = Number(b.getAttribute("data-mi"));
        renderPractice(container);
      });
    });
    const subMock = document.getElementById("btn-submit-mock");
    if (subMock) subMock.addEventListener("click", () => submitTimedSession(container));
    const reMock = document.getElementById("btn-restart-mock");
    if (reMock) reMock.addEventListener("click", () => {
      startTimedSession(mode, container);
      renderPractice(container);
    });
    const jumpGh = document.getElementById("btn-jump-gh");
    if (jumpGh) jumpGh.addEventListener("click", () => {
      clearMockTimer();
      window.GeoApp.navigate("writing", { promptId: "w_uk_climate_4m" });
    });
  }

  window.GeoApp.Views = window.GeoApp.Views || {};
  window.GeoApp.Views.renderPractice = renderPractice;
  window.GeoApp.clearPracticeTimer = clearMockTimer;
})();
