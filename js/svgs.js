(function () {
  window.GeoApp = window.GeoApp || {};

  function renderRainfallSVG(mode) {
    if (mode === "relief") {
      return `
      <svg viewBox="0 0 640 270" aria-label="Relief Rainfall Diagram">
        <rect width="640" height="270" rx="12" fill="#EEF5FA"/>
        <rect x="0" y="210" width="175" height="60" fill="#2B6CB0"/>
        <text x="85" y="246" fill="#FFFFFF" font-size="13" font-weight="700" text-anchor="middle">Warm Atlantic Ocean</text>
        <polygon points="165,215 365,62 560,215 640,215 640,270 165,270" fill="#6D7F6B"/>
        <polygon points="365,62 415,102 380,108 355,94 330,106" fill="#FFFFFF" opacity="0.9"/>
        <text x="275" y="245" fill="#FFFFFF" font-size="13" font-weight="700" text-anchor="middle">Windward Side (WET · West UK)</text>
        <text x="520" y="245" fill="#FCEEE9" font-size="13" font-weight="700" text-anchor="middle">Leeward Rain Shadow (DRY · East)</text>
        <!-- Cloud -->
        <g fill="#FFFFFF" stroke="#9CB6CA" stroke-width="2">
          <circle cx="245" cy="78" r="24"/><circle cx="278" cy="72" r="28"/><circle cx="314" cy="78" r="22"/>
          <rect x="242" y="78" width="74" height="24" stroke="none"/>
        </g>
        <!-- Rain streaks -->
        <g stroke="#2B6CB0" stroke-width="2.5" stroke-dasharray="6 5">
          <line x1="255" y1="106" x2="238" y2="165"/>
          <line x1="280" y1="106" x2="263" y2="165"/>
          <line x1="305" y1="106" x2="288" y2="155"/>
        </g>
        <!-- Rising moist arrow -->
        <path d="M 48 192 Q 165 182 238 118" fill="none" stroke="#C85A32" stroke-width="5" stroke-linecap="round"/>
        <polygon points="244,112 225,116 237,129" fill="#C85A32"/>
        <text x="115" y="155" fill="#9C3C1B" font-size="12" font-weight="700">1. Moist air forced to RISE</text>
        <text x="275" y="34" fill="#16324F" font-size="12" font-weight="700" text-anchor="middle">2. Cools &amp; CONDENSES → Clouds &amp; Rain</text>
        <!-- Descending dry arrow -->
        <path d="M 418 82 Q 492 108 552 178" fill="none" stroke="#D97706" stroke-width="5" stroke-dasharray="8 4" stroke-linecap="round"/>
        <polygon points="558,185 555,167 542,176" fill="#D97706"/>
        <text x="516" y="102" fill="#92400E" font-size="12" font-weight="700" text-anchor="middle">3. Sinks, warms &amp; dries</text>
      </svg>`;
    }
    if (mode === "convectional") {
      return `
      <svg viewBox="0 0 640 270" aria-label="Convectional Rainfall Diagram">
        <rect width="640" height="270" rx="12" fill="#FDF8EE"/>
        <circle cx="88" cy="64" r="34" fill="#F59E0B"/>
        <text x="88" y="68" fill="#FFFFFF" font-size="12" font-weight="700" text-anchor="middle">INTENSE</text>
        <text x="88" y="82" fill="#FFFFFF" font-size="11" font-weight="700" text-anchor="middle">SUN</text>
        <rect x="0" y="218" width="640" height="52" fill="#4D7C4D"/>
        <text x="320" y="249" fill="#FFFFFF" font-size="13" font-weight="700" text-anchor="middle">Heated Ground Surface (Equatorial Rainforests / Hot UK Summer Afternoons)</text>
        <!-- Sun rays -->
        <g stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="5 5">
          <line x1="120" y1="95" x2="215" y2="212"/>
          <line x1="132" y1="82" x2="265" y2="212"/>
        </g>
        <!-- Rising warm thermals -->
        <path d="M 240 210 Q 250 165 242 122" fill="none" stroke="#C85A32" stroke-width="5" stroke-linecap="round"/>
        <polygon points="242,113 233,129 251,129" fill="#C85A32"/>
        <path d="M 285 210 Q 295 165 287 122" fill="none" stroke="#C85A32" stroke-width="5" stroke-linecap="round"/>
        <polygon points="287,113 278,129 296,129" fill="#C85A32"/>
        <text x="150" y="170" fill="#9C3C1B" font-size="12" font-weight="700">1. Ground heats air</text>
        <text x="150" y="186" fill="#9C3C1B" font-size="12" font-weight="700">→ Warm air RISES fast</text>
        <!-- Tall storm cloud -->
        <g fill="#DDE8F0" stroke="#4A6B82" stroke-width="2">
          <circle cx="385" cy="76" r="28"/><circle cx="430" cy="64" r="36"/><circle cx="478" cy="78" r="28"/>
          <rect x="380" y="78" width="102" height="28" stroke="none"/>
        </g>
        <text x="430" y="24" fill="#16324F" font-size="12" font-weight="700" text-anchor="middle">2. Cools rapidly &amp; condenses → Heavy Downpours / Thunderstorms</text>
        <g stroke="#1E40AF" stroke-width="3" stroke-dasharray="7 5">
          <line x1="395" y1="112" x2="395" y2="212"/>
          <line x1="430" y1="112" x2="430" y2="212"/>
          <line x1="465" y1="112" x2="465" y2="212"/>
        </g>
      </svg>`;
    }
    return `
    <svg viewBox="0 0 640 270" aria-label="Frontal Rainfall Diagram">
      <rect width="640" height="270" rx="12" fill="#EEF4F8"/>
      <rect x="0" y="222" width="640" height="48" fill="#5D7A5B"/>
      <!-- Cold dense air wedge -->
      <polygon points="295,222 640,222 640,95" fill="#BFDBFE" opacity="0.72"/>
      <line x1="295" y1="222" x2="620" y2="100" stroke="#1E40AF" stroke-width="4" stroke-dasharray="9 6"/>
      <text x="505" y="188" fill="#1E3A8A" font-size="14" font-weight="700" text-anchor="middle">Dense COLD Air Mass</text>
      <text x="505" y="206" fill="#1E3A8A" font-size="11" text-anchor="middle">(Heavy · stays near ground)</text>
      <!-- Warm air forced up -->
      <path d="M 60 198 Q 225 190 385 95" fill="none" stroke="#C85A32" stroke-width="5.5" stroke-linecap="round"/>
      <polygon points="394,90 375,92 384,106" fill="#C85A32"/>
      <text x="150" y="160" fill="#9C3C1B" font-size="13" font-weight="700" text-anchor="middle">Lighter WARM Air Mass</text>
      <text x="150" y="177" fill="#9C3C1B" font-size="11" text-anchor="middle">(Forced to rise over cold air)</text>
      <!-- Cloud & rain along front -->
      <g fill="#FFFFFF" stroke="#64748B" stroke-width="2">
        <circle cx="385" cy="70" r="24"/><circle cx="425" cy="62" r="29"/><circle cx="468" cy="72" r="24"/>
        <rect x="382" y="72" width="88" height="24" stroke="none"/>
      </g>
      <g stroke="#2B6CB0" stroke-width="2.5" stroke-dasharray="6 5">
        <line x1="395" y1="100" x2="365" y2="215"/>
        <line x1="425" y1="100" x2="395" y2="215"/>
        <line x1="455" y1="100" x2="425" y2="215"/>
      </g>
      <text x="320" y="24" fill="#16324F" font-size="12" font-weight="700" text-anchor="middle">Weather Front = Boundary where Warm &amp; Cold Air Masses Meet (Very common in UK)</text>
    </svg>`;
  }

  function renderPressureSVG(mode) {
    const isHigh = mode === "high";
    return `
    <svg viewBox="0 0 640 250" aria-label="Air Pressure Diagram">
      <rect width="640" height="250" rx="12" fill="${isHigh ? '#FFFDF5' : '#EEF3F8'}"/>
      <rect x="0" y="206" width="640" height="44" fill="${isHigh ? '#658A5E' : '#4E6B5C'}"/>
      <!-- Left: Vertical Cross-Section -->
      <text x="175" y="26" fill="#16324F" font-size="13" font-weight="700" text-anchor="middle">${isHigh ? 'ANTICYCLONE · HIGH PRESSURE (>1013 mb)' : 'DEPRESSION · LOW PRESSURE (<1013 mb)'}</text>
      ${isHigh ? `
        <circle cx="290" cy="64" r="22" fill="#F59E0B"/>
        <path d="M 175 56 L 175 162" stroke="#1E40AF" stroke-width="6" stroke-linecap="round"/>
        <polygon points="175,172 164,154 186,154" fill="#1E40AF"/>
        <path d="M 155 190 L 85 190" stroke="#16324F" stroke-width="4" stroke-linecap="round"/>
        <polygon points="75,190 90,183 90,197" fill="#16324F"/>
        <path d="M 195 190 L 265 190" stroke="#16324F" stroke-width="4" stroke-linecap="round"/>
        <polygon points="275,190 260,183 260,197" fill="#16324F"/>
        <circle cx="175" cy="190" r="18" fill="#1E40AF"/>
        <text x="175" y="196" fill="#FFFFFF" font-size="17" font-weight="800" text-anchor="middle">H</text>
        <text x="90" y="110" fill="#1E3A8A" font-size="12" font-weight="700">Cold air SINKS</text>
        <text x="90" y="126" fill="#4A5568" font-size="11">Warms &amp; dries</text>
        <text x="90" y="142" fill="#4A5568" font-size="11">→ Clear skies!</text>
      ` : `
        <g fill="#CBD5E1" stroke="#475569" stroke-width="2">
          <circle cx="145" cy="64" r="20"/><circle cx="175" cy="56" r="25"/><circle cx="206" cy="64" r="20"/>
          <rect x="142" y="64" width="66" height="20" stroke="none"/>
        </g>
        <g stroke="#2563EB" stroke-width="2.5" stroke-dasharray="5 4">
          <line x1="150" y1="88" x2="144" y2="128"/>
          <line x1="200" y1="88" x2="206" y2="128"/>
        </g>
        <path d="M 175 170 L 175 94" stroke="#C85A32" stroke-width="6" stroke-linecap="round"/>
        <polygon points="175,84 164,102 186,102" fill="#C85A32"/>
        <path d="M 80 190 L 148 190" stroke="#16324F" stroke-width="4" stroke-linecap="round"/>
        <polygon points="156,190 141,183 141,197" fill="#16324F"/>
        <path d="M 270 190 L 202 190" stroke="#16324F" stroke-width="4" stroke-linecap="round"/>
        <polygon points="194,190 209,183 209,197" fill="#16324F"/>
        <circle cx="175" cy="190" r="18" fill="#C85A32"/>
        <text x="175" y="196" fill="#FFFFFF" font-size="17" font-weight="800" text-anchor="middle">L</text>
        <text x="86" y="136" fill="#9C3C1B" font-size="12" font-weight="700">Warm air RISES</text>
        <text x="86" y="152" fill="#4A5568" font-size="11">Cools &amp; condenses</text>
        <text x="86" y="168" fill="#4A5568" font-size="11">→ Clouds &amp; rain!</text>
      `}
      <!-- Right: Isobars View -->
      <line x1="355" y1="22" x2="355" y2="196" stroke="#CBD5E1" stroke-dasharray="4 4"/>
      <text x="498" y="26" fill="#16324F" font-size="13" font-weight="700" text-anchor="middle">Synoptic Chart Isobars</text>
      ${isHigh ? `
        <ellipse cx="498" cy="116" rx="115" ry="72" fill="none" stroke="#2B6CB0" stroke-width="2"/>
        <ellipse cx="498" cy="116" rx="70" ry="44" fill="none" stroke="#2B6CB0" stroke-width="2"/>
        <text x="498" y="122" fill="#1E40AF" font-size="18" font-weight="800" text-anchor="middle">H · 1032</text>
        <text x="562" y="92" fill="#1E40AF" font-size="11" font-weight="700">1028</text>
        <text x="605" y="76" fill="#1E40AF" font-size="11" font-weight="700">1024</text>
        <text x="498" y="232" fill="#FFFFFF" font-size="12" font-weight="700" text-anchor="middle">Widely spaced isobars → Light winds (Clockwise in NH)</text>
      ` : `
        <ellipse cx="498" cy="116" rx="108" ry="68" fill="none" stroke="#C85A32" stroke-width="2"/>
        <ellipse cx="498" cy="116" rx="84" ry="52" fill="none" stroke="#C85A32" stroke-width="2"/>
        <ellipse cx="498" cy="116" rx="60" ry="37" fill="none" stroke="#C85A32" stroke-width="2"/>
        <ellipse cx="498" cy="116" rx="38" ry="23" fill="none" stroke="#C85A32" stroke-width="2"/>
        <text x="498" y="122" fill="#B83232" font-size="16" font-weight="800" text-anchor="middle">L · 996</text>
        <text x="590" y="76" fill="#B83232" font-size="11" font-weight="700">1008</text>
        <text x="498" y="232" fill="#FFFFFF" font-size="12" font-weight="700" text-anchor="middle">Closely packed isobars → Strong winds (Anticlockwise in NH)</text>
      `}
      <text x="175" y="232" fill="#FFFFFF" font-size="12" font-weight="700" text-anchor="middle">Remember: Surface winds ALWAYS blow High → Low</text>
    </svg>`;
  }

  function renderGACSVG(activeBand) {
    const bands = [
      { id: "90", y: 42, label: "90°N · Polar High (Sinking → Cold Desert)", col: "#2B6CB0" },
      { id: "60", y: 102, label: "60°N · Temperate Low (Rising → UK Rain)", col: "#1E6B52" },
      { id: "30", y: 162, label: "30°N · Subtropical High (Sinking → Hot Deserts)", col: "#D97706" },
      { id: "0", y: 222, label: "0° · Equator Low (Rising → Tropical Rainforests)", col: "#C85A32" }
    ];
    return `
    <svg viewBox="0 0 680 300" aria-label="Global Atmospheric Circulation Diagram">
      <rect width="680" height="300" rx="12" fill="#F4F8FB"/>
      <!-- Sun rays on left -->
      <text x="48" y="135" fill="#C98E23" font-size="12" font-weight="800" text-anchor="middle">SOLAR</text>
      <text x="48" y="151" fill="#C98E23" font-size="12" font-weight="800" text-anchor="middle">INSOLATION</text>
      <g stroke="#E5B24C" stroke-width="3">
        <line x1="20" y1="215" x2="122" y2="215"/>
        <line x1="20" y1="229" x2="122" y2="229"/>
      </g>
      <text x="68" y="250" fill="#9C3C1B" font-size="10.5" font-weight="700" text-anchor="middle">Concentrated at 0°</text>
      <g stroke="#E5B24C" stroke-width="2" stroke-dasharray="5 4">
        <line x1="20" y1="45" x2="165" y2="45"/>
        <line x1="20" y1="68" x2="148" y2="68"/>
      </g>
      <text x="68" y="88" fill="#4A5568" font-size="10.5" text-anchor="middle">Spread out at 90°</text>

      <!-- Half-Earth Arc (Northern Hemisphere schematic) -->
      <path d="M 140 245 A 110 198 0 0 1 250 32 L 250 245 Z" fill="#1F4A6E" stroke="#16324F" stroke-width="2.5"/>
      <!-- Green/Tan Biome strips on Earth rim -->
      <path d="M 140 245 L 250 245 L 250 202 L 143 202 Z" fill="#1E6B52" opacity="0.88"/>
      <path d="M 148 182 L 250 182 L 250 142 L 160 142 Z" fill="#D99B4E" opacity="0.88"/>
      <path d="M 176 118 L 250 118 L 250 84 L 195 84 Z" fill="#4E8B63" opacity="0.88"/>
      <path d="M 212 62 L 250 62 L 250 32 Z" fill="#E2EDF6" opacity="0.95"/>

      <!-- 3 Circulation Cell Loops -->
      <!-- Hadley Cell (0 to 30) -->
      <rect x="260" y="164" width="96" height="58" rx="16" fill="${activeBand==='0'||activeBand==='30'?'#FCEEE9':'#FFFFFF'}" stroke="#C85A32" stroke-width="3"/>
      <text x="308" y="190" fill="#C85A32" font-size="12" font-weight="800" text-anchor="middle">HADLEY</text>
      <text x="308" y="205" fill="#7A3219" font-size="10" text-anchor="middle">Heat-driven</text>
      <!-- Ferrel Cell (30 to 60) -->
      <rect x="260" y="102" width="96" height="56" rx="16" fill="${activeBand==='60'?'#E6F4EF':'#FFFFFF'}" stroke="#1E6B52" stroke-width="3" stroke-dasharray="6 3"/>
      <text x="308" y="127" fill="#1E6B52" font-size="12" font-weight="800" text-anchor="middle">FERREL</text>
      <text x="308" y="142" fill="#134E3A" font-size="10" text-anchor="middle">Acts like a COG!</text>
      <!-- Polar Cell (60 to 90) -->
      <rect x="260" y="42" width="96" height="54" rx="16" fill="${activeBand==='90'?'#EBF4FF':'#FFFFFF'}" stroke="#2B6CB0" stroke-width="3"/>
      <text x="308" y="66" fill="#2B6CB0" font-size="12" font-weight="800" text-anchor="middle">POLAR</text>
      <text x="308" y="81" fill="#1E3A8A" font-size="10" text-anchor="middle">Cold sinking</text>

      <!-- Clickable Latitude Callouts -->
      ${bands.map(b => {
        const isSel = activeBand === b.id;
        return `
        <g class="gac-band" data-band="${b.id}" style="cursor:pointer">
          <line x1="360" y1="${b.y}" x2="392" y2="${b.y}" stroke="${b.col}" stroke-width="${isSel?3.5:2}"/>
          <rect x="394" y="${b.y - 18}" width="272" height="36" rx="9" fill="${isSel ? b.col : '#FFFFFF'}" stroke="${b.col}" stroke-width="${isSel ? 2.5 : 1.5}"/>
          <text x="406" y="${b.y + 4}" fill="${isSel ? '#FFFFFF' : '#1B2430'}" font-size="11.5" font-weight="700">${b.label}</text>
        </g>`;
      }).join("")}
      <text x="340" y="284" fill="#4A5568" font-size="11.5" font-weight="600" text-anchor="middle">Tap any latitude belt above to inspect its pressure, vertical air movement &amp; resulting biome!</text>
    </svg>`;
  }

  function renderUKMapSVG(selectedId) {
    const arrows = [
      { id: "pm", x1: 112, y1: 68, x2: 205, y2: 112, label: "NW · Polar Maritime", lx: 18, ly: 52, col: "#2B6CB0" },
      { id: "am", x1: 295, y1: 24, x2: 285, y2: 90, label: "N · Arctic Maritime", lx: 315, ly: 36, col: "#1A365D" },
      { id: "pc", x1: 515, y1: 155, x2: 392, y2: 170, label: "NE/E · Polar Continental", lx: 430, ly: 134, col: "#5A67D8" },
      { id: "tc", x1: 495, y1: 285, x2: 392, y2: 248, label: "SE · Tropical Continental", lx: 416, ly: 306, col: "#C85A32" },
      { id: "tm", x1: 108, y1: 280, x2: 222, y2: 242, label: "SW · Tropical Maritime", lx: 16, ly: 304, col: "#1E6B52" }
    ];
    return `
    <svg viewBox="0 0 600 330" aria-label="UK 5 Air Masses Interactive Map">
      <rect width="600" height="330" rx="12" fill="#DCEBF5"/>
      <!-- Stylized Ireland -->
      <path d="M 178 152 L 214 146 L 222 188 L 196 218 L 166 205 L 164 172 Z" fill="#C9D8C5" stroke="#5A7358" stroke-width="1.8"/>
      <!-- Stylized Great Britain -->
      <path d="M 255 68 L 298 62 L 320 96 L 308 124 L 336 164 L 368 205 L 382 232 L 368 258 L 285 270 L 245 278 L 258 248 L 288 232 L 266 205 L 282 182 L 266 146 L 242 126 Z" fill="#B6CEAF" stroke="#3E5C3C" stroke-width="2"/>
      <!-- Quadrant Split Lines (Lesson 7 Starter!) -->
      <line x1="286" y1="54" x2="334" y2="278" stroke="#1E6B52" stroke-width="2.5" stroke-dasharray="6 4"/>
      <line x1="205" y1="186" x2="405" y2="180" stroke="#1E6B52" stroke-width="2.5" stroke-dasharray="6 4"/>
      <!-- Quadrant Badges -->
      <text x="262" y="114" fill="#16324F" font-size="11" font-weight="800" text-anchor="middle">NW</text>
      <text x="262" y="126" fill="#1E40AF" font-size="9.5" font-weight="700" text-anchor="middle">Cold &amp; Wet</text>
      <text x="332" y="138" fill="#16324F" font-size="11" font-weight="800" text-anchor="middle">NE</text>
      <text x="332" y="150" fill="#4338CA" font-size="9.5" font-weight="700" text-anchor="middle">Cold &amp; Dry</text>
      <text x="280" y="218" fill="#16324F" font-size="11" font-weight="800" text-anchor="middle">SW</text>
      <text x="280" y="230" fill="#0F5132" font-size="9.5" font-weight="700" text-anchor="middle">Warm &amp; Wet</text>
      <text x="352" y="226" fill="#16324F" font-size="11" font-weight="800" text-anchor="middle">SE</text>
      <text x="352" y="238" fill="#9C3C1B" font-size="9.5" font-weight="700" text-anchor="middle">Warm &amp; Dry</text>

      <!-- Interactive Air Mass Arrows -->
      ${arrows.map(a => {
        const active = selectedId === a.id;
        return `
        <g class="uk-airmass" data-am="${a.id}" style="cursor:pointer">
          <line x1="${a.x1}" y1="${a.y1}" x2="${a.x2}" y2="${a.y2}" stroke="${a.col}" stroke-width="${active ? 8 : 5.5}" stroke-linecap="round" opacity="${active ? 1 : 0.78}"/>
          <circle cx="${a.x2}" cy="${a.y2}" r="${active ? 7 : 5}" fill="${a.col}"/>
          <rect x="${a.lx}" y="${a.ly - 15}" width="166" height="24" rx="7" fill="${active ? a.col : '#FFFFFF'}" stroke="${a.col}" stroke-width="1.8"/>
          <text x="${a.lx + 83}" y="${a.ly + 1}" fill="${active ? '#FFFFFF' : a.col}" font-size="11" font-weight="700" text-anchor="middle">${a.label}</text>
        </g>`;
      }).join("")}
    </svg>`;
  }

  function renderClimateGraphSVG(city) {
    const months = ["J","F","M","A","M","J","J","A","S","O","N","D"];
    const W = 620, H = 300;
    const padL = 56, padR = 56, padT = 36, padB = 40;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const maxP = Math.max(250, Math.ceil(Math.max(...city.precip) / 100) * 100);
    const minT = Math.min(-10, Math.floor(Math.min(...city.temps) / 5) * 5 - 5);
    const maxT = Math.max(30, Math.ceil(Math.max(...city.temps) / 5) * 5 + 5);

    const xStep = plotW / 12;
    const yP = v => padT + plotH - (v / maxP) * plotH;
    const yT = v => padT + plotH - ((v - minT) / (maxT - minT)) * plotH;

    let bars = "";
    let linePts = [];
    let dots = "";
    months.forEach((m, i) => {
      const cx = padL + i * xStep + xStep / 2;
      const bw = xStep * 0.56;
      const pVal = city.precip[i];
      const tVal = city.temps[i];
      const py = yP(pVal);
      const ty = yT(tVal);
      bars += `<rect x="${(cx - bw/2).toFixed(1)}" y="${py.toFixed(1)}" width="${bw.toFixed(1)}" height="${(padT + plotH - py).toFixed(1)}" rx="3" fill="#63A3D8" opacity="0.85"/>`;
      bars += `<text x="${cx.toFixed(1)}" y="${(py - 4).toFixed(1)}" fill="#1E4E79" font-size="9.5" font-weight="700" text-anchor="middle">${pVal}</text>`;
      linePts.push(`${cx.toFixed(1)},${ty.toFixed(1)}`);
      dots += `<circle cx="${cx.toFixed(1)}" cy="${ty.toFixed(1)}" r="4" fill="#C85A32" stroke="#FFFFFF" stroke-width="1.5"/>`;
      dots += `<text x="${cx.toFixed(1)}" y="${(ty - 8).toFixed(1)}" fill="#9C3C1B" font-size="10" font-weight="800" text-anchor="middle">${tVal}°</text>`;
      bars += `<text x="${cx.toFixed(1)}" y="${H - 16}" fill="#1B2430" font-size="11.5" font-weight="700" text-anchor="middle">${m}</text>`;
    });

    // Gridlines
    let grid = "";
    for (let k = 0; k <= 4; k++) {
      const gy = padT + (plotH / 4) * k;
      const tLabel = Math.round(maxT - ((maxT - minT) / 4) * k);
      const pLabel = Math.round(maxP - (maxP / 4) * k);
      grid += `<line x1="${padL}" y1="${gy}" x2="${W - padR}" y2="${gy}" stroke="#E2DDD0" stroke-dasharray="3 3"/>`;
      grid += `<text x="${padL - 8}" y="${gy + 4}" fill="#C85A32" font-size="10.5" font-weight="700" text-anchor="end">${tLabel}°C</text>`;
      grid += `<text x="${W - padR + 8}" y="${gy + 4}" fill="#2B6CB0" font-size="10.5" font-weight="700" text-anchor="start">${pLabel}mm</text>`;
    }

    return `
    <svg viewBox="0 0 ${W} ${H}" aria-label="Climate Graph for ${city.name}">
      <rect width="${W}" height="${H}" rx="12" fill="#FFFDF8"/>
      <text x="${W/2}" y="22" fill="#16324F" font-size="13.5" font-weight="800" text-anchor="middle">${city.name} (${city.lat} · Elev ${city.elev}) — Avg ${city.avgTemp}°C · Total ${city.totalPrecip} mm</text>
      ${grid}
      <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#C85A32" stroke-width="2"/>
      <line x1="${W - padR}" y1="${padT}" x2="${W - padR}" y2="${padT + plotH}" stroke="#2B6CB0" stroke-width="2"/>
      <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#16324F" stroke-width="2"/>
      ${bars}
      <polyline points="${linePts.join(' ')}" fill="none" stroke="#C85A32" stroke-width="3"/>
      ${dots}
    </svg>`;
  }

  function renderDTMSVG(activeStage) {
    const W = 640, H = 260;
    const x0 = 52, y0 = 26, pw = 560, ph = 186;
    const sw = pw / 5;
    let stageBg = "";
    for (let s = 1; s <= 5; s++) {
      const sx = x0 + (s - 1) * sw;
      const isAct = activeStage === s;
      stageBg += `
        <g class="dtm-stage-col" data-stage="${s}" style="cursor:pointer">
          <rect x="${sx}" y="${y0}" width="${sw}" height="${ph}" fill="${isAct ? '#FCF4E2' : (s % 2 === 0 ? '#F9F8F4' : '#FFFFFF')}" stroke="#E2DDD0"/>
          <text x="${sx + sw/2}" y="${y0 + ph + 22}" fill="${isAct ? '#C85A32' : '#16324F'}" font-size="12" font-weight="800" text-anchor="middle">Stage ${s}</text>
        </g>`;
    }
    return `
    <svg viewBox="0 0 ${W} ${H}" aria-label="Demographic Transition Model">
      <rect width="${W}" height="${H}" rx="12" fill="#FFFFFF"/>
      ${stageBg}
      <!-- Natural increase shaded area -->
      <path d="M 164 48 C 260 52, 320 62, 388 128 C 430 166, 480 180, 520 182 L 520 182 C 460 182, 340 180, 276 168 C 225 148, 195 88, 164 56 Z" fill="#BFDBFE" opacity="0.45"/>
      <!-- Total Population curve -->
      <path d="M 52 194 L 164 192 C 230 185, 290 124, 388 68 C 455 36, 515 34, 612 48" fill="none" stroke="#D97706" stroke-width="3.2"/>
      <!-- Birth Rate (Green) -->
      <path d="M 52 46 L 164 46 C 245 48, 300 54, 348 92 C 392 128, 430 168, 500 180 C 540 184, 575 188, 612 194" fill="none" stroke="#1E6B52" stroke-width="3.5"/>
      <!-- Death Rate (Purple) -->
      <path d="M 52 54 L 164 56 C 205 88, 236 152, 276 172 C 325 182, 420 182, 500 182 C 545 181, 580 176, 612 172" fill="none" stroke="#6B46C1" stroke-width="3.5"/>
      <!-- Legend Labels -->
      <text x="64" y="40" fill="#1E6B52" font-size="11" font-weight="800">Birth Rate</text>
      <text x="64" y="70" fill="#6B46C1" font-size="11" font-weight="800">Death Rate</text>
      <text x="64" y="186" fill="#B45309" font-size="11" font-weight="800">Total Population</text>
      <text x="315" y="142" fill="#1E40AF" font-size="11.5" font-weight="800" text-anchor="middle">Natural Increase</text>
      <text x="562" y="205" fill="#B83232" font-size="10" font-weight="800" text-anchor="middle">Natural Decrease</text>
      <!-- Y Axis labels -->
      <text x="44" y="50" fill="#4A5568" font-size="10" text-anchor="end">40</text>
      <text x="44" y="118" fill="#4A5568" font-size="10" text-anchor="end">20</text>
      <text x="44" y="186" fill="#4A5568" font-size="10" text-anchor="end">10</text>
      <text x="16" y="120" fill="#4A5568" font-size="10" font-weight="700" transform="rotate(-90 16 120)" text-anchor="middle">per 1,000</text>
    </svg>`;
  }

  function renderPyramidSVG(countryKey) {
    const sets = {
      ethiopia: {
        title: "Ethiopia (DTM Stage 2/3 · Wide Base = High Birth Rate)",
        ages: ["80+","70-79","60-69","50-59","40-49","30-39","20-29","10-19","0-9"],
        m: [0.3, 1.0, 2.0, 3.2, 4.8, 6.8, 9.4, 11.8, 13.8],
        f: [0.4, 1.1, 2.1, 3.3, 4.9, 6.8, 9.3, 11.5, 13.4]
      },
      uk: {
        title: "United Kingdom (2024 · DTM Stage 4 · Contracting Base & Bulging Middle)",
        ages: ["80+","70-79","60-69","50-59","40-49","30-39","20-29","10-19","0-9"],
        m: [2.2, 4.2, 5.4, 6.4, 6.3, 6.8, 6.3, 6.2, 5.6],
        f: [3.0, 4.8, 5.9, 6.8, 6.3, 6.7, 5.9, 5.9, 5.3]
      },
      japan: {
        title: "Japan (DTM Stage 5 · Narrow Base & Very Wide Elderly Top)",
        ages: ["80+","70-79","60-69","50-59","40-49","30-39","20-29","10-19","0-9"],
        m: [4.2, 6.2, 6.0, 7.1, 6.4, 5.5, 5.0, 4.3, 3.4],
        f: [6.4, 7.0, 6.2, 7.0, 6.2, 5.3, 4.8, 4.1, 3.2]
      }
    };
    const d = sets[countryKey] || sets.uk;
    const W = 580, H = 265, cx = 290, scale = 15.5;
    let rows = "";
    d.ages.forEach((age, i) => {
      const y = 44 + i * 22;
      const mw = d.m[i] * scale;
      const fw = d.f[i] * scale;
      rows += `<rect x="${(cx - 26 - mw).toFixed(1)}" y="${y}" width="${mw.toFixed(1)}" height="16" rx="3" fill="#2B6CB0"/>`;
      rows += `<rect x="${(cx + 26).toFixed(1)}" y="${y}" width="${fw.toFixed(1)}" height="16" rx="3" fill="#C85A32"/>`;
      rows += `<text x="${cx}" y="${y + 12}" fill="#16324F" font-size="10.5" font-weight="700" text-anchor="middle">${age}</text>`;
    });
    return `
    <svg viewBox="0 0 ${W} ${H}" aria-label="Population Pyramid">
      <rect width="${W}" height="${H}" rx="12" fill="#FFFDF8"/>
      <text x="${cx}" y="22" fill="#16324F" font-size="12.5" font-weight="800" text-anchor="middle">${d.title}</text>
      <text x="${cx - 110}" y="38" fill="#2B6CB0" font-size="11" font-weight="800" text-anchor="middle">← MALE (%)</text>
      <text x="${cx + 110}" y="38" fill="#C85A32" font-size="11" font-weight="800" text-anchor="middle">FEMALE (%) →</text>
      ${rows}
    </svg>`;
  }

  window.GeoApp.SVGs = {
    renderRainfallSVG,
    renderPressureSVG,
    renderGACSVG,
    renderUKMapSVG,
    renderClimateGraphSVG,
    renderDTMSVG,
    renderPyramidSVG
  };
})();
