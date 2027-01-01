(function () {
  window.GeoApp = window.GeoApp || {};
  const STORAGE_KEY = "terraatlas_ks3_geo_v1";

  const ERROR_TAGS = [
    "Missing Key Term",
    "Confused Opposite Concept",
    "Incomplete Causal Chain",
    "Misread Graph / Data",
    "Missing Named Example"
  ];

  const STAGE_KEYS = ["warmup", "lab", "drill", "writing"];
  const STAGE_VIEWS = ["terms", "labs", "practice", "writing"];
  const STAGE_LABELS = ["Key Terms", "Visual Lab", "Precision Drills", "Exam Writing"];

  function defaultTelemetry() {
    return {
      appSwitches: 0,
      awaySeconds: 0,
      pasteAttempts: 0,
      fastCards: 0,
      scaffoldsUsed: 0,
      modelsViewed: 0,
      migratedLegacyFocus: false
    };
  }

  function createDefaultState() {
    return {
      version: 1,
      activeDay: 1,
      streakDays: 1,
      lastActiveDate: new Date().toISOString().slice(0, 10),
      daySteps: {},
      termProgress: {},
      quizResults: {},
      clozeScores: {},
      dtmAnswers: {},
      writingDrafts: {},
      labInteractions: {},
      dtmCheckedOnce: false,
      mockSubmittedDays: {},
      duelCorrectCount: 0,
      parentFreeMode: false,
      focusTelemetry: defaultTelemetry(),
      mistakeLog: []
    };
  }

  function migrateFocus(merged, parsed) {
    merged.focusTelemetry = Object.assign(defaultTelemetry(), (parsed && parsed.focusTelemetry) || {});
    if (parsed && parsed.focusStats && !merged.focusTelemetry.migratedLegacyFocus) {
      const fs = parsed.focusStats;
      merged.focusTelemetry.appSwitches += Number(fs.appSwitches || 0);
      merged.focusTelemetry.awaySeconds += Number(fs.awaySeconds || 0);
      merged.focusTelemetry.pasteAttempts += Number(fs.pasteAttempts || 0);
      merged.focusTelemetry.fastCards += Number(fs.fastCards || 0);
      merged.focusTelemetry.migratedLegacyFocus = true;
    }
    return merged;
  }

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      return migrateFocus(Object.assign(createDefaultState(), parsed), parsed);
    } catch (e) {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      const today = new Date().toISOString().slice(0, 10);
      if (state.lastActiveDate !== today) {
        const prev = new Date(state.lastActiveDate);
        const curr = new Date(today);
        const diff = Math.round((curr - prev) / 86400000);
        if (diff === 1) state.streakDays = (state.streakDays || 1) + 1;
        else if (diff > 1) state.streakDays = 1;
        state.lastActiveDate = today;
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
    if (window.GeoApp.updateGlobalChrome) window.GeoApp.updateGlobalChrome();
  }

  function getState() { return state; }

  function recordFocusSwitch(awaySec) {
    if (!state.focusTelemetry) state.focusTelemetry = defaultTelemetry();
    state.focusTelemetry.appSwitches = (state.focusTelemetry.appSwitches || 0) + 1;
    state.focusTelemetry.awaySeconds = (state.focusTelemetry.awaySeconds || 0) + Math.max(0, Math.round(awaySec || 0));
    saveState();
  }

  function recordPasteAttempt() {
    if (!state.focusTelemetry) state.focusTelemetry = defaultTelemetry();
    state.focusTelemetry.pasteAttempts = (state.focusTelemetry.pasteAttempts || 0) + 1;
    saveState();
  }

  function recordFastCard() {
    if (!state.focusTelemetry) state.focusTelemetry = defaultTelemetry();
    state.focusTelemetry.fastCards = (state.focusTelemetry.fastCards || 0) + 1;
    saveState();
  }

  function recordScaffoldUse(promptId) {
    if (!state.focusTelemetry) state.focusTelemetry = defaultTelemetry();
    const d = state.writingDrafts[promptId] || { text: "", score: 0, max: 4 };
    if (!d.usedScaffold) {
      d.usedScaffold = true;
      state.writingDrafts[promptId] = d;
      state.focusTelemetry.scaffoldsUsed = (state.focusTelemetry.scaffoldsUsed || 0) + 1;
      saveState();
    }
  }

  function recordModelUse(promptId) {
    if (!state.focusTelemetry) state.focusTelemetry = defaultTelemetry();
    const d = state.writingDrafts[promptId] || { text: "", score: 0, max: 4 };
    if (!d.usedModel) {
      d.usedModel = true;
      state.writingDrafts[promptId] = d;
      state.focusTelemetry.modelsViewed = (state.focusTelemetry.modelsViewed || 0) + 1;
      saveState();
    }
  }

  function getDaySteps(day) {
    const k = String(day);
    const raw = state.daySteps[k] || { warmup: false, lab: false, drill: false, writing: false };
    const syllabus = window.GeoApp.SYLLABUS || [];
    const dayObj = syllabus.find(d => d.day === Number(day));
    const terms = (window.GeoApp.TERMS || []).filter(t => t.day === Number(day));
    const mcqs = (window.GeoApp.MCQS || []).filter(q => q.day === Number(day));

    let warmup = !!raw.warmup;
    if (!warmup) {
      if (terms.length > 0) {
        warmup = terms.every(t => state.termProgress[t.id] && state.termProgress[t.id].status === "mastered");
      } else {
        const allTerms = window.GeoApp.TERMS || [];
        const allMastered = allTerms.length > 0 && allTerms.every(t => state.termProgress[t.id] && state.termProgress[t.id].status === "mastered");
        warmup = allMastered || (state.duelCorrectCount || 0) >= 3;
      }
    }

    const lab = !!raw.lab;

    let drill = !!raw.drill;
    if (!drill) {
      if (mcqs.length > 0) {
        drill = mcqs.every(q => state.quizResults[q.id] && state.quizResults[q.id].correct);
      } else {
        drill = !!(state.mockSubmittedDays && state.mockSubmittedDays[k]);
      }
    }

    let writing = !!raw.writing;
    if (!writing && dayObj && dayObj.writingIds && Number(day) < syllabus.length) {
      writing = dayObj.writingIds.some(wid => {
        const d = state.writingDrafts[wid];
        return d && d.max && (d.score / d.max) >= 0.75;
      });
    }

    return { warmup, lab, drill, writing };
  }

  function setDayStep(day, stepKey, val) {
    const k = String(day);
    if (!state.daySteps[k]) state.daySteps[k] = { warmup: false, lab: false, drill: false, writing: false };
    state.daySteps[k][stepKey] = !!val;
    saveState();
  }

  function isDayComplete(day) {
    const s = getDaySteps(day);
    return !!(s.warmup && s.lab && s.drill && s.writing);
  }

  function getHighestUnlockedDay() {
    const syllabus = window.GeoApp.SYLLABUS || [];
    if (state.parentFreeMode) return syllabus.length || 9;
    let highest = 1;
    for (let i = 0; i < syllabus.length; i++) {
      const d = syllabus[i].day;
      if (isDayComplete(d)) highest = Math.min(syllabus.length, d + 1);
      else { highest = d; break; }
    }
    return highest;
  }

  function isDayUnlocked(day) { return state.parentFreeMode || Number(day) <= getHighestUnlockedDay(); }

  function isStageUnlocked(day, stageKey) {
    if (state.parentFreeMode) return true;
    if (!isDayUnlocked(day)) return false;
    const idx = STAGE_KEYS.indexOf(stageKey);
    if (idx <= 0) return true;
    return !!getDaySteps(day)[STAGE_KEYS[idx - 1]];
  }

  function isViewUnlocked(viewName) {
    if (state.parentFreeMode) return true;
    if (viewName === "dashboard" || viewName === "analytics") return true;
    const idx = STAGE_VIEWS.indexOf(viewName);
    if (idx < 0) return true;
    return isStageUnlocked(state.activeDay, STAGE_KEYS[idx]);
  }

  function getNextStageForDay(day) {
    const steps = getDaySteps(day);
    for (let i = 0; i < STAGE_KEYS.length; i++) {
      if (!steps[STAGE_KEYS[i]]) return { index: i, key: STAGE_KEYS[i], view: STAGE_VIEWS[i], label: STAGE_LABELS[i] };
    }
    return null;
  }

  function recordLabInteraction(day) {
    const k = String(day);
    if (!state.labInteractions) state.labInteractions = {};
    state.labInteractions[k] = (state.labInteractions[k] || 0) + 1;
    saveState();
    return state.labInteractions[k];
  }

  function getLabInteractions(day) { return (state.labInteractions && state.labInteractions[String(day)]) || 0; }

  function setParentFreeMode(val) {
    state.parentFreeMode = !!val;
    if (!state.parentFreeMode) {
      const hi = getHighestUnlockedDay();
      if (state.activeDay > hi) state.activeDay = hi;
    }
    saveState();
  }

  function ensureActiveDayValid() {
    const hi = getHighestUnlockedDay();
    if (!state.parentFreeMode && state.activeDay > hi) { state.activeDay = hi; saveState(); }
  }

  function recordTermReview(termId, quality, elapsedMs) {
    const cur = state.termProgress[termId] || { status: "new", hits: 0, misses: 0, lastSeen: 0 };
    cur.lastSeen = Date.now();
    if (quality === "good" && typeof elapsedMs === "number" && elapsedMs < 7000) {
      recordFastCard();
    }
    if (quality === "again") {
      cur.misses += 1; cur.status = "weak";
      const termObj = (window.GeoApp.TERMS || []).find(t => t.id === termId);
      if (termObj) logMistake("term:" + termId, "Key Term", termObj.term, termObj.topic, "Missing Key Term");
    } else if (quality === "hard") {
      cur.hits += 1; cur.status = "learning";
    } else if (quality === "good") {
      cur.hits += 1; cur.status = "mastered";
      resolveMistake("term:" + termId);
    }
    state.termProgress[termId] = cur;
    if (getDaySteps(state.activeDay).warmup) setDayStep(state.activeDay, "warmup", true);
    else saveState();
  }

  function recordQuizAnswer(qObj, isCorrect, errorTag, elapsedMs) {
    const cur = state.quizResults[qObj.id] || { correct: false, attempts: 0, lastErrorTag: "" };
    cur.attempts += 1;
    cur.correct = isCorrect;
    if (typeof elapsedMs === "number") cur.lastSec = Math.round(elapsedMs / 1000);
    if (!isCorrect) {
      cur.lastErrorTag = errorTag || "Confused Opposite Concept";
      logMistake("mcq:" + qObj.id, "Quiz MCQ", qObj.q.slice(0, 72) + "…", qObj.topic, cur.lastErrorTag);
    } else {
      resolveMistake("mcq:" + qObj.id);
    }
    state.quizResults[qObj.id] = cur;
    if (getDaySteps(state.activeDay).drill) setDayStep(state.activeDay, "drill", true);
    else saveState();
  }

  function updateMistakeTag(mistakeId, newTag) {
    const item = state.mistakeLog.find(m => m.id === mistakeId);
    if (item) { item.errorTag = newTag; saveState(); }
  }

  function logMistake(id, source, title, topic, errorTag) {
    const idx = state.mistakeLog.findIndex(m => m.id === id);
    const entry = { id, source, title, topic: topic || "general", errorTag: errorTag || "Missing Key Term", ts: Date.now(), resolved: false };
    if (idx >= 0) state.mistakeLog[idx] = Object.assign(state.mistakeLog[idx], entry, { resolved: false });
    else state.mistakeLog.unshift(entry);
    saveState();
  }

  function resolveMistake(id) {
    const item = state.mistakeLog.find(m => m.id === id);
    if (item) { item.resolved = true; saveState(); }
  }

  function getOverallReadiness() {
    const terms = window.GeoApp.TERMS || [];
    const mcqs = window.GeoApp.MCQS || [];
    const writing = window.GeoApp.WRITING || [];

    let termMastered = 0, termLearning = 0;
    terms.forEach(t => {
      const p = state.termProgress[t.id];
      if (p && p.status === "mastered") termMastered++;
      else if (p && p.status === "learning") termLearning++;
    });

    let mcqCorrect = 0, mcqAttempted = 0;
    mcqs.forEach(q => {
      const r = state.quizResults[q.id];
      if (r && r.attempts > 0) mcqAttempted++;
      if (r && r.correct) mcqCorrect++;
    });

    let writingDone = 0, independentEssays = 0;
    writing.forEach(w => {
      const d = state.writingDrafts[w.id];
      if (d && d.max && (d.score / d.max) >= 0.75) {
        writingDone++;
        if (!d.usedScaffold && !d.usedModel) independentEssays++;
      }
    });

    const termScore = terms.length ? ((termMastered + termLearning * 0.5) / terms.length) : 0;
    const mcqScore = mcqs.length ? (mcqCorrect / mcqs.length) : 0;
    const writeScore = writing.length ? (writingDone / writing.length) : 0;
    const pct = Math.round((termScore * 0.45 + mcqScore * 0.35 + writeScore * 0.20) * 100);

    return {
      pct,
      termMastered, termTotal: terms.length,
      mcqCorrect, mcqAttempted, mcqTotal: mcqs.length,
      writingDone, independentEssays, writingTotal: writing.length,
      unresolvedMistakes: state.mistakeLog.filter(m => !m.resolved).length
    };
  }

  function getTopicBreakdown() {
    const topics = window.GeoApp.TOPICS || [];
    const terms = window.GeoApp.TERMS || [];
    const mcqs = window.GeoApp.MCQS || [];
    return topics.map(tp => {
      const tList = terms.filter(t => t.topic === tp.key);
      const qList = mcqs.filter(q => q.topic === tp.key);
      let tHits = 0;
      tList.forEach(t => {
        const p = state.termProgress[t.id];
        if (p && p.status === "mastered") tHits += 1;
        else if (p && p.status === "learning") tHits += 0.5;
      });
      let qHits = 0;
      qList.forEach(q => { if (state.quizResults[q.id] && state.quizResults[q.id].correct) qHits += 1; });
      const total = tList.length + qList.length;
      const pct = total ? Math.round(((tHits + qHits) / total) * 100) : 0;
      return Object.assign({}, tp, { pct, tDone: Math.round(tHits), tTotal: tList.length, qDone: qHits, qTotal: qList.length });
    });
  }

  function exportJSON() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "terraatlas-progress-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function importJSON(rawText) {
    const parsed = JSON.parse(rawText);
    if (!parsed || typeof parsed !== "object") throw new Error("Invalid backup file");
    state = migrateFocus(Object.assign(createDefaultState(), parsed), parsed);
    ensureActiveDayValid();
    saveState();
  }

  function resetProgress() { state = createDefaultState(); saveState(); }

  function generateParentReportText() {
    const r = getOverallReadiness();
    const breakdown = getTopicBreakdown();
    const activeMistakes = state.mistakeLog.filter(m => !m.resolved);
    const tagCounts = {};
    activeMistakes.forEach(m => { tagCounts[m.errorTag] = (tagCounts[m.errorTag] || 0) + 1; });
    const completedDays = (window.GeoApp.SYLLABUS || []).filter(d => isDayComplete(d.day)).map(d => "Day " + d.day);
    const hiDay = getHighestUnlockedDay();
    const curSteps = getDaySteps(state.activeDay);
    const curDone = STAGE_KEYS.filter(k => curSteps[k]).length;
    const ft = state.focusTelemetry || defaultTelemetry();

    let lines = [
      "=== TerraAtlas · Year 8 Geography Revision Summary ===",
      "Date: " + new Date().toISOString().slice(0, 10) + " | Active Streak: " + state.streakDays + " day(s)",
      "Overall Readiness: " + r.pct + "% | Current Unlocked Day: Day " + hiDay + " (Day " + state.activeDay + ": " + curDone + "/4 stages done)",
      "• Key Terms Mastered: " + r.termMastered + " / " + r.termTotal,
      "• Precision MCQs Correct: " + r.mcqCorrect + " / " + r.mcqTotal + " (" + r.mcqAttempted + " attempted)",
      "• 4–6 Mark Exam Essays Completed (≥75% criteria): " + r.writingDone + " / " + r.writingTotal + " (" + r.independentEssays + " independent w/o scaffold)",
      "• Closed-Book Focus: " + (ft.appSwitches || 0) + " app switch(es) (" + (ft.awaySeconds || 0) + "s away) | Paste blocked: " + (ft.pasteAttempts || 0) + " | Fast cards (<7s): " + (ft.fastCards || 0) + " | Scaffolds opened: " + (ft.scaffoldsUsed || 0),
      "• Completed Days: " + (completedDays.length ? completedDays.join(", ") : "None yet (working on Day " + state.activeDay + ")"),
      "",
      "--- Topic-by-Topic Mastery ---"
    ];
    breakdown.forEach(b => {
      lines.push("• [" + b.unit + "] " + b.label + ": " + b.pct + "% (Terms " + b.tDone + "/" + b.tTotal + ", MCQs " + b.qDone + "/" + b.qTotal + ")");
    });
    lines.push("");
    lines.push("--- Active Error Pattern Diagnosis (" + activeMistakes.length + " open items) ---");
    if (r.mcqAttempted === 0) {
      lines.push("• No MCQ drills attempted yet — complete Stage 3 Precision Drills to reveal real gaps!");
    } else if (activeMistakes.length === 0 && r.pct < 75) {
      lines.push("• No unresolved errors so far — continue working through upcoming days & writing prompts.");
    } else if (activeMistakes.length === 0) {
      lines.push("• Zero unresolved mistakes — ready for timed mock!");
    } else {
      Object.keys(tagCounts).forEach(k => lines.push("• " + k + ": " + tagCounts[k]));
      lines.push("Top 5 items to review next:");
      activeMistakes.slice(0, 5).forEach((m, i) => lines.push("  " + (i + 1) + ". [" + m.errorTag + "] " + m.title));
    }
    return lines.join("\n");
  }

  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-GB"; u.rate = 0.94;
      const gb = window.speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith("en-gb"));
      if (gb) u.voice = gb;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function toast(msg) {
    const el = document.getElementById("app-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
  }

  window.GeoApp.Store = {
    ERROR_TAGS, STAGE_KEYS, STAGE_VIEWS, STAGE_LABELS,
    getState, saveState, setDayStep, getDaySteps, isDayComplete,
    getHighestUnlockedDay, isDayUnlocked, isStageUnlocked, isViewUnlocked, getNextStageForDay,
    recordLabInteraction, getLabInteractions, setParentFreeMode, ensureActiveDayValid,
    recordFocusSwitch, recordPasteAttempt, recordFastCard, recordScaffoldUse, recordModelUse,
    recordTermReview, recordQuizAnswer, updateMistakeTag, logMistake, resolveMistake,
    getOverallReadiness, getTopicBreakdown, exportJSON, importJSON, resetProgress,
    generateParentReportText, speak, toast
  };
})();
