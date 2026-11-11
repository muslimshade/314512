// Isometric town. Each plot is an illustrated building you can tap.
import { BUILDINGS } from "./data.js";
import { buildingGate } from "./game.js";
import { actorArt, buildingArt } from "./art.js";

const TW = 56;
const TH = 28;
const OX = 430;
const OY = 250;

const PLOTS = [
  { id: "watchtower", c: 0.15, r: 0.15, w: 1, h: 1 },
  { id: "academy", c: 1, r: 1, w: 1, h: 1 },
  { id: "hall", c: 5, r: 1, w: 2, h: 1 },
  { id: "keep", c: 3, r: 2, w: 2, h: 2 },
  { id: "farm", c: 1, r: 4, w: 2, h: 1 },
  { id: "quarry", c: 3.15, r: 4.15, w: 1, h: 1 },
  { id: "mill", c: 5, r: 4, w: 2, h: 1 },
  { id: "barracks", c: 1, r: 5, w: 1, h: 2 },
  { id: "mine", c: 4, r: 5.15, w: 1, h: 1 },
  { id: "range", c: 6, r: 5, w: 1, h: 2 },
  { id: "infirmary", c: 1, r: 6.15, w: 1, h: 1 },
  { id: "stables", c: 1, r: 7.05, w: 2, h: 1 },
  { id: "storehouse", c: 5, r: 6.15, w: 1, h: 1 },
  { id: "pitfall", c: 6.15, r: 6.15, w: 1, h: 1 },
  { id: "wall", c: 3, r: 7.2, w: 2, h: 1 },
];

const WALKERS = [
  { c: 3.2, r: 5.4, look: { cloth: "#3d6ea8", hair: "#3a2a22", shield: "#e7e2d6", spear: true }, delay: "0s" },
  { c: 4.1, r: 6.1, look: { cloth: "#8d3a2e", hair: "#24180f", cloak: "#5c1e1c" }, delay: ".4s" },
  { c: 2.4, r: 4.8, look: { cloth: "#5d7a3a", hair: "#6b4228", bow: true }, delay: ".8s" },
  { c: 5.2, r: 5.6, look: { cloth: "#c4844a", hair: "#e2b15a", skin: "#f0c9a0" }, delay: "1.1s" },
];

export function renderCity(state, ui, now, chapterHtml = "") {
  const cam = ui.cam || { x: 10, y: 24, scale: 1.22 };
  const plots = PLOTS.map((plot) => drawPlot(state, ui, plot, now)).sort((a, b) => a.z - b.z).map((plot) => plot.html).join("");
  return `<section class="city">
    <div class="city-viewport">
      <div class="city-world" style="transform: translate(calc(-50% + ${cam.x}px), calc(-50% + ${cam.y}px)) scale(${cam.scale})">
        ${groundSvg(state)}
        ${treeLayer()}
        ${wallLayer(state, "back")}
        ${plots}
        ${wallLayer(state, "front")}
        ${people(state)}
      </div>
    </div>
    <div class="city-hud">${chapterHtml}${hud(state, now)}</div>
    <div class="city-zoom">
      <button type="button" data-act="zoom" data-dir="in" aria-label="Zoom in">+</button>
      <button type="button" data-act="zoom" data-dir="out" aria-label="Zoom out">−</button>
      <button type="button" data-act="zoom" data-dir="home" aria-label="Center the city">⌂</button>
    </div>
  </section>`;
}

function hud(state, now) {
  const banners = [];
  if (state.bear.endsAt > now) banners.push(`<button class="pill" data-act="event-open" data-event="bear">Bear Hunt is live</button>`);
  if (state.castle.active) banners.push(`<button class="pill" data-act="event-open" data-event="castle">Castle Battle is live</button>`);
  if (["prep", "battle", "triage"].includes(state.kop.phase)) {
    banners.push(`<button class="pill" data-act="event-open" data-event="kop">Kingdom of Power</button>`);
  }
  return banners.join("");
}

