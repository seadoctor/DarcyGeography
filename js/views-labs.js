(function () {
  window.GeoApp = window.GeoApp || {};

  let activeLab = "rainfall_pressure";
  let rainMode = "relief";
  let pressMode = "high";
  let gacBand = "0";
  let ukAirMassId = "tm";
  let cityId = "london";
  let cityQuizPicked = {};
  let dtmStageSel = 2;
  let pyramidKey = "uk";
  let africaFilter = "All";
  let aidFilter = "All";

  function escapeHtml(s) {
    return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }

  const GAC_DETAILS = {
    "0": {
      title: "0° Equator · Low Pressure Belt (Hadley Cell Rising)",
      air: "Intense, concentrated solar radiation heats Earth's surface → warm, moist air RISES rapidly.",
      weather: "As air rises, it cools and condenses into towering clouds → heavy daily convectional rainfall.",
      biome: "Tropical Rainforests (e.g. Amazon Basin, Congo Basin, Singapore — 2,150 mm/yr, 26–28°C)."
    },
    "30": {
      title: "30° N & S · Subtropical High Pressure Belt (Hadley Cell Sinking)",
      air: "Air from the top of the Hadley Cell travels poleward, cools, and SINKS back to Earth's surface.",
      weather: "Sinking air warms and dries out, preventing condensation → cloudless skies and extreme aridity.",
      biome: "Hot Deserts (e.g. Sahara, Arabian Desert, Cairo — only 25 mm/yr!)."
    },
    "60": {
      title: "60° N & S · Subpolar Low Pressure Belt (Ferrel & Polar Cells Meet)",
      air: "Warm mid-latitude air from the Ferrel Cell ('the cog') collides with cold Polar air and is forced to RISE.",
      weather: "Rising air cools and condenses along weather fronts → frequent depressions, wind, and frontal rain.",
      biome: "Temperate Forests & Wet Maritime Climates (e.g. the UK at ~52–58°N!)."
    },
    "90": {
      title: "90° N & S · Polar High Pressure Belt (Polar Cell Sinking)",
      air: "Frigid, dense air SINKS at the North and South Poles and flows outwards towards 60°.",
      weather: "Because air is sinking, very few clouds form → extremely low precipitation (Polar Deserts).",
      biome: "Polar Ice Sheets & Tundra (e.g. Scott Base Antarctica — only 201 mm/yr, avg −17°C)."
    }
  };

  function renderLabs(container, opts) {
    const Store = window.GeoApp.Store;
    const state = Store.getState();
    const dayObj = (window.GeoApp.SYLLABUS || []).find(d => d.day === state.activeDay) || window.GeoApp.SYLLABUS[0];
    if (!state.parentFreeMode && dayObj && dayObj.labId) {
      activeLab = dayObj.labId;
    } else if (opts && opts.labId) {
      activeLab = opts.labId;
    }
    const LABS = window.GeoApp.LABS;
    const SVGs = window.GeoApp.SVGs;

    const tabs = [
      { id: "rainfall_pressure", label: "1. Rain & Pressure" },
      { id: "uk_climate", label: "2. UK Air Masses" },
      { id: "circulation", label: "3. Global Cells" },
      { id: "climate_graphs", label: "4. Climate Graphs" },
      { id: "dtm_lab", label: "5. DTM 15-Country Lab" },
      { id: "pyramids_africa", label: "6. Pyramids & Africa" },
      { id: "aid_cases", label: "7. Aid Case Matrix" }
    ];

    let body = "";

    if (activeLab === "rainfall_pressure") {
      const rainNotes = {
        relief: "<strong>4-Step Exam Chain:</strong> (1) Moist Atlantic air hits western mountains → (2) Forced to <strong>rise</strong> → (3) <strong>Cools &amp; condenses</strong> into clouds and rains on the windward slope → (4) Drier air sinks down the eastern leeward slope creating a <strong>rain shadow</strong>.",
        convectional: "<strong>4-Step Exam Chain:</strong> (1) Intense Sun heats the ground → (2) Ground warms air directly above → (3) Warm air <strong>rises rapidly</strong> → (4) <strong>Cools &amp; condenses</strong> into towering storm clouds (common at the Equator &amp; hot UK summer afternoons).",
        frontal: "<strong>4-Step Exam Chain:</strong> (1) A warm air mass meets a cold air mass at a <strong>weather front</strong> → (2) Lighter warm air is forced to <strong>rise over</strong> denser cold air → (3) Warm air <strong>cools &amp; condenses</strong> → (4) Prolonged bands of cloud &amp; rain sweep across the UK."
      };
      body = `
        <div class="card">
          <div class="flex-between mb-2">
            <div>
              <div class="section-kicker">Unit 1 · Lesson 2</div>
              <h3 style="margin:0;">Interactive Rainfall Mechanisms</h3>
            </div>
            <div class="segmented">
              <button class="seg-btn ${rainMode==='relief'?'active':''}" data-rm="relief">Relief (Orographic)</button>
              <button class="seg-btn ${rainMode==='convectional'?'active':''}" data-rm="convectional">Convectional</button>
              <button class="seg-btn ${rainMode==='frontal'?'active':''}" data-rm="frontal">Frontal</button>
            </div>
          </div>
          <div class="svg-stage">${SVGs.renderRainfallSVG(rainMode)}</div>
          <div class="mt-2" style="background:var(--bg-navy-soft); padding:13px 16px; border-radius:11px; font-size:0.92rem;">
            ${rainNotes[rainMode]}
          </div>
        </div>

        <div class="card">
          <div class="flex-between mb-2">
            <div>
              <div class="section-kicker">Unit 1 · Lessons 3 &amp; 4–5</div>
              <h3 style="margin:0;">Air Pressure &amp; Anticyclone Season Contrast</h3>
            </div>
            <div class="segmented">
              <button class="seg-btn ${pressMode==='high'?'active':''}" data-pm="high">High Pressure (Anticyclone)</button>
              <button class="seg-btn ${pressMode==='low'?'active':''}" data-pm="low">Low Pressure (Depression)</button>
            </div>
          </div>
          <div class="svg-stage">${SVGs.renderPressureSVG(pressMode)}</div>
          <div class="data-table-wrap mt-2">
            <table class="data-table">
              <thead><tr><th>Feature</th><th>Summer Anticyclone (High)</th><th>Winter Anticyclone (High)</th></tr></thead>
              <tbody>
                <tr><td><strong>Temperature</strong></td><td>Hot sunny days (heatwaves), cool nights</td><td>Cold crisp days, freezing nights (rapid heat loss)</td></tr>
                <tr><td><strong>Cloud &amp; Wind</strong></td><td>Clear skies, light winds</td><td>Clear skies (or persistent stratocumulus), light winds</td></tr>
                <tr><td><strong>Precipitation / Hazards</strong></td><td>Mostly dry; morning <strong>dew</strong>; high pollen &amp; poor urban air quality; occasional afternoon convectional thunderstorms</td><td>Dry; ground <strong>frost</strong> as vapour freezes; thick <strong>fog</strong> lingering well into morning</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (activeLab === "uk_climate") {
      const sel = LABS.ukAirMasses.find(a => a.id === ukAirMassId) || LABS.ukAirMasses[4];
      body = `
        <div class="card">
          <div class="section-kicker">Unit 1 · Lesson 7</div>
          <h3 style="margin-bottom:6px;">UK 4-Quadrant Climate &amp; 5 Air Masses Explorer</h3>
          <p class="text-sm text-muted mb-2">Tap any air mass arrow or label on the map to inspect its source region and weather impact on Britain.</p>
          <div class="grid-2" style="align-items:start;">
            <div class="svg-stage">${SVGs.renderUKMapSVG(ukAirMassId)}</div>
            <div>
              <div style="border:2px solid ${sel.color}; border-radius:14px; padding:18px; background:#FFFFFF;">
                <div class="pill" style="background:${sel.color}; color:#FFF; margin-bottom:8px;">From ${escapeHtml(sel.dir)}</div>
                <h3 style="margin:0 0 6px; color:${sel.color};">${escapeHtml(sel.name)}</h3>
                <p class="text-sm mb-1"><strong>Origin:</strong> ${escapeHtml(sel.origin)}</p>
                <p class="text-sm mb-1"><strong>UK Weather Impact:</strong> ${escapeHtml(sel.weather)}</p>
              </div>
              <div class="mt-2" style="background:var(--bg-subtle); padding:14px 16px; border-radius:12px; font-size:0.86rem;">
                <strong>Quick Decode Rule:</strong><br>
                • <strong>Maritime</strong> (over sea) = <strong>WET / MOIST</strong><br>
                • <strong>Continental</strong> (over land) = <strong>DRY</strong><br>
                • <strong>Tropical</strong> (south) = <strong>WARM/HOT</strong> · <strong>Polar/Arctic</strong> (north) = <strong>COLD</strong>
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (activeLab === "circulation") {
      const info = GAC_DETAILS[gacBand] || GAC_DETAILS["0"];
      body = `
        <div class="card">
          <div class="section-kicker">Unit 1 · Global Atmospheric Circulation</div>
          <h3 style="margin-bottom:6px;">Three-Cell Engine &amp; Latitude Biomes</h3>
          <p class="text-sm text-muted mb-2">Tap any latitude band (0°, 30°N, 60°N, 90°N) on the right side of the diagram to inspect the exact exam explanation chain.</p>
          <div class="svg-stage">${SVGs.renderGACSVG(gacBand)}</div>
          <div class="mt-2" style="background:#FDFCF9; border:1.5px solid var(--bg-navy); border-radius:14px; padding:16px 20px;">
            <h3 style="font-size:1.12rem; margin-bottom:8px;">${escapeHtml(info.title)}</h3>
            <p class="text-sm mb-1"><strong>Air Movement:</strong> ${escapeHtml(info.air)}</p>
            <p class="text-sm mb-1"><strong>Weather Process:</strong> ${escapeHtml(info.weather)}</p>
            <p class="text-sm" style="margin:0;"><strong>Resulting Biome / Climate Zone:</strong> ${escapeHtml(info.biome)}</p>
          </div>
          <div class="grid-2 mt-2">
            <div style="background:var(--accent-gold-soft); padding:13px 16px; border-radius:12px; font-size:0.86rem;">
              <strong>🌀 Coriolis Effect &amp; Trade Winds:</strong> Earth's rotation deflects surface winds (blowing High 30° → Low 0°) to the <em>right</em> in the NH and <em>left</em> in the SH, creating steady Trade Winds.
            </div>
            <div style="background:var(--accent-teal-soft); padding:13px 16px; border-radius:12px; font-size:0.86rem;">
              <strong>☀️ ITCZ Seasonal Shift:</strong> Because Earth is tilted, peak solar insolation shifts north (~25°N in July) and south (~20°S in January), shifting equatorial wet/dry seasons.
            </div>
          </div>
        </div>
      `;
    } else if (activeLab === "climate_graphs") {
      const city = LABS.climateCities.find(c => c.id === cityId) || LABS.climateCities[0];
      const picked = cityQuizPicked[city.id];
      body = `
        <div class="card">
          <div class="flex-between mb-2">
            <div>
              <div class="section-kicker">Unit 1 · Lessons 6 &amp; 8 · Real Digital Atlas Data</div>
              <h3 style="margin:0;">Interactive 3-Axis Climate Graph Explorer</h3>
            </div>
            <div class="flex-wrap">
              ${LABS.climateCities.map(c => `
                <button class="btn btn-sm ${c.id===cityId?'btn-primary':'btn-outline'}" data-city="${c.id}">${escapeHtml(c.name.split(",")[0])}</button>
              `).join("")}
            </div>
          </div>

          <div class="svg-stage">${SVGs.renderClimateGraphSVG(city)}</div>

          <div class="grid-2 mt-2">
            <div style="background:var(--bg-subtle); padding:15px 17px; border-radius:12px;">
              <span class="pill pill-navy mb-1">${escapeHtml(city.zone)}</span>
              <span class="pill pill-gold mb-1">${escapeHtml(city.hemisphere)} Hemisphere</span>
              <p class="text-sm" style="margin:6px 0 0;">${escapeHtml(city.summary)}</p>
            </div>
            <div style="background:#FFFFFF; border:1.5px solid var(--border-strong); padding:15px 17px; border-radius:12px;">
              <div class="section-kicker" style="margin-bottom:4px;">Graph-Reading Quick Check</div>
              <strong style="font-size:0.93rem;">${escapeHtml(city.quiz.q)}</strong>
              <div class="option-list" style="margin:10px 0 6px;">
                ${city.quiz.options.map((op, idx) => {
                  let cls = "option-btn";
                  if (picked !== undefined) {
                    if (idx === city.quiz.ans) cls += " correct";
                    else if (idx === picked && idx !== city.quiz.ans) cls += " wrong";
                  }
                  return `<button class="${cls}" style="padding:8px 12px; min-height:38px; font-size:0.86rem;" data-cq="${idx}" ${picked !== undefined ? 'disabled' : ''}>${escapeHtml(op)}</button>`;
                }).join("")}
              </div>
              ${picked !== undefined ? `<div class="text-sm" style="color:${picked===city.quiz.ans?'var(--accent-teal)':'var(--accent-danger)'};"><strong>${picked===city.quiz.ans?'✓ Correct!':'✕ Review:'}</strong> ${escapeHtml(city.quiz.exp)}</div>` : ""}
            </div>
          </div>
        </div>
      `;
    } else if (activeLab === "dtm_lab") {
      const stInfo = LABS.dtmStages.find(s => s.stage === dtmStageSel) || LABS.dtmStages[1];
      const saved = state.dtmAnswers || {};
      const stageCounts = {1:0, 2:0, 3:0, 4:0, 5:0};
      let totalCorrect = 0;
      LABS.dtmCountries.forEach(c => {
        const a = saved[String(c.id)];
        if (a && a.checked && a.ok) totalCorrect++;
        stageCounts[c.stage[0]]++;
      });

      body = `
        <div class="card">
          <div class="section-kicker">Unit 2 · Lesson 5 · Interactive Model</div>
          <h3 style="margin-bottom:6px;">Demographic Transition Model (Tap Stages 1–5)</h3>
          <div class="svg-stage">${SVGs.renderDTMSVG(dtmStageSel)}</div>
          <div class="mt-2" style="background:var(--accent-gold-soft); border-left:4px solid var(--accent-gold); padding:13px 16px; border-radius:0 12px 12px 0;">
            <strong>${escapeHtml(stInfo.name)}</strong> · BR: <code>${escapeHtml(stInfo.br)}</code> · DR: <code>${escapeHtml(stInfo.dr)}</code> · NI: <code>${escapeHtml(stInfo.ni)}</code>
            <div class="text-sm mt-1">${escapeHtml(stInfo.why)}</div>
          </div>
        </div>

        <div class="card">
          <div class="flex-between mb-2">
            <div>
              <div class="section-kicker">Exact Lesson 5 Worksheet · Auto-Graded</div>
              <h3 style="margin:0;">15-Country Natural Increase (BR − DR) &amp; DTM Stage Lab</h3>
            </div>
            <div class="flex-wrap">
              <span class="pill pill-teal mono">${totalCorrect} / 15 Verified</span>
              <button class="btn btn-sm btn-primary" id="btn-check-dtm">Check All 15</button>
              <button class="btn btn-sm btn-outline" id="btn-fill-dtm" ${(state.dtmCheckedOnce || state.parentFreeMode) ? "" : "disabled title=\"Try at least 8 rows and click Check All 15 first\""}>${(state.dtmCheckedOnce || state.parentFreeMode) ? "Show Answers" : "🔒 Check First"}</button>
            </div>
          </div>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Country</th><th>Region</th><th>Income</th><th>BR</th><th>DR</th><th>Natural Increase (BR − DR)</th><th>DTM Stage (1–5)</th>
                </tr>
              </thead>
              <tbody>
                ${LABS.dtmCountries.map(c => {
                  const a = saved[String(c.id)] || {};
                  const niCls = a.checked ? (a.niOk ? "input-ok" : "input-bad") : "";
                  const stCls = a.checked ? (a.stOk ? "input-ok" : "input-bad") : "";
                  return `
                    <tr>
                      <td><strong>${c.id}. ${escapeHtml(c.name)}</strong></td>
                      <td>${escapeHtml(c.region)}</td>
                      <td><span class="pill pill-navy" style="font-size:0.7rem;">${escapeHtml(c.income)}</span></td>
                      <td class="mono">${c.br}</td>
                      <td class="mono">${c.dr}</td>
                      <td><input type="text" inputmode="text" class="table-input ${niCls}" data-dtm-ni="${c.id}" value="${escapeHtml(a.ni ?? "")}" placeholder="e.g. -4"></td>
                      <td>
                        <select class="table-select ${stCls}" data-dtm-st="${c.id}">
                          <option value="">Stage…</option>
                          ${[1,2,3,4,5].map(n => `<option value="${n}" ${String(a.stage)===String(n)?'selected':''}>Stage ${n}</option>`).join("")}
                        </select>
                      </td>
                    </tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>
          <div class="trap-callout mt-2">
            <strong>💡 Lesson 5 Paradox Challenge:</strong> Why is the UK's death rate (10) higher than Nepal's or Cambodia's (6), despite far better healthcare?
            <span class="text-sm">Because the UK is in Stage 4 with an <strong>ageing population</strong> (high proportion of elderly people naturally dying), whereas Nepal &amp; Cambodia have much younger populations!</span>
          </div>
        </div>
      `;
    } else if (activeLab === "pyramids_africa") {
      const pNotes = {
        ethiopia: "<strong>Wide Base</strong> → High birth rate (high infant mortality / limited contraception). <strong>Narrow Tip</strong> → Lower life expectancy (only ~0.1% aged 85+). Youthful population entering workforce soon.",
        uk: "<strong>Contracting Base</strong> (0–4 narrower than 30–34) → Falling birth rates. <strong>Wide Middle</strong> → Large economically active workforce (15–64). <strong>Growing Top</strong> → High life expectancy (~81) &amp; ageing population.",
        japan: "<strong>Very Narrow Base</strong> → Very low birth rate (6‰, Stage 5). <strong>Broad Top</strong> → Extremely high life expectancy (~5.31% aged 85+ vs 0.1% in Ethiopia). Shrinking workforce must support many retirees."
      };
      const factors = LABS.africaFactors.filter(f => africaFilter === "All" || f.type === africaFilter);
      body = `
        <div class="card">
          <div class="flex-between mb-2">
            <div>
              <div class="section-kicker">Unit 2 · Lesson 6</div>
              <h3 style="margin:0;">Population Pyramids Comparator</h3>
            </div>
            <div class="segmented">
              <button class="seg-btn ${pyramidKey==='ethiopia'?'active':''}" data-pyr="ethiopia">Ethiopia (Stage 2/3)</button>
              <button class="seg-btn ${pyramidKey==='uk'?'active':''}" data-pyr="uk">UK 2024 (Stage 4)</button>
              <button class="seg-btn ${pyramidKey==='japan'?'active':''}" data-pyr="japan">Japan (Stage 5)</button>
            </div>
          </div>
          <div class="svg-stage">${SVGs.renderPyramidSVG(pyramidKey)}</div>
          <div class="mt-2" style="background:var(--bg-navy-soft); padding:13px 16px; border-radius:11px; font-size:0.9rem;">
            ${pNotes[pyramidKey]}
          </div>
        </div>

        <div class="card">
          <div class="flex-between mb-2">
            <div>
              <div class="section-kicker">Unit 2 · Lessons 8 &amp; 9 · Prisoner of Geography</div>
              <h3 style="margin:0;">Why Has Africa Struggled to Develop?</h3>
            </div>
            <div class="segmented">
              <button class="seg-btn ${africaFilter==='All'?'active':''}" data-af="All">All (8)</button>
              <button class="seg-btn ${africaFilter==='Physical'?'active':''}" data-af="Physical">Physical (5)</button>
              <button class="seg-btn ${africaFilter==='Human'?'active':''}" data-af="Human">Human / Historical (3)</button>
            </div>
          </div>
          <div class="grid-2">
            ${factors.map(f => `
              <div style="border:1px solid var(--border-light); border-left:4px solid ${f.type==='Physical'?'var(--accent-teal)':'var(--accent-sienna)'}; border-radius:10px; padding:13px 15px; background:#FDFCF9;">
                <span class="pill ${f.type==='Physical'?'pill-teal':'pill-sienna'} mb-1">${f.type} Factor</span>
                <div style="font-weight:700; color:var(--bg-navy); margin-bottom:4px;">${escapeHtml(f.title)}</div>
                <div class="text-sm" style="color:var(--ink-secondary);">${escapeHtml(f.detail)}</div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    } else {
      const cases = LABS.aidCases.filter(c => aidFilter === "All" || c.type === aidFilter);
      body = `
        <div class="card">
          <div class="flex-between mb-2">
            <div>
              <div class="section-kicker">Unit 2 · Lesson 7 · Complete 8-Project Case Bank</div>
              <h3 style="margin:0;">Top-Down vs Bottom-Up Development Aid Matrix</h3>
            </div>
            <div class="segmented">
              <button class="seg-btn ${aidFilter==='All'?'active':''}" data-aid="All">All 8 Cases</button>
              <button class="seg-btn ${aidFilter==='Top-Down'?'active':''}" data-aid="Top-Down">Top-Down (4)</button>
              <button class="seg-btn ${aidFilter==='Bottom-Up'?'active':''}" data-aid="Bottom-Up">Bottom-Up (4)</button>
            </div>
          </div>
          <p class="text-sm text-muted mb-2">Examiner tip: Learn <strong>2 Top-Down</strong> + <strong>2 Bottom-Up</strong> projects with exact numbers AND their <em>Important Consideration</em> (drawback)!</p>
          <div class="grid-2">
            ${cases.map(c => `
              <div style="border:1.5px solid var(--border-light); border-radius:14px; padding:16px 18px; background:#FFFFFF; display:flex; flex-direction:column; gap:8px;">
                <div class="flex-between">
                  <span class="pill ${c.type==='Top-Down'?'pill-navy':'pill-teal'}">${escapeHtml(c.type)} Aid</span>
                  <span class="text-sm text-muted">${escapeHtml(c.location)}</span>
                </div>
                <h3 style="font-size:1.08rem; margin:2px 0 0;">${escapeHtml(c.name)}</h3>
                <div class="text-sm text-muted">${escapeHtml(c.scale)}</div>
                <ul style="margin:4px 0; padding-left:18px; font-size:0.86rem; color:var(--ink-primary);">
                  ${c.benefits.map(b => `<li style="margin-bottom:4px;">${escapeHtml(b)}</li>`).join("")}
                </ul>
                <div class="trap-callout" style="margin-top:auto; font-size:0.82rem;">
                  <strong>Important Consideration:</strong> ${escapeHtml(c.consideration)}
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    const interactions = Store.getLabInteractions(state.activeDay);
    const labDone = !!Store.getDaySteps(state.activeDay).lab;
    const canFinish = labDone || interactions >= 2 || state.parentFreeMode;
    const ribbon = window.GeoApp.renderGuidedRibbon(1, "Focused Visual Geo-Lab");
    const activeTabObj = tabs.find(t => t.id === activeLab) || tabs[0];

    container.innerHTML = `
      ${ribbon}
      <div class="section-header">
        <div>
          <div class="section-kicker">Stage 2 · Day ${state.activeDay} Assigned Interactive Lab</div>
          <h2 class="section-title">${activeTabObj.label}</h2>
        </div>
        <span class="pill ${canFinish ? 'pill-teal' : 'pill-gold'} mono">Hands-on Checks: ${Math.min(interactions, 2)} / 2</span>
      </div>
      ${state.parentFreeMode ? `
        <div class="flex-wrap mb-2">
          ${tabs.map(t => `<button class="btn btn-sm ${activeLab===t.id?'btn-primary':'btn-outline'}" data-lab="${t.id}">${t.label}</button>`).join("")}
        </div>` : ""}
      ${body}
      <div class="${canFinish ? 'handoff-banner' : 'card'}" style="${canFinish ? '' : 'border:1.5px dashed var(--border-strong);'}">
        <div>
          <h3 style="margin:0 0 4px;">${canFinish ? '✓ Ready for Stage 3: Precision Drills!' : 'Explore This Lab to Unlock Stage 3'}</h3>
          <p style="margin:0; font-size:0.9rem; ${canFinish ? '' : 'color:var(--ink-secondary);'}">
            ${canFinish
              ? `You've actively explored Day ${state.activeDay}'s visual model. Now verify your understanding on today's exam MCQs!`
              : `Tap at least 2 interactive controls, diagram zones, or Check buttons above (${interactions}/2 done) to unlock Stage 3.`}
          </p>
        </div>
        <button class="btn ${canFinish ? 'btn-gold' : 'btn-outline'}" id="btn-finish-lab-stage" ${canFinish ? '' : 'disabled'}>
          ${labDone ? 'Continue to Stage 3: Drills →' : (canFinish ? 'Complete Lab & Start Stage 3 →' : '🔒 Explore 2 Controls First')}
        </button>
      </div>
    `;

    // Bindings
    container.querySelectorAll("[data-lab]").forEach(b => {
      b.addEventListener("click", () => { activeLab = b.getAttribute("data-lab"); renderLabs(container); });
    });
    const finLab = document.getElementById("btn-finish-lab-stage");
    if (finLab) finLab.addEventListener("click", () => {
      Store.setDayStep(state.activeDay, "lab", true);
      Store.toast("Stage 2 complete — Stage 3 unlocked!");
      window.GeoApp.navigate("practice", state.activeDay === 9 ? { mode: "mock" } : { mode: "mcq", filterDay: state.activeDay });
    });

    // Track genuine interactive clicks inside the lab
    container.querySelectorAll("[data-rm],[data-pm],.uk-airmass,.gac-band,[data-city],[data-cq],.dtm-stage-col,[data-pyr],[data-af],[data-aid]").forEach(el => {
      el.addEventListener("click", () => { Store.recordLabInteraction(state.activeDay); }, true);
    });

    container.querySelectorAll("[data-rm]").forEach(b => b.addEventListener("click", () => { rainMode = b.getAttribute("data-rm"); renderLabs(container); }));
    container.querySelectorAll("[data-pm]").forEach(b => b.addEventListener("click", () => { pressMode = b.getAttribute("data-pm"); renderLabs(container); }));
    container.querySelectorAll(".uk-airmass").forEach(g => g.addEventListener("click", () => { ukAirMassId = g.getAttribute("data-am"); renderLabs(container); }));
    container.querySelectorAll(".gac-band").forEach(g => g.addEventListener("click", () => { gacBand = g.getAttribute("data-band"); renderLabs(container); }));
    container.querySelectorAll("[data-city]").forEach(b => b.addEventListener("click", () => { cityId = b.getAttribute("data-city"); renderLabs(container); }));
    container.querySelectorAll("[data-cq]").forEach(b => b.addEventListener("click", () => {
      cityQuizPicked[cityId] = Number(b.getAttribute("data-cq"));
      renderLabs(container);
    }));
    container.querySelectorAll(".dtm-stage-col").forEach(g => g.addEventListener("click", () => { dtmStageSel = Number(g.getAttribute("data-stage")); renderLabs(container); }));
    container.querySelectorAll("[data-pyr]").forEach(b => b.addEventListener("click", () => { pyramidKey = b.getAttribute("data-pyr"); renderLabs(container); }));
    container.querySelectorAll("[data-af]").forEach(b => b.addEventListener("click", () => { africaFilter = b.getAttribute("data-af"); renderLabs(container); }));
    container.querySelectorAll("[data-aid]").forEach(b => b.addEventListener("click", () => { aidFilter = b.getAttribute("data-aid"); renderLabs(container); }));

    // DTM 15-Country Checker
    const checkDtm = document.getElementById("btn-check-dtm");
    if (checkDtm) {
      checkDtm.addEventListener("click", () => {
        let score = 0;
        let attempted = 0;
        LABS.dtmCountries.forEach(c => {
          const niEl = container.querySelector(`[data-dtm-ni="${c.id}"]`);
          const stEl = container.querySelector(`[data-dtm-st="${c.id}"]`);
          if ((niEl && niEl.value.trim() !== "") || (stEl && stEl.value !== "")) attempted++;
        });
        if (!state.parentFreeMode && attempted < 8) {
          Store.toast(`Try filling at least 8 of the 15 countries first (${attempted}/8 filled)!`);
          return;
        }
        state.dtmCheckedOnce = true;
        Store.recordLabInteraction(state.activeDay);
        LABS.dtmCountries.forEach(c => {
          const niEl = container.querySelector(`[data-dtm-ni="${c.id}"]`);
          const stEl = container.querySelector(`[data-dtm-st="${c.id}"]`);
          const rawNi = niEl ? niEl.value.trim().replace("+", "") : "";
          const rawSt = stEl ? stEl.value : "";
          const niOk = rawNi !== "" && Number(rawNi) === c.ni;
          const stOk = rawSt !== "" && c.stage.includes(Number(rawSt));
          const ok = niOk && stOk;
          if (ok) score++;
          state.dtmAnswers[String(c.id)] = { ni: niEl ? niEl.value.trim() : "", stage: rawSt, checked: true, niOk, stOk, ok };
        });
        Store.saveState();
        Store.toast(`DTM Worksheet checked: ${score} / 15 fully correct!`);
        renderLabs(container);
      });
    }
    const fillDtm = document.getElementById("btn-fill-dtm");
    if (fillDtm) {
      fillDtm.addEventListener("click", () => {
        LABS.dtmCountries.forEach(c => {
          state.dtmAnswers[String(c.id)] = {
            ni: (c.ni > 0 ? "+" + c.ni : String(c.ni)),
            stage: String(c.stage[0]),
            checked: true, niOk: true, stOk: true, ok: true
          };
        });
        Store.saveState();
        Store.toast("Reference answers revealed — study the BR − DR pattern!");
        renderLabs(container);
      });
    }
  }

  window.GeoApp.Views = window.GeoApp.Views || {};
  window.GeoApp.Views.renderLabs = renderLabs;
})();
