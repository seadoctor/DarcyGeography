(function () {
  window.GeoApp = window.GeoApp || {};

  let subMode = "deck";      // "deck" | "duels" | "glossary"
  let deckFilter = "day";    // "day" | "all" | "u1" | "u2" | "weak"
  let deckIndex = 0;
  let cardFlipped = false;
  let duelIdx = 0;
  let duelStreak = 0;
  let duelAnswered = null;
  let glossaryQuery = "";
  let glossaryUnit = "all";

  function escapeHtml(s) {
    return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }

  function getFilteredTerms() {
    const terms = window.GeoApp.TERMS || [];
    const state = window.GeoApp.Store.getState();
    let list = terms.slice();

    if (deckFilter === "day") {
      const activeDay = state.activeDay;
      if (activeDay === 9) {
        list = terms.filter(t => {
          const p = state.termProgress[t.id];
          return !p || p.status !== "mastered";
        });
      } else {
        const todayTerms = terms.filter(t => t.day === activeDay);
        // Spaced Repetition interleaving: prepend up to 3 weak terms from earlier days!
        const weakPrev = terms.filter(t => {
          const p = state.termProgress[t.id];
          return t.day < activeDay && p && p.status === "weak";
        }).slice(0, 3);
        list = weakPrev.concat(todayTerms);
      }
    } else if (deckFilter === "u1") {
      list = terms.filter(t => t.unit === 1);
    } else if (deckFilter === "u2") {
      list = terms.filter(t => t.unit === 2);
    } else if (deckFilter === "weak") {
      list = terms.filter(t => {
        const p = state.termProgress[t.id];
        return !p || p.status === "weak" || p.status === "learning";
      });
    }

    // Sort weak & unseen first
    const rank = { weak: 0, new: 1, learning: 2, mastered: 3 };
    list.sort((a, b) => {
      const pa = (state.termProgress[a.id] && state.termProgress[a.id].status) || "new";
      const pb = (state.termProgress[b.id] && state.termProgress[b.id].status) || "new";
      return rank[pa] - rank[pb];
    });
    return list;
  }

  function renderTerms(container, opts) {
    const Store = window.GeoApp.Store;
    const state = Store.getState();

    if (opts && opts.filterDay) {
      subMode = "deck";
      deckFilter = opts.filterDay === "weak" ? "weak" : "day";
      deckIndex = 0;
      cardFlipped = false;
    }

    const headerHtml = `
      <div class="section-header">
        <div>
          <div class="section-kicker">Foundation Pillar · 66 Official Key Terms</div>
          <h2 class="section-title">Key Terms Vault &amp; Trap Duels</h2>
        </div>
        <div class="segmented">
          <button class="seg-btn ${subMode === 'deck' ? 'active' : ''}" data-sub="deck">Active Recall Deck</button>
          <button class="seg-btn ${subMode === 'duels' ? 'active' : ''}" data-sub="duels">⚡ Trap Duels (12)</button>
          <button class="seg-btn ${subMode === 'glossary' ? 'active' : ''}" data-sub="glossary">Atlas Glossary</button>
        </div>
      </div>
    `;

    let bodyHtml = "";

    if (subMode === "deck") {
      const deck = getFilteredTerms();
      if (deckIndex >= deck.length) deckIndex = 0;
      const cur = deck[deckIndex];
      const prog = cur ? (state.termProgress[cur.id] || { status: "new" }) : null;
      const statusBadge = prog
        ? (prog.status === "mastered" ? '<span class="pill pill-teal">✓ Mastered</span>'
          : prog.status === "weak" ? '<span class="pill pill-danger">⚡ Weak · Priority</span>'
          : prog.status === "learning" ? '<span class="pill pill-gold">In Progress</span>'
          : '<span class="pill pill-navy">New Term</span>')
        : "";

      bodyHtml = `
        <div class="card">
          <div class="flex-between mb-2">
            <div class="flex-wrap">
              <button class="btn btn-sm ${deckFilter === 'day' ? 'btn-primary' : 'btn-outline'}" data-df="day">Day ${state.activeDay} + Spaced</button>
              <button class="btn btn-sm ${deckFilter === 'weak' ? 'btn-accent' : 'btn-outline'}" data-df="weak">Unmastered Queue</button>
              <button class="btn btn-sm ${deckFilter === 'u1' ? 'btn-primary' : 'btn-outline'}" data-df="u1">Unit 1 (36)</button>
              <button class="btn btn-sm ${deckFilter === 'u2' ? 'btn-primary' : 'btn-outline'}" data-df="u2">Unit 2 (30)</button>
              <button class="btn btn-sm ${deckFilter === 'all' ? 'btn-primary' : 'btn-outline'}" data-df="all">All 66</button>
            </div>
            <span class="mono text-muted">${deck.length ? (deckIndex + 1) + " / " + deck.length : "0 / 0"}</span>
          </div>

          ${cur ? `
            <div class="flashcard-stage">
              <div class="flashcard ${cardFlipped ? 'flipped' : ''}" id="active-flashcard">
                <div class="flashcard-face">
                  <div class="flex-between">
                    <span class="pill pill-navy">Unit ${cur.unit} · Day ${cur.day}</span>
                    <div class="flex-wrap">
                      ${statusBadge}
                      <button class="btn btn-sm btn-outline" id="btn-speak-term" title="Hear British English pronunciation">🔊 Listen</button>
                    </div>
                  </div>
                  <div style="text-align:center; padding:18px 0;">
                    <div class="text-muted" style="font-size:0.8rem; text-transform:uppercase; letter-spacing:0.08em;">Can you define this term aloud before flipping?</div>
                    <div class="term-word">${escapeHtml(cur.term)}</div>
                    ${state.showCN ? `<div class="cn-hint">${escapeHtml(cur.cn)}</div>` : ""}
                  </div>
                  <div class="flex-between text-muted text-sm">
                    <span>Tap anywhere on card to flip</span>
                    <span>Active Recall Mode</span>
                  </div>
                </div>

                <div class="flashcard-face flashcard-back">
                  <div class="flex-between">
                    <strong style="color:var(--bg-navy); font-family:var(--font-serif); font-size:1.15rem;">${escapeHtml(cur.term)}</strong>
                    <button class="btn btn-sm btn-outline" id="btn-speak-back">🔊</button>
                  </div>
                  <div style="margin:10px 0;">
                    <div style="font-size:1.02rem; font-weight:600; color:var(--ink-primary); margin-bottom:10px;">${escapeHtml(cur.def)}</div>
                    <div style="font-size:0.88rem; color:var(--ink-secondary); background:var(--bg-subtle); padding:9px 12px; border-radius:9px; margin-bottom:10px;">
                      <strong>Real Example:</strong> ${escapeHtml(cur.example)}
                    </div>
                    <div class="trap-callout">
                      <strong>⚠️ Exam Trap:</strong> ${escapeHtml(cur.trap)}
                    </div>
                  </div>
                  <div class="text-muted text-sm">Rate your recall honestly below to schedule spaced review.</div>
                </div>
              </div>
            </div>

            <div class="flex-wrap" style="justify-content:center; gap:12px; margin-top:16px;">
              ${!cardFlipped ? `
                <button class="btn btn-primary" id="btn-flip-now" style="min-width:220px;">Flip to Check Definition</button>
              ` : `
                <button class="btn btn-accent" data-rate="again">✕ Needs Practice (Redo Soon)</button>
                <button class="btn btn-gold" data-rate="hard">◐ Almost There</button>
                <button class="btn btn-teal" data-rate="good">✓ Nailed It (Mastered)</button>
              `}
            </div>

            <div class="flex-between mt-3" style="border-top:1px solid var(--border-light); padding-top:14px;">
              <button class="btn btn-sm btn-ghost" id="btn-prev-card">← Previous</button>
              <button class="btn btn-sm btn-outline" id="btn-mark-warmup">✓ Mark Day ${state.activeDay} Terms Block Complete</button>
              <button class="btn btn-sm btn-ghost" id="btn-next-card">Skip →</button>
            </div>
          ` : `
            <div style="text-align:center; padding:36px 16px;">
              <h3>🎉 Every term in this queue is mastered!</h3>
              <p class="text-muted">Switch to Trap Duels or another unit to keep your recall razor sharp.</p>
              <button class="btn btn-primary mt-1" data-df="all">Review All 66 Terms</button>
            </div>
          `}
        </div>
      `;
    } else if (subMode === "duels") {
      const duels = window.GeoApp.DUELS || [];
      const d = duels[duelIdx % duels.length];
      bodyHtml = `
        <div class="card">
          <div class="flex-between mb-2">
            <div>
              <span class="pill pill-sienna">Examiner Confusable-Pair Drill</span>
              <span class="pill pill-navy">Unit ${d.unit}</span>
            </div>
            <div class="flex-wrap">
              <span class="pill pill-teal mono">Streak: ${duelStreak}</span>
              <span class="mono text-muted">${(duelIdx % duels.length) + 1} / ${duels.length}</span>
            </div>
          </div>

          <h3 style="font-size:1.25rem; margin:14px 0 8px;">Which exact term matches this description?</h3>
          <div style="background:var(--bg-subtle); padding:18px 20px; border-radius:14px; font-size:1.05rem; font-weight:500; color:var(--bg-navy); border-left:4px solid var(--bg-navy);">
            "${escapeHtml(d.prompt)}"
          </div>

          <div class="grid-2 mt-2">
            ${d.pair.map((label, idx) => {
              let cls = "option-btn";
              if (duelAnswered !== null) {
                if (idx === d.ans) cls += " correct";
                else if (idx === duelAnswered && idx !== d.ans) cls += " wrong";
              }
              return `
                <button class="${cls}" style="justify-content:center; text-align:center; min-height:76px; font-weight:700; font-size:1.04rem;" data-duel-pick="${idx}" ${duelAnswered !== null ? 'disabled' : ''}>
                  ${escapeHtml(label)}
                </button>`;
            }).join("")}
          </div>

          ${duelAnswered !== null ? `
            <div class="mt-2" style="padding:14px 16px; border-radius:12px; background:${duelAnswered === d.ans ? 'var(--accent-teal-soft)' : 'var(--accent-danger-soft)'};">
              <strong>${duelAnswered === d.ans ? '✓ Spot-on precision!' : '✕ Watch that exam trap!'}</strong>
              <div class="mt-1">${escapeHtml(d.why)}</div>
            </div>
            <div class="mt-2" style="text-align:right;">
              <button class="btn btn-primary" id="btn-next-duel">Next Confusable Pair →</button>
            </div>
          ` : ""}
        </div>
      `;
    } else {
      const terms = (window.GeoApp.TERMS || []).filter(t => {
        const matchUnit = glossaryUnit === "all" || String(t.unit) === glossaryUnit;
        const q = glossaryQuery.trim().toLowerCase();
        const matchQ = !q || t.term.toLowerCase().includes(q) || t.def.toLowerCase().includes(q) || t.cn.toLowerCase().includes(q);
        return matchUnit && matchQ;
      });

      bodyHtml = `
        <div class="card">
          <div class="flex-between mb-2">
            <input type="search" id="glossary-search" value="${escapeHtml(glossaryQuery)}" placeholder="Search terms, definitions, or 中文…" style="flex:1; min-width:220px; min-height:42px; padding:8px 14px; border:1.5px solid var(--border-strong); border-radius:10px; font-size:0.94rem;">
            <div class="flex-wrap">
              <button class="btn btn-sm ${glossaryUnit==='all'?'btn-primary':'btn-outline'}" data-gu="all">All (${(window.GeoApp.TERMS||[]).length})</button>
              <button class="btn btn-sm ${glossaryUnit==='1'?'btn-primary':'btn-outline'}" data-gu="1">Unit 1</button>
              <button class="btn btn-sm ${glossaryUnit==='2'?'btn-primary':'btn-outline'}" data-gu="2">Unit 2</button>
            </div>
          </div>

          <div class="grid-2">
            ${terms.map(t => {
              const p = state.termProgress[t.id];
              const st = p ? p.status : "new";
              const dot = st === "mastered" ? "pill-teal" : st === "weak" ? "pill-danger" : st === "learning" ? "pill-gold" : "pill-navy";
              return `
                <div style="border:1px solid var(--border-light); border-radius:12px; padding:14px 16px; background:#FDFCF9;">
                  <div class="flex-between mb-1">
                    <strong style="color:var(--bg-navy); font-family:var(--font-serif); font-size:1.05rem;">${escapeHtml(t.term)}</strong>
                    <div class="flex-wrap" style="gap:6px;">
                      <span class="pill ${dot}" style="font-size:0.7rem;">${st}</span>
                      <button class="btn btn-sm btn-ghost" data-speak="${escapeHtml(t.term)}" style="min-height:28px; padding:2px 7px;">🔊</button>
                    </div>
                  </div>
                  ${state.showCN ? `<div style="font-size:0.8rem; color:#8F610C; margin-bottom:6px;">${escapeHtml(t.cn)}</div>` : ""}
                  <div class="text-sm" style="color:var(--ink-primary); margin-bottom:8px;">${escapeHtml(t.def)}</div>
                  <div class="trap-callout" style="font-size:0.8rem; padding:7px 10px;">⚠️ ${escapeHtml(t.trap)}</div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `;
    }

    container.innerHTML = headerHtml + bodyHtml;

    // Sub-tab switching
    container.querySelectorAll("[data-sub]").forEach(b => {
      b.addEventListener("click", () => {
        subMode = b.getAttribute("data-sub");
        renderTerms(container);
      });
    });

    // Deck filters
    container.querySelectorAll("[data-df]").forEach(b => {
      b.addEventListener("click", () => {
        deckFilter = b.getAttribute("data-df");
        deckIndex = 0;
        cardFlipped = false;
        renderTerms(container);
      });
    });

    // Flashcard events
    const fc = document.getElementById("active-flashcard");
    if (fc) {
      fc.addEventListener("click", e => {
        if (e.target.closest("button")) return;
        cardFlipped = !cardFlipped;
        renderTerms(container);
      });
    }
    const flipNow = document.getElementById("btn-flip-now");
    if (flipNow) {
      flipNow.addEventListener("click", () => {
        cardFlipped = true;
        renderTerms(container);
      });
    }
    const deck = getFilteredTerms();
    const cur = deck[deckIndex];
    ["btn-speak-term", "btn-speak-back"].forEach(id => {
      const b = document.getElementById(id);
      if (b && cur) b.addEventListener("click", e => { e.stopPropagation(); Store.speak(cur.term); });
    });

    container.querySelectorAll("[data-rate]").forEach(b => {
      b.addEventListener("click", () => {
        if (!cur) return;
        const q = b.getAttribute("data-rate");
        Store.recordTermReview(cur.id, q);
        cardFlipped = false;
        if (q === "again") {
          Store.toast("Added to Weak Queue for spaced review");
          deckIndex = (deckIndex + 1) % Math.max(1, getFilteredTerms().length);
        } else {
          deckIndex = (deckIndex + 1) % Math.max(1, getFilteredTerms().length);
        }
        renderTerms(container);
      });
    });

    const prevB = document.getElementById("btn-prev-card");
    if (prevB) prevB.addEventListener("click", () => {
      cardFlipped = false;
      deckIndex = (deckIndex - 1 + deck.length) % Math.max(1, deck.length);
      renderTerms(container);
    });
    const nextB = document.getElementById("btn-next-card");
    if (nextB) nextB.addEventListener("click", () => {
      cardFlipped = false;
      deckIndex = (deckIndex + 1) % Math.max(1, deck.length);
      renderTerms(container);
    });
    const markWarm = document.getElementById("btn-mark-warmup");
    if (markWarm) markWarm.addEventListener("click", () => {
      Store.setDayStep(state.activeDay, "warmup", true);
      Store.toast("Day " + state.activeDay + " Key Terms block marked complete!");
    });

    // Duels bindings
    container.querySelectorAll("[data-duel-pick]").forEach(b => {
      b.addEventListener("click", () => {
        const pick = Number(b.getAttribute("data-duel-pick"));
        const d = window.GeoApp.DUELS[duelIdx % window.GeoApp.DUELS.length];
        duelAnswered = pick;
        if (pick === d.ans) {
          duelStreak += 1;
          Store.resolveMistake("duel:" + d.id);
        } else {
          duelStreak = 0;
          Store.logMistake("duel:" + d.id, "Trap Duel", d.pair.join(" vs "), d.unit === 1 ? "climate_change" : "dev_aid", "Confused Opposite Concept");
        }
        renderTerms(container);
      });
    });
    const nextDuel = document.getElementById("btn-next-duel");
    if (nextDuel) nextDuel.addEventListener("click", () => {
      duelIdx += 1;
      duelAnswered = null;
      renderTerms(container);
    });

    // Glossary bindings
    const gs = document.getElementById("glossary-search");
    if (gs) {
      gs.addEventListener("input", () => {
        glossaryQuery = gs.value;
        const pos = gs.selectionStart;
        renderTerms(container);
        const gs2 = document.getElementById("glossary-search");
        if (gs2) { gs2.focus(); gs2.setSelectionRange(pos, pos); }
      });
    }
    container.querySelectorAll("[data-gu]").forEach(b => {
      b.addEventListener("click", () => {
        glossaryUnit = b.getAttribute("data-gu");
        renderTerms(container);
      });
    });
    container.querySelectorAll("[data-speak]").forEach(b => {
      b.addEventListener("click", () => Store.speak(b.getAttribute("data-speak")));
    });
  }

  window.GeoApp.Views = window.GeoApp.Views || {};
  window.GeoApp.Views.renderTerms = renderTerms;
})();
