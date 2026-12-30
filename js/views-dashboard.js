(function () {
  window.GeoApp = window.GeoApp || {};
  function esc(s) { return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

  function renderDashboard(container) {
    const Store = window.GeoApp.Store;
    Store.ensureActiveDayValid();
    const state = Store.getState();
    const syllabus = window.GeoApp.SYLLABUS || [];
    const r = Store.getOverallReadiness();
    const hiDay = Store.getHighestUnlockedDay();
    const dayObj = syllabus.find(d => d.day === state.activeDay) || syllabus[0];
    const steps = Store.getDaySteps(dayObj.day);
    const doneSteps = Store.STAGE_KEYS.filter(k => steps[k]).length;
    const nextStage = Store.getNextStageForDay(dayObj.day);
    const dayDone = doneSteps === 4;
    const hasNextDay = dayObj.day < syllabus.length;

    const dayTerms = (window.GeoApp.TERMS || []).filter(t => t.day === dayObj.day);
    const dayTermsMastered = dayTerms.filter(t => state.termProgress[t.id] && state.termProgress[t.id].status === "mastered").length;
    const dayMcqs = (window.GeoApp.MCQS || []).filter(q => q.day === dayObj.day);
    const dayMcqsCorrect = dayMcqs.filter(q => state.quizResults[q.id] && state.quizResults[q.id].correct).length;
    const labCount = Store.getLabInteractions(dayObj.day);

    const stages = [
      {
        num: 1, key: "warmup", view: "terms",
        title: "Stage 1 · Active-Recall Key Terms",
        desc: dayObj.day === 9
          ? "Clear remaining weak terms or pass 3 Confusable-Pair Duels."
          : `Master all ${dayTerms.length} key terms for Day ${dayObj.day} (${dayTermsMastered}/${dayTerms.length} mastered — zero skipping!).`,
        time: "12–15 min",
        opts: { day: dayObj.day }
      },
      {
        num: 2, key: "lab", view: "labs",
        title: "Stage 2 · Focused Visual Geo-Lab",
        desc: "Explore today's assigned interactive diagram/data tool and complete at least 2 hands-on checks.",
        time: "10–12 min",
        opts: { labId: dayObj.labId }
      },
      {
        num: 3, key: "drill", view: "practice",
        title: dayObj.day === 9 ? "Stage 3 · 20-Question Timed Synthesis Mock" : "Stage 3 · Precision MCQ Verification",
        desc: dayObj.day === 9
          ? "Complete and submit the timed 20-question 2-Unit Mock Exam."
          : `Verify real understanding on Day ${dayObj.day}'s ${dayMcqs.length} exam questions (${dayMcqsCorrect}/${dayMcqs.length} correct).`,
        time: "10–15 min",
        opts: dayObj.day === 9 ? { mode: "mock" } : { mode: "mcq", filterDay: dayObj.day }
      },
      {
        num: 4, key: "writing", view: "writing",
        title: "Stage 4 · 4–6 Mark Exam Writing",
        desc: "Write a full PEE causal explanation and hit at least 75% of the mark-scheme criteria.",
        time: "12–15 min",
        opts: { promptId: dayObj.writingIds[0] }
      }
    ];

    container.innerHTML = `
      ${state.parentFreeMode ? `
        <div class="parent-banner">
          <span><strong>🔓 Parent Free-Explore Mode Active</strong> — All 9 days &amp; stages are temporarily unlocked.</span>
          <button class="btn btn-sm btn-outline" id="btn-exit-parent-mode">Return to Guided Lock</button>
        </div>` : ""}

      <!-- Compact Single-Row Journey Stepper (No Grid Distraction!) -->
      <div class="journey-strip" aria-label="9-Day Progression Path">
        ${syllabus.map((d, i) => {
          const done = Store.isDayComplete(d.day);
          const unlocked = Store.isDayUnlocked(d.day);
          const isCur = d.day === state.activeDay;
          const cls = isCur ? "current" : (done ? "done" : (unlocked ? "" : "locked"));
          const icon = done ? "✓" : (unlocked ? (isCur ? "●" : "○") : "🔒");
          return `
            <button class="journey-node ${cls}" data-jday="${d.day}">
              <span>${icon}</span><span>Day ${d.day}</span>
            </button>
            ${i < syllabus.length - 1 ? '<span class="journey-arrow">→</span>' : ''}
          `;
        }).join("")}
      </div>

      <!-- Focused Today's Mission Hero -->
      <div class="card card-hero">
        <div class="hero-grid">
          <div>
            <div class="pill pill-gold" style="margin-bottom:10px;">
              ${esc(dayObj.unit)} · Day ${dayObj.day} of ${syllabus.length}
            </div>
            <h1 style="font-size:1.88rem; margin-bottom:8px; line-height:1.18;">${esc(dayObj.title)}</h1>
            <p style="margin:0 0 18px; font-size:0.95rem;">${esc(dayObj.focus)}</p>
            <div class="flex-wrap">
              ${!dayDone ? `
                <button class="btn btn-gold" id="btn-hero-next">
                  ${doneSteps === 0 ? `Start Day ${dayObj.day} · Stage 1 →` : `Continue Stage ${nextStage.index + 1}: ${nextStage.label} →`}
                </button>
              ` : hasNextDay ? `
                <button class="btn btn-gold" id="btn-hero-nextday">🎉 Day ${dayObj.day} Complete! Unlock Day ${dayObj.day + 1} →</button>
              ` : `
                <button class="btn btn-gold" id="btn-hero-stats">🏆 Expedition Complete! View Final Report →</button>
              `}
            </div>
          </div>

          <div style="background:rgba(13,34,56,0.52); border:1px solid rgba(255,255,255,0.16); border-radius:16px; padding:18px 20px;">
            <div class="flex-between mb-1">
              <span style="font-size:0.78rem; text-transform:uppercase; letter-spacing:0.08em; color:#A8C3DA;">Day ${dayObj.day} Mission Progress</span>
              <span class="mono" style="font-size:1.35rem; font-weight:800; color:#FFE4A8;">${doneSteps} / 4</span>
            </div>
            <div class="bar-track" style="background:rgba(255,255,255,0.16); height:10px; margin-bottom:14px;">
              <div class="bar-fill" style="width:${(doneSteps/4)*100}%; background:linear-gradient(90deg,#4FD1A5,#E3A73A);"></div>
            </div>
            <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px; text-align:center;">
              <div style="background:rgba(255,255,255,0.08); padding:8px 6px; border-radius:10px;">
                <div class="mono" style="font-size:1rem; font-weight:700; color:#FFF;">${r.pct}%</div>
                <div style="font-size:0.7rem; color:#B7CCE0;">Overall</div>
              </div>
              <div style="background:rgba(255,255,255,0.08); padding:8px 6px; border-radius:10px;">
                <div class="mono" style="font-size:1rem; font-weight:700; color:#FFF;">${r.mcqCorrect}/${r.mcqTotal}</div>
                <div style="font-size:0.7rem; color:#B7CCE0;">MCQs</div>
              </div>
              <div style="background:rgba(255,255,255,0.08); padding:8px 6px; border-radius:10px;">
                <div class="mono" style="font-size:1rem; font-weight:700; color:#FFF;">${r.writingDone}/${r.writingTotal}</div>
                <div style="font-size:0.7rem; color:#B7CCE0;">Essays</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Vertical 4-Stage Sequential Pipeline -->
      <div class="card">
        <div class="flex-between mb-1">
          <div>
            <div class="section-kicker">Step-by-Step Guided Flow · Complete Each Stage in Order</div>
            <h2 class="section-title" style="font-size:1.36rem;">Day ${dayObj.day} Checklist (${esc(dayObj.lessons)})</h2>
          </div>
          <span class="pill pill-navy mono">Est. ${dayObj.estimatedMin} min</span>
        </div>

        <div class="stage-pipeline">
          ${stages.map((st, idx) => {
            const done = !!steps[st.key];
            const unlocked = Store.isStageUnlocked(dayObj.day, st.key);
            const isUpNext = !done && nextStage && nextStage.key === st.key;
            const cls = done ? "done" : (isUpNext ? "active" : (unlocked ? "" : "locked"));
            return `
              <div class="stage-card ${cls}">
                <div style="display:flex; align-items:flex-start; gap:14px; flex:1;">
                  <div class="stage-num-badge">${done ? "✓" : (unlocked ? st.num : "🔒")}</div>
                  <div>
                    <div class="flex-wrap" style="gap:8px; margin-bottom:4px;">
                      <strong style="font-size:1.03rem; color:var(--bg-navy);">${esc(st.title)}</strong>
                      <span class="pill ${done ? 'pill-teal' : (isUpNext ? 'pill-sienna' : 'pill-navy')}" style="font-size:0.7rem;">
                        ${done ? '✓ Completed' : (isUpNext ? '▶ Up Next' : (unlocked ? 'Unlocked' : `🔒 Finish Stage ${st.num - 1} First`))}
                      </span>
                      <span class="text-sm text-muted">· ${st.time}</span>
                    </div>
                    <div class="text-sm" style="color:var(--ink-secondary);">${esc(st.desc)}</div>
                  </div>
                </div>
                <div style="flex-shrink:0;">
                  ${unlocked ? `
                    <button class="btn btn-sm ${isUpNext ? 'btn-primary' : 'btn-outline'}" data-launch-stage="${idx}">
                      ${done ? 'Review Stage' : 'Start Stage →'}
                    </button>
                  ` : `
                    <button class="btn btn-sm btn-outline" disabled>🔒 Locked</button>
                  `}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      ${dayDone && hasNextDay ? `
        <div class="handoff-banner">
          <div>
            <h3>🎉 Day ${dayObj.day} Mission Complete!</h3>
            <p>All 4 stages verified. Day ${dayObj.day + 1} is now unlocked — or copy today's Parent Summary first!</p>
          </div>
          <div class="flex-wrap">
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.16); color:#FFF; border-color:rgba(255,255,255,0.35);" id="btn-daydone-stats">📋 Parent Summary</button>
            <button class="btn btn-gold" id="btn-daydone-next">Go to Day ${dayObj.day + 1} →</button>
          </div>
        </div>
      ` : ""}
    `;

    // Bind Journey Stepper
    container.querySelectorAll("[data-jday]").forEach(btn => {
      btn.addEventListener("click", () => {
        const targetDay = Number(btn.getAttribute("data-jday"));
        if (!Store.isDayUnlocked(targetDay)) {
          Store.toast(`Finish all 4 stages of Day ${hiDay} first to unlock Day ${targetDay}!`);
          return;
        }
        state.activeDay = targetDay;
        Store.saveState();
        renderDashboard(container);
      });
    });

    // Bind Stage Launch buttons
    container.querySelectorAll("[data-launch-stage]").forEach(btn => {
      btn.addEventListener("click", () => {
        const st = stages[Number(btn.getAttribute("data-launch-stage"))];
        window.GeoApp.navigate(st.view, st.opts);
      });
    });

    const hNext = document.getElementById("btn-hero-next");
    if (hNext && nextStage) {
      hNext.addEventListener("click", () => {
        const st = stages[nextStage.index];
        window.GeoApp.navigate(st.view, st.opts);
      });
    }

    function goNextDay() {
      state.activeDay = Math.min(syllabus.length, dayObj.day + 1);
      Store.saveState();
      renderDashboard(container);
    }
    const hnd = document.getElementById("btn-hero-nextday");
    if (hnd) hnd.addEventListener("click", goNextDay);
    const ddn = document.getElementById("btn-daydone-next");
    if (ddn) ddn.addEventListener("click", goNextDay);
    const hs = document.getElementById("btn-hero-stats");
    if (hs) hs.addEventListener("click", () => window.GeoApp.navigate("analytics"));
    const dds = document.getElementById("btn-daydone-stats");
    if (dds) dds.addEventListener("click", () => window.GeoApp.navigate("analytics"));
  }

  window.GeoApp.Views = window.GeoApp.Views || {};
  window.GeoApp.Views.renderDashboard = renderDashboard;
})();
