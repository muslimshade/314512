// Illustrated sprites for the town, heroes, troops, and valley.
// Original Ashmarch designs: warm stone, red tile, and painted characters.

const wrap = (w, h, body, extra = "") =>
  `<svg class="sprite ${extra}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="width:${w}px;height:${h}px" aria-hidden="true">${body}</svg>`;

function shadow(cx, cy, rx, ry) {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="rgba(30,50,20,.28)"/>`;
}

export function actorArt(look, scale = 1) {
  const skin = look.skin || "#f0c9a0";
  const hair = look.hair || "#3a2a22";
  const cloth = look.cloth || "#3d6ea8";
  const cloak = look.cloak || "";
  const w = Math.round(44 * scale);
  const h = Math.round(62 * scale);
  const body = `
    ${shadow(22, 56, 12, 4)}
    <g class="stride">
      <path d="M16 36 l-2 16" stroke="#4a3428" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      <path d="M28 36 l3 16" stroke="#4a3428" stroke-width="3.2" stroke-linecap="round" fill="none"/>
    </g>
    ${cloak ? `<path d="M10 24 c-8 8 -2 22 6 24 l2 -20z" fill="${cloak}"/>` : ""}
    <path d="M13 22 h18 v16 h-18z" fill="${cloth}"/>
    <path d="M13 22 h18 l-2 6 h-14z" fill="rgba(255,255,255,.18)"/>
    <circle cx="22" cy="15" r="8" fill="${skin}"/>
    <path d="M13 14 q9 -14 18 1 v5 q-9 -6 -18 -1z" fill="${hair}"/>
    <circle cx="19" cy="15" r="1.1" fill="#2a2118"/>
    <circle cx="25" cy="15" r="1.1" fill="#2a2118"/>
    ${look.beard ? `<path d="M17 18 q5 8 10 0" fill="${hair}"/>` : ""}
    ${look.helm ? `<path d="M13 12 h18 v5 h-18z" fill="${look.helm}"/>` : ""}
    ${look.bow ? `<path d="M34 18 q8 10 0 20" stroke="#6b4a2a" stroke-width="2" fill="none"/>` : ""}
    ${look.shield ? `<ellipse cx="12" cy="30" rx="5" ry="7" fill="${look.shield}" stroke="#5c4630" stroke-width="1"/>` : ""}
    ${look.spear ? `<path d="M32 8 v28" stroke="#8a8f96" stroke-width="2"/>` : ""}
  `;
  return wrap(w, h, body, "actor");
}

const LOOKS = {
  seren: { skin: "#f3d2b0", hair: "#d7d3ea", cloth: "#3f6ea8", cloak: "#243e66", shield: "#d5dde8", helm: "#c5ced8" },
  osric: { skin: "#e0b088", hair: "#6b4228", cloth: "#8d5a32", cloak: "#5c3a28", shield: "#c4473a", beard: true, helm: "#b9a48a" },
  kael: { skin: "#e8bc90", hair: "#24180f", cloth: "#8d2e2a", cloak: "#5c1e1c", spear: true },
  bram: { skin: "#f0c8a0", hair: "#e2b15a", cloth: "#3f6b3a", cloak: "#2c4a28", helm: "#8d6a3c", spear: true },
  mira: { skin: "#f6d0b4", hair: "#a84b2a", cloth: "#6b4a32", cloak: "#3d2a22", bow: true },
  vesper: { skin: "#f7e0cc", hair: "#f4f1ea", cloth: "#5a3d86", cloak: "#c9a24a", bow: true },
};

export function heroArt(id) {
  const look = LOOKS[id] || LOOKS.seren;
  const frame = id === "vesper" ? "#e2c56a" : id === "seren" || id === "bram" || id === "mira" ? "#b9a6e0" : "#c4a574";
  return wrap(86, 86, `
    <circle cx="43" cy="43" r="40" fill="#1c1612"/>
    <circle cx="43" cy="43" r="37" fill="#3a2c24"/>
    <ellipse cx="43" cy="72" rx="26" ry="20" fill="${look.cloth}"/>
    ${look.cloak ? `<path d="M18 58 q-6 18 12 20 h6 v-16z" fill="${look.cloak}"/>` : ""}
    <circle cx="43" cy="36" r="16" fill="${look.skin || "#f0c9a0"}"/>
    <path d="M26 34 q17 -30 34 2 v9 q-17 -12 -34 -2z" fill="${look.hair}"/>
    ${look.helm ? `<path d="M28 28 h30 v7 h-30z" fill="${look.helm}"/>` : ""}
    <circle cx="37" cy="36" r="1.7" fill="#24180f"/>
    <circle cx="49" cy="36" r="1.7" fill="#24180f"/>
    ${look.beard ? `<path d="M34 42 q9 12 18 0 v-2 q-9 8 -18 0z" fill="${look.hair}"/>` : ""}
    ${look.shield ? `<ellipse cx="20" cy="66" rx="8" ry="11" fill="${look.shield}" stroke="#5c4630" stroke-width="1"/>` : ""}
    ${look.bow ? `<path d="M66 46 q8 10 0 20" stroke="#6b4a2a" stroke-width="2" fill="none"/>` : ""}
    <circle cx="43" cy="43" r="39" fill="none" stroke="${frame}" stroke-width="3"/>
    ${id === "vesper" ? `<circle class="glow" cx="43" cy="43" r="41" fill="none" stroke="#f0d78a" stroke-width="1.5"/>` : ""}
  `, "portrait-art");
}

function innerOf(svg) {
  const match = svg.match(/<svg[^>]*>([\s\S]*)<\/svg>/);
  return match ? match[1] : "";
}

export function troopArt(kind) {
  const look = {
    shield: { skin: "#f0c9a0", hair: "#3a2a22", cloth: "#3d6ea8", shield: "#e7e2d6", spear: true, helm: "#d5dbe3" },
    rider: { skin: "#e8bc90", hair: "#24180f", cloth: "#8d3a2e", cloak: "#5c1e1c", helm: "#c4a574" },
    marksman: { skin: "#f3d2b0", hair: "#6b4228", cloth: "#5d7a3a", bow: true, cloak: "#3d4a28" },
  }[kind];
  if (kind === "rider") {
    return wrap(78, 70, `
      ${shadow(40, 62, 26, 6)}
      <ellipse cx="34" cy="48" rx="22" ry="10" fill="#8a5a32"/>
      <ellipse cx="34" cy="44" rx="20" ry="8" fill="#c4844a"/>
      <path d="M52 40 q12 2 14 10" stroke="#6b4a2a" stroke-width="3" fill="none"/>
      <circle cx="16" cy="40" r="6" fill="#a86b3a"/>
      <path d="M12 46 v10 M20 46 v10 M40 50 v10 M48 50 v10" stroke="#4a3428" stroke-width="3" stroke-linecap="round"/>
      <g transform="translate(18,4) scale(.72)">${innerOf(actorArt(look))}</g>
    `, "troop-art");
  }
  return wrap(64, 78, innerOf(actorArt(look, 1.2)), "troop-art");
}

export function campArt(kind) {
  const scenes = {
    grain: `${shadow(32, 54, 18, 5)}<path class="sway" d="M18 48 q4 -22 2 -30 M26 50 q2 -26 6 -34 M34 48 q6 -20 2 -32" stroke="#e2b43a" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="24" cy="18" rx="5" ry="3" fill="#f0d078"/>`,
    timber: `${shadow(32, 54, 18, 5)}<rect x="14" y="36" width="36" height="8" rx="3" fill="#a86b3a"/><rect x="16" y="28" width="32" height="8" rx="3" fill="#c4844a"/><rect x="18" y="20" width="28" height="8" rx="3" fill="#8d5528"/>`,
    stone: `${shadow(32, 54, 18, 5)}<ellipse cx="24" cy="42" rx="12" ry="8" fill="#b7b2a8"/><ellipse cx="40" cy="40" rx="10" ry="9" fill="#8d8880"/><ellipse cx="32" cy="32" rx="8" ry="6" fill="#d5d0c6"/>`,
    iron: `${shadow(32, 54, 18, 5)}<path d="M16 44 h32 l-4 8 h-24z" fill="#6a6258"/><circle cx="22" cy="52" r="4" fill="#3a342e"/><circle cx="42" cy="52" r="4" fill="#3a342e"/><path d="M28 28 h10 v14 h-10z" fill="#8d8478"/>`,
    rebel: `${shadow(32, 54, 18, 5)}<path d="M14 46 l18 -26 l18 26z" fill="#8d2e2a"/><path d="M22 46 l10 -14 l10 14z" fill="#c4473a"/><path class="wave" d="M32 16 h14 l-4 5 l4 5 h-14z" fill="#e25b32"/>`,
    bear: `${shadow(32, 56, 18, 5)}<ellipse cx="32" cy="40" rx="16" ry="12" fill="#6b4a2a"/><circle cx="22" cy="26" r="6" fill="#6b4a2a"/><circle cx="42" cy="26" r="6" fill="#6b4a2a"/><circle cx="26" cy="38" r="2" fill="#24180f"/><circle cx="38" cy="38" r="2" fill="#24180f"/><ellipse cx="32" cy="44" rx="4" ry="3" fill="#3a2a22"/>`,
    castle: `${shadow(32, 56, 16, 5)}<rect x="18" y="28" width="28" height="22" fill="#efe6d2"/><path d="M16 28 h10 v-10 h8 v10 h10 v8 h-28z" fill="#c4473a"/><rect x="28" y="36" width="8" height="14" fill="#5c3a28"/>`,
  };
  return wrap(64, 64, scenes[kind] || scenes.grain, "camp-art");
}

export function valleyArt() {
  return wrap(360, 760, `
    <defs>
      <linearGradient id="vsky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8ec8ee"/>
        <stop offset=".45" stop-color="#d7efc4"/>
        <stop offset="1" stop-color="#6eae4c"/>
      </linearGradient>
    </defs>
    <rect width="360" height="760" fill="url(#vsky)"/>
    <path d="M0 120 l40 -36 l36 28 l48 -48 l40 30 l50 -40 l46 34 l100 -20 v80 H0z" fill="#8fb0c8"/>
    <path d="M0 150 l50 -20 l40 16 l60 -28 l70 22 l50 -16 l90 10 v40 H0z" fill="#6e94a8"/>
    <path d="M-10 210 C80 160 140 250 220 190 C280 150 320 210 380 180 V760 H-10z" fill="#7dbe55"/>
    <path d="M-10 250 C90 210 150 280 230 230 C300 190 340 250 380 220 V760 H-10z" fill="#6eae4c"/>
    <path d="M40 180 c30 40 20 90 -10 120 c40 10 70 -20 90 -10 c20 30 10 70 -20 90 c50 8 80 -30 110 -16 c10 40 -10 80 -30 100 c60 0 100 -40 140 -20 c20 36 8 70 -16 92 c70 6 120 -20 150 -8 V180z" fill="#8fd0c8" opacity=".9"/>
    <path d="M70 200 c20 30 10 70 -16 90" stroke="#5aa8b4" stroke-width="10" fill="none" stroke-linecap="round"/>
    <g class="sway">
      <polygon points="46,250 62,210 78,250" fill="#2f7a42"/>
      <polygon points="300,300 318,250 336,300" fill="#3d9454"/>
      <polygon points="250,430 266,388 282,430" fill="#2f7a42"/>
      <polygon points="40,520 58,470 76,520" fill="#3d9454"/>
    </g>
    <path d="M180 700 C170 620 150 560 190 500 C220 450 160 400 190 340 C210 300 170 250 200 200" stroke="#e2c79a" stroke-width="16" fill="none" stroke-linecap="round"/>
    <path d="M180 700 C170 620 150 560 190 500 C220 450 160 400 190 340 C210 300 170 250 200 200" stroke="#c9a56a" stroke-width="4" fill="none" stroke-dasharray="2 10"/>
    <g transform="translate(150,680)">${innerOf(campArt("castle"))}</g>
    <text x="168" y="748" font-size="11" fill="#3a2a18" font-family="Georgia, serif">Your town</text>
  `, "valley-art");
}

function roof(x, y, w, h, color) {
  return `<path d="M${x} ${y + h} L${x + w / 2} ${y} L${x + w} ${y + h} Z" fill="${color}"/>`;
}

function levelMark(x, y, level) {
  if (!level) return "";
  return `<circle cx="${x}" cy="${y}" r="9" fill="rgba(24,18,12,.88)"/><text x="${x}" y="${y + 3.5}" text-anchor="middle" font-size="11" font-family="Georgia, serif" fill="#f6efe4">${level}</text>`;
}

const BUILDERS = {
  keep(level) {
    return {
      w: 200, h: 210,
      body: `
        ${shadow(100, 196, 70, 12)}
        <path d="M46 150 h108 v36 h-108z" fill="#efe6d2"/>
        <path d="M46 150 h18 v36 h-18z" fill="#d9cdb4"/>
        <rect x="86" y="158" width="22" height="28" rx="2" fill="#5c3a28"/>
        <rect x="92" y="166" width="10" height="8" fill="#f6e2a4"/>
        ${roof(36, 108, 50, 46, "#c4473a")}
        ${roof(114, 108, 50, 46, "#a33b32")}
        ${roof(70, 78, 60, 52, "#e25b32")}
        <rect x="40" y="124" width="16" height="28" fill="#f4ecde"/>
        <rect x="144" y="124" width="16" height="28" fill="#e4d8c0"/>
        <rect x="58" y="136" width="10" height="12" fill="#f6e2a4"/>
        <rect x="132" y="136" width="10" height="12" fill="#f6e2a4"/>
        <path class="wave" d="M100 78 v-28" stroke="#5c4630" stroke-width="2"/>
        <path class="wave" d="M100 52 h18 l-5 6 5 6 h-18z" fill="#e25b32"/>
        <circle class="puff" cx="128" cy="86" r="4" fill="#efeae2"/>
        ${levelMark(156, 36, level)}
      `,
    };
  },
  farm(level) {
    return {
      w: 170, h: 120,
      body: `
        ${shadow(86, 108, 60, 10)}
        <path d="M20 70 l50 -24 l70 28 l-50 24z" fill="#c9843a"/>
        <g class="sway">
          <path d="M40 62 v-16 M55 58 v-18 M70 64 v-16 M85 56 v-18 M100 66 v-14" stroke="#e6c04a" stroke-width="3" stroke-linecap="round"/>
        </g>
        <path d="M18 78 h8 v-16 h6 v16" stroke="#8d6a3c" stroke-width="2" fill="none"/>
        ${roof(112, 40, 46, 28, "#c4473a")}
        <rect x="118" y="66" width="34" height="22" fill="#f0d7b0"/>
        <rect x="130" y="74" width="10" height="14" fill="#5c3a28"/>
        ${levelMark(24, 28, level)}
      `,
    };
  },
  mill(level) {
    return {
      w: 160, h: 130,
      body: `
        ${shadow(80, 118, 54, 10)}
        <rect x="28" y="62" width="70" height="40" fill="#e2b56e"/>
        <rect x="28" y="62" width="12" height="40" fill="#c4925a"/>
        ${roof(20, 34, 86, 32, "#8d4e2b")}
        <rect x="78" y="78" width="16" height="24" fill="#5c3a28"/>
        <g class="spin">
          <circle cx="118" cy="78" r="18" fill="#f0d8a8" stroke="#5c3a22" stroke-width="3"/>
          <path d="M118 62 v32 M102 78 h32" stroke="#5c3a22" stroke-width="2"/>
        </g>
        <rect x="40" y="96" width="22" height="8" rx="2" fill="#a86b3a"/>
        <rect x="46" y="90" width="18" height="8" rx="2" fill="#c4844a"/>
        ${levelMark(24, 30, level)}
      `,
    };
  },
  quarry(level) {
    return {
      w: 130, h: 110,
      body: `
        ${shadow(64, 98, 40, 8)}
        <path d="M20 70 l40 -20 l50 22 l-40 20z" fill="#c2bbb0"/>
        <ellipse cx="48" cy="62" rx="16" ry="10" fill="#9a958c"/>
        <ellipse cx="78" cy="70" rx="14" ry="9" fill="#6e6a64"/>
        <path d="M90 40 v28" stroke="#8d6a3c" stroke-width="3"/>
        <path d="M90 40 h16" stroke="#5c4630" stroke-width="2"/>
        <path d="M106 40 v10" stroke="#8d8478" stroke-width="2"/>
        ${levelMark(24, 28, level)}
      `,
    };
  },
  mine(level) {
    return {
      w: 130, h: 120,
      body: `
        ${shadow(66, 108, 40, 8)}
        <path d="M24 78 l36 -16 l46 20 l-36 18z" fill="#6a6258"/>
        <ellipse cx="70" cy="78" rx="16" ry="10" fill="#241c18"/>
        <path d="M40 70 l8 -28 h8 l6 20" stroke="#c4a574" stroke-width="3" fill="none"/>
        <rect x="36" y="88" width="22" height="10" rx="2" fill="#8d6a3c"/>
        <circle cx="42" cy="98" r="4" fill="#3a342e"/>
        <circle cx="54" cy="98" r="4" fill="#3a342e"/>
        <circle class="puff" cx="70" cy="48" r="4" fill="#6a6258"/>
        ${levelMark(22, 30, level)}
      `,
    };
  },
  barracks(level) {
    return {
      w: 150, h: 130,
      body: `
        ${shadow(76, 118, 50, 9)}
        <rect x="28" y="64" width="96" height="40" fill="#f0d7b0"/>
        <rect x="28" y="64" width="14" height="40" fill="#d7b48a"/>
        ${roof(18, 34, 116, 34, "#a33b32")}
        <rect x="66" y="78" width="18" height="26" fill="#5c3a28"/>
        <ellipse cx="40" cy="84" rx="8" ry="10" fill="#3d6ea8" stroke="#efe6d2" stroke-width="2"/>
        <ellipse cx="112" cy="84" rx="8" ry="10" fill="#c4473a" stroke="#efe6d2" stroke-width="2"/>
        <path class="wave" d="M96 40 v-18" stroke="#5c4630" stroke-width="2"/>
        <path class="wave" d="M96 24 h14 l-4 5 4 5 h-14z" fill="#3d6ea8"/>
        ${levelMark(20, 26, level)}
      `,
    };
  },
  range(level) {
    return {
      w: 140, h: 120,
      body: `
        ${shadow(70, 108, 46, 8)}
        <rect x="24" y="60" width="70" height="36" fill="#e7f0c0"/>
        ${roof(16, 36, 86, 28, "#6d8a40")}
        <circle cx="108" cy="70" r="16" fill="#f7f3ea" stroke="#c4473a" stroke-width="3"/>
        <circle cx="108" cy="70" r="7" fill="#f0d078" stroke="#c4473a" stroke-width="2"/>
        <circle cx="108" cy="70" r="2" fill="#c4473a"/>
        <path d="M96 86 l24 -32" stroke="#6b4a2a" stroke-width="2"/>
        ${levelMark(20, 24, level)}
      `,
    };
  },
  stables(level) {
    return {
      w: 160, h: 120,
      body: `
        ${shadow(80, 108, 54, 9)}
        <rect x="24" y="58" width="100" height="38" fill="#e8c488"/>
        ${roof(16, 32, 116, 30, "#8d4a28")}
        <rect x="40" y="70" width="22" height="26" fill="#5c3a28"/>
        <rect x="78" y="70" width="22" height="26" fill="#5c3a28"/>
        <ellipse cx="51" cy="78" rx="6" ry="4" fill="#f4efe4"/>
        <ellipse cx="89" cy="78" rx="6" ry="4" fill="#d8c4a0"/>
        <path d="M46 86 v8 M56 86 v8 M84 86 v8 M94 86 v8" stroke="#4a3428" stroke-width="2"/>
        ${levelMark(22, 24, level)}
      `,
    };
  },
  academy(level) {
    return {
      w: 130, h: 130,
      body: `
        ${shadow(66, 118, 40, 8)}
        <rect x="30" y="70" width="72" height="36" fill="#e4eef8"/>
        <path d="M46 70 q20 -36 40 0" fill="#3d6ea5"/>
        <ellipse cx="66" cy="52" rx="16" ry="10" fill="#d5e8f6"/>
        <rect x="58" y="84" width="16" height="22" fill="#5c4630"/>
        <rect x="40" y="80" width="10" height="12" fill="#f6e2a4"/>
        <rect x="82" y="80" width="10" height="12" fill="#f6e2a4"/>
        ${levelMark(20, 28, level)}
      `,
    };
  },
  hall(level) {
    return {
      w: 160, h: 130,
      body: `
        ${shadow(80, 118, 54, 9)}
        <rect x="28" y="64" width="104" height="40" fill="#f0dff8"/>
        ${roof(18, 36, 124, 32, "#7a4a96")}
        <rect x="70" y="78" width="18" height="26" fill="#4a3058"/>
        <path class="wave" d="M48 48 v-16" stroke="#5c4630" stroke-width="2"/>
        <path class="wave" d="M48 34 h14 l-4 5 4 5 h-14z" fill="#b7a6ef"/>
        <circle cx="112" cy="78" r="8" fill="#e2c56a"/>
        <path d="M112 72 v12 M108 76 h8" stroke="#7a4a96" stroke-width="1.5"/>
        ${levelMark(22, 26, level)}
      `,
    };
  },
  watchtower(level) {
    return {
      w: 90, h: 150,
      body: `
        ${shadow(46, 140, 24, 6)}
        <rect x="32" y="48" width="28" height="84" fill="#f4ecdc"/>
        <rect x="32" y="48" width="8" height="84" fill="#ddd0b8"/>
        <path d="M26 48 h40 v-16 h-10 v-8 h-20 v8 h-10z" fill="#c4473a"/>
        <rect x="40" y="70" width="10" height="12" fill="#5c4630"/>
        <rect x="40" y="96" width="10" height="12" fill="#5c4630"/>
        <path class="wave" d="M46 24 v-16" stroke="#5c4630" stroke-width="2"/>
        <path class="wave" d="M46 10 h12 l-3 4 3 4 h-12z" fill="#e25b32"/>
        ${levelMark(18, 22, level)}
      `,
    };
  },
  infirmary(level) {
    return {
      w: 130, h: 120,
      body: `
        ${shadow(64, 108, 40, 8)}
        <rect x="28" y="58" width="74" height="40" fill="#f7faf6"/>
        ${roof(20, 34, 90, 28, "#f4faf6")}
        <path d="M58 48 v22 M50 58 h16" stroke="#d23b3b" stroke-width="4" stroke-linecap="round"/>
        <rect x="56" y="74" width="16" height="24" fill="#8aa898"/>
        ${levelMark(20, 24, level)}
      `,
    };
  },
  storehouse(level) {
    return {
      w: 130, h: 120,
      body: `
        ${shadow(64, 108, 40, 8)}
        <rect x="26" y="50" width="78" height="48" fill="#f0d7a4"/>
        ${roof(18, 28, 94, 26, "#b8873e")}
        <rect x="40" y="78" width="16" height="12" fill="#a86b32"/>
        <rect x="60" y="74" width="18" height="14" fill="#8a5528"/>
        <rect x="78" y="82" width="14" height="10" fill="#c4844a"/>
        ${levelMark(20, 22, level)}
      `,
    };
  },
  pitfall(level) {
    return {
      w: 120, h: 100,
      body: `
        ${shadow(60, 88, 36, 7)}
        <ellipse cx="60" cy="70" rx="36" ry="16" fill="#6b5340"/>
        <ellipse cx="60" cy="66" rx="26" ry="10" fill="#241812"/>
        <path d="M40 66 l6 -16 l6 16 l6 -16 l6 16 l6 -16 l6 16" stroke="#e6e0d6" stroke-width="2" fill="none"/>
        ${levelMark(18, 28, level)}
      `,
    };
  },
  wall(level) {
    return {
      w: 150, h: 120,
      body: `
        ${shadow(76, 108, 50, 8)}
        <path d="M20 70 h110 v28 h-110z" fill="#f4ecde"/>
        <path d="M20 70 h16 v28 h-16z" fill="#ddd0ba"/>
        <path d="M58 78 h34 v20 h-34z" fill="#2a211c"/>
        <path d="M16 70 h28 v-14 h-8 v-8 h-12 v8 h-8z" fill="#c4473a"/>
        <path d="M106 70 h28 v-14 h-8 v-8 h-12 v8 h-8z" fill="#a33b32"/>
        <path class="wave" d="M30 48 v-14" stroke="#5c4630" stroke-width="2"/>
        <path class="wave" d="M30 36 h12 l-3 4 3 4 h-12z" fill="#e25b32"/>
        ${levelMark(18, 24, level)}
      `,
    };
  },
};

export function buildingArt(id, level = 1) {
  const built = BUILDERS[id] ? BUILDERS[id](level) : BUILDERS.keep(level);
  return { ...built, svg: wrap(built.w, built.h, built.body, `bldg bldg-${id}`) };
}