function groundSvg(state) {
  const tiles = [];
  for (let r = -1; r <= 9; r += 1) {
    for (let c = -1; c <= 9; c += 1) {
      const outside = c < 0 || r < 0 || c > 8 || r > 8;
      const road = !outside && (c === 3 || c === 4) && r >= 4 && r <= 8;
      const plaza = c >= 3 && c <= 4 && r >= 2 && r <= 3;
      let fill = ((c * 3 + r) % 5 === 0) ? "#8bc86a" : ((c + r) % 2 === 0) ? "#74b44e" : "#69a846";
      if (outside) fill = "#4f8a38";
      else if (road) fill = "#e6c89a";
      else if (plaza) fill = "#e4d2ae";
      tiles.push(`<path d="${diamond(c, r, 1, 1)}" fill="${fill}"/>`);
    }
  }
  if (state.buildings.keep.level >= 3) {
    const [x, y] = at(7.2, 1.6);
    tiles.push(`<ellipse cx="${x}" cy="${y}" rx="22" ry="9" fill="#5eafc4"/>`);
    tiles.push(`<ellipse cx="${x - 6}" cy="${y - 2}" rx="8" ry="3" fill="#d5f2f8" opacity=".7"/>`);
  }
  return `<svg class="city-ground" viewBox="0 0 860 740" width="860" height="740">${tiles.join("")}</svg>`;
}

function treeLayer() {
  const spots = [[-0.6, 2.2], [-0.4, 5.4], [8.6, 1.5], [8.7, 4.6], [8.5, 7.4], [2.2, -0.6], [6.4, -0.5], [3.4, 9.2]];
  return spots.map(([c, r], i) => {
    const [x, y] = at(c, r);
    const h = 48 + (i % 3) * 8;
    return `<div class="tree" style="left:${x}px;top:${y - h}px;z-index:1">${treeSvg(h, i)}</div>`;
  }).join("");
}

function treeSvg(h, i) {
  const leaf = i % 2 ? "#217246" : "#2f8a48";
  return `<svg class="sprite" width="48" height="${h}" style="width:48px;height:${h}px" viewBox="0 0 48 ${h}">
    <ellipse cx="24" cy="${h - 4}" rx="14" ry="4" fill="rgba(20,50,20,.25)"/>
    <rect x="21" y="${h - 18}" width="6" height="16" rx="2" fill="#6b4528"/>
    <polygon class="sway" points="24,4 44,${h - 16} 4,${h - 16}" fill="${leaf}"/>
    <polygon class="sway" points="24,18 36,${h - 18} 12,${h - 18}" fill="#9ed67a"/>
  </svg>`;
}

function wallLayer(state, side) {
  const level = state.buildings.wall.level;
  const h = 26 + Math.min(level, 6) * 4;
  const stone = level > 0;
  const face = stone ? "#e7dfd2" : "#d2b072";
  const shade = stone ? "#a89f92" : "#8d6a3c";
  const lip = stone ? "#f7f1e6" : "#edd392";
  const segments = [];
  for (let i = 0; i < 8; i += 1) {
    if (side === "back") segments.push([i, 0, i + 1, 0], [0, i, 0, i + 1]);
    else if (i === 3 || i === 4) segments.push([8, i, 8, i + 1]);
    else segments.push([i, 8, i + 1, 8], [8, i, 8, i + 1]);
  }
  const parts = segments.map(([c, r, c2, r2]) => fence(c, r, c2, r2, h, face, shade, lip));
  const z = side === "back" ? 2 : 40;
  return `<svg class="city-walls" style="z-index:${z}" viewBox="0 0 860 740" width="860" height="740">${parts.join("")}</svg>`;
}

function fence(c, r, c2, r2, h, face, shade, lip) {
  const a = at(c, r);
  const b = at(c2, r2);
  const a2 = [a[0], a[1] - h];
  const b2 = [b[0], b[1] - h];
  const a3 = [a2[0], a2[1] - 6];
  const b3 = [b2[0], b2[1] - 6];
  return `<polygon points="${pt(a)} ${pt(b)} ${pt(b2)} ${pt(a2)}" fill="${c2 > c ? face : shade}"/>
    <polygon points="${pt(a2)} ${pt(b2)} ${pt(b3)} ${pt(a3)}" fill="${lip}"/>`;
}

