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

  function createDefaultState() {
    return {
      version: 1,
      activeDay: 1,
      showCN: true,
      streakDays: 1,
      lastActiveDate: new Date().toISOString().slice(0, 10),
      daySteps: {},          // { "1": { warmup: false, lab: false, drill: false, writing: false } }
      termProgress: {},      // { "t01": { status: "new"|"weak"|"learning"|"mastered", hits: 0, misses: 0, lastSeen: ts } }
      quizResults: {},       // { "q01": { correct: bool, attempts: n, lastErrorTag: "" } }
      clozeScores: {},       // { "c_greenhouse": { best: 4, total: 4 } }
      dtmAnswers: {},        // { "1": { ni: "0", stage: "4", checked: true, ok: true } }
      writingDrafts: {},     // { "w_uk_climate_4m": { text: "...", score: 4, max: 4, errorTag: "" } }
      mistakeLog: []         // [{ id, source, title, topic, errorTag, ts, resolved }]
    };
  }

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(createDefaultState(), parsed);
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
    } catch (e) {
      console.warn("LocalStorage save failed:", e);
    }
    if (window.GeoApp.updateGlobalChrome) {
      window.GeoApp.updateGlobalChrome();
    }
  }

  function getState() {
    return state;
  }

  function setDayStep(day, stepKey, val) {
    const k = String(day);
    if (!state.daySteps[k]) {
      state.daySteps[k] = { warmup: false, lab: false, drill: false, writing: false };
    }
    state.daySteps[k][stepKey] = !!val;
    saveState();
  }

  function getDaySteps(day) {
    return state.daySteps[String(day)] || { warmup: false, lab: false, drill: false, writing: false };
  }

  function isDayComplete(day) {
    const s = getDaySteps(day);
    return !!(s.warmup && s.lab && s.drill && s.writing);
  }

  function recordTermReview(termId, quality) {
    // quality: "again" (weak), "hard" (learning), "good" (mastered if >=2 hits or learning)
    const cur = state.termProgress[termId] || { status: "new", hits: 0, misses: 0, lastSeen: 0 };
    cur.lastSeen = Date.now();
    if (quality === "again") {
      cur.misses += 1;
      cur.status = "weak";
      const termObj = (window.GeoApp.TERMS || []).find(t => t.id === termId);
      if (termObj) {
        logMistake("term:" + termId, "Key Term", termObj.term, termObj.topic, "Missing Key Term");
      }
    } else if (quality === "hard") {
      cur.hits += 1;
      cur.status = "learning";
    } else if (quality === "good") {
      cur.hits += 1;
      cur.status = cur.hits >= 1 ? "mastered" : "learning";
      resolveMistake("term:" + termId);
    }
    state.termProgress[termId] = cur;
    saveState();
  }

  function recordQuizAnswer(qObj, isCorrect, errorTag) {
    const cur = state.quizResults[qObj.id] || { correct: false, attempts: 0, lastErrorTag: "" };
    cur.attempts += 1;
    cur.correct = isCorrect;
    if (!isCorrect) {
      cur.lastErrorTag = errorTag || "Confused Opposite Concept";
      logMistake("mcq:" + qObj.id, "Quiz MCQ", qObj.q.slice(0, 72) + "…", qObj.topic, cur.lastErrorTag);
    } else {
      resolveMistake("mcq:" + qObj.id);
    }
    state.quizResults[qObj.id] = cur;
    saveState();
  }

  function updateMistakeTag(mistakeId, newTag) {
    const item = state.mistakeLog.find(m => m.id === mistakeId);
    if (item) {
      item.errorTag = newTag;
      saveState();
    }
  }

  function logMistake(id, source, title, topic, errorTag) {
    const idx = state.mistakeLog.findIndex(m => m.id === id);
    const entry = {
      id: id,
      source: source,
      title: title,
      topic: topic || "general",
      errorTag: errorTag || "Missing Key Term",
      ts: Date.now(),
      resolved: false
    };
    if (idx >= 0) {
      state.mistakeLog[idx] = Object.assign(state.mistakeLog[idx], entry, { resolved: false });
    } else {
      state.mistakeLog.unshift(entry);
    }
    saveState();
  }

  function resolveMistake(id) {
    const item = state.mistakeLog.find(m => m.id === id);
    if (item) {
      item.resolved = true;
      saveState();
    }
  }

  function getOverallReadiness() {
    const terms = window.GeoApp.TERMS || [];
    const mcqs = window.GeoApp.MCQS || [];
    const writing = window.GeoApp.WRITING || [];

    let termMastered = 0;
    let termLearning = 0;
    terms.forEach(t => {
      const p = state.termProgress[t.id];
      if (p && p.status === "mastered") termMastered++;
      else if (p && p.status === "learning") termLearning++;
    });

    let mcqCorrect = 0;
    mcqs.forEach(q => {
      if (state.quizResults[q.id] && state.quizResults[q.id].correct) mcqCorrect++;
    });

    let writingDone = 0;
    writing.forEach(w => {
      if (state.writingDrafts[w.id] && state.writingDrafts[w.id].score >= 3) writingDone++;
    });

    const termScore = terms.length ? ((termMastered + termLearning * 0.5) / terms.length) : 0;
    const mcqScore = mcqs.length ? (mcqCorrect / mcqs.length) : 0;
    const writeScore = writing.length ? (writingDone / writing.length) : 0;
    const pct = Math.round((termScore * 0.45 + mcqScore * 0.35 + writeScore * 0.20) * 100);

    return {
      pct,
      termMastered,
      termTotal: terms.length,
      mcqCorrect,
      mcqTotal: mcqs.length,
      writingDone,
      writingTotal: writing.length,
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
      qList.forEach(q => {
        if (state.quizResults[q.id] && state.quizResults[q.id].correct) qHits += 1;
      });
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
    state = Object.assign(createDefaultState(), parsed);
    saveState();
  }

  function resetProgress() {
    state = createDefaultState();
    saveState();
  }

  function generateParentReportText() {
    const r = getOverallReadiness();
    const breakdown = getTopicBreakdown();
    const activeMistakes = state.mistakeLog.filter(m => !m.resolved);
    const tagCounts = {};
    activeMistakes.forEach(m => {
      tagCounts[m.errorTag] = (tagCounts[m.errorTag] || 0) + 1;
    });
    const completedDays = (window.GeoApp.SYLLABUS || []).filter(d => isDayComplete(d.day)).map(d => "Day " + d.day);

    let lines = [
      "=== TerraAtlas · Year 8 Geography Revision Summary ===",
      "Date: " + new Date().toISOString().slice(0, 10) + " | Active Streak: " + state.streakDays + " day(s)",
      "Overall Readiness: " + r.pct + "%",
      "• Key Terms Mastered: " + r.termMastered + " / " + r.termTotal,
      "• Precision MCQs Correct: " + r.mcqCorrect + " / " + r.mcqTotal,
      "• 4–6 Mark Exam Essays Completed (≥3/4 criteria): " + r.writingDone + " / " + r.writingTotal,
      "• Completed Days: " + (completedDays.length ? completedDays.join(", ") : "In progress (Day " + state.activeDay + ")"),
      "",
      "--- Topic-by-Topic Mastery ---"
    ];
    breakdown.forEach(b => {
      lines.push("• [" + b.unit + "] " + b.label + ": " + b.pct + "% (Terms " + b.tDone + "/" + b.tTotal + ", MCQs " + b.qDone + "/" + b.qTotal + ")");
    });
    lines.push("");
    lines.push("--- Active Error Pattern Diagnosis (" + activeMistakes.length + " open items) ---");
    if (activeMistakes.length === 0) {
      lines.push("• Zero unresolved mistakes — ready for timed mock!");
    } else {
      Object.keys(tagCounts).forEach(k => {
        lines.push("• " + k + ": " + tagCounts[k]);
      });
      lines.push("Top 5 items to review next:");
      activeMistakes.slice(0, 5).forEach((m, i) => {
        lines.push("  " + (i + 1) + ". [" + m.errorTag + "] " + m.title);
      });
    }
    return lines.join("\n");
  }

  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-GB";
      u.rate = 0.94;
      const voices = window.speechSynthesis.getVoices();
      const gb = voices.find(v => v.lang && v.lang.toLowerCase().startsWith("en-gb"));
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
    window.__toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  window.GeoApp.Store = {
    ERROR_TAGS,
    getState,
    saveState,
    setDayStep,
    getDaySteps,
    isDayComplete,
    recordTermReview,
    recordQuizAnswer,
    updateMistakeTag,
    logMistake,
    resolveMistake,
    getOverallReadiness,
    getTopicBreakdown,
    exportJSON,
    importJSON,
    resetProgress,
    generateParentReportText,
    speak,
    toast
  };
})();