function drawPlot(state, ui, plot, now) {
  const def = BUILDINGS[plot.id];
  const level = state.buildings[plot.id].level;
  const gate = buildingGate(state, plot.id);
  const busy = state.build?.id === plot.id;
  const selected = ui.sheet?.type === "building" && ui.sheet.id === plot.id;
  const locked = level === 0;
  const art = buildingArt(plot.id, locked ? 0 : level);
  const [sx, sy] = at(plot.c + plot.w * 0.5, plot.r + plot.h * 0.72);
  const z = plot.c + plot.r + plot.w + plot.h;
  const timer = busy
    ? `<span class="plot-tag" style="left:${sx}px;top:${sy - art.h - 8}px;z-index:90"><span data-k="build-time">${fmtTime(state.build.endsAt - now)}</span></span>`
    : "";
  const html = `<button type="button" class="plot${locked ? " locked" : ""}${busy ? " busy" : ""}${selected ? " selected" : ""}" style="left:${sx}px;top:${sy}px;z-index:${z};width:${art.w}px;height:${art.h}px" data-act="open-building" data-id="${plot.id}" aria-label="${def.name}, ${locked ? (gate.ok ? "ready to build" : "locked") : `level ${level}`}">
    ${art.svg}
  </button>${timer}`;
  return { z, html };
}

function people(state) {
  const hero = state.leadHeroId || "seren";
  const looks = {
    seren: { skin: "#f3d2b0", hair: "#d7d3ea", cloth: "#3f6ea8", cloak: "#243e66", shield: "#d5dde8" },
    osric: { skin: "#e0b088", hair: "#6b4228", cloth: "#8d5a32", beard: true, shield: "#c4473a" },
    kael: { skin: "#e8bc90", hair: "#24180f", cloth: "#8d2e2a", cloak: "#5c1e1c", spear: true },
    bram: { skin: "#f0c8a0", hair: "#e2b15a", cloth: "#3f6b3a", spear: true },
    mira: { skin: "#f6d0b4", hair: "#a84b2a", cloth: "#6b4a32", bow: true },
    vesper: { skin: "#f7e0cc", hair: "#f4f1ea", cloth: "#5a3d86", cloak: "#c9a24a", bow: true },
  };
  const [hx, hy] = at(3.4, 4.35);
  const captain = `<div class="villager captain" style="left:${hx}px;top:${hy}px;z-index:30">${actorArt(looks[hero] || looks.seren, 1.15)}</div>`;
  const count = Math.min(WALKERS.length, 2 + Math.floor((state.troops.shield + state.troops.rider + state.troops.marksman) / 30));
  const walkers = WALKERS.slice(0, count).map((walker) => {
    const [x, y] = at(walker.c, walker.r);
    return `<div class="villager walker" style="left:${x}px;top:${y}px;z-index:${Math.round(walker.c + walker.r) + 6};animation-delay:${walker.delay}">${actorArt(walker.look)}</div>`;
  }).join("");
  return captain + walkers;
}

function diamond(c, r, w, d) {
  const N = at(c, r);
  const E = at(c + w, r);
  const S = at(c + w, r + d);
  const W = at(c, r + d);
  return `M${N[0]} ${N[1]} L${E[0]} ${E[1]} L${S[0]} ${S[1]} L${W[0]} ${W[1]}Z`;
}

function at(c, r) {
  return [OX + (c - r) * TW / 2, OY + (c + r) * TH / 2];
}

function pt(p) {
  return `${Math.round(p[0] * 10) / 10},${Math.round(p[1] * 10) / 10}`;
}

function fmtTime(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(s / 60);
  if (m > 0) return `${m}m ${String(s % 60).padStart(2, "0")}s`;
  return `${s}s`;
}
