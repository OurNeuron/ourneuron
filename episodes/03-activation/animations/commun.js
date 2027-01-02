// Base commune, reprise de montage_02 : projection, matières, décor, sous-titres.
// dessiner(t) ne dépend que du temps t. Tous les instants viennent de plan.py.
const W = 1080, H = 1920, POLICE = '"Ubuntu Sans", Ubuntu, "Noto Sans", sans-serif';
const ECH = Math.max(1, Math.round(window.devicePixelRatio || 1));
const toile = e => { e.width = W * ECH; e.height = H * ECH; e.getContext("2d").setTransform(ECH, 0, 0, ECH, 0, 0); return e; };
const ecran = toile(document.getElementById("dessin")).getContext("2d"), arriere = toile(document.getElementById("fond")).getContext("2d");
const couche = toile(document.createElement("canvas"));
const el = id => document.getElementById(id), CADRE = el("cadre");
let c = ecran;

const PAL = { saphir: ["#649CF0", "#C4DFFF"], ambre: ["#D8A45D", "#FFE4B5"], jade: ["#64B8A0", "#C9F4DF"], amethyste: ["#A18AD5", "#E4D5FF"], cuivre: ["#CB8068", "#FFD3BD"], titane: ["#ADB8C1", "#F2F5F7"] };
const TEXTE = "#E8E6DF", SECOND = "#B5B5B1", COUL = ["titane", "saphir", "amethyste", "jade"];
const borne = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), doux = x => { x = borne(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const pas = (t, a, d = .6) => doux((t - a) / d), mix = (a, b, k) => a + (b - a) * k;
const ressort = (t, a, d = .7) => { const x = borne((t - a) / d); return x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.pow(1 - x, 3) * Math.cos(x * 4.2); };
const hasard = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const rgba = (h, a) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${a})`;
const PL = Object.fromEntries(D.T.plans.map(p => [p.n, p])), M = (n, s) => PL[n].d + s - PL[n].a, LOGO = D.T.logo, FIN = D.T.duree;
const env = t => { const i = t * 30, k = Math.floor(i), v = j => D.env[borne(j, 0, D.env.length - 1)] || 0; return mix(v(k), v(k + 1), i - k); };
const souffle = t => (env(t - .06) + env(t) + env(t + .06)) / 3;
const choc = t => D.T.plans.reduce((m, p) => Math.max(m, t >= p.fort ? Math.exp(-(t - p.fort) * 3.2) : 0), t >= LOGO ? 1.4 * Math.exp(-(t - LOGO) * 2) : 0);

// ---------- Projection commune ----------
const DP = 2200;
function pose({ x = 0, y = 0, z = 0, rx = 0, ry = 0, s = 1 } = {}) {
  const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
  const f = (u, v, w = 0) => {
    u *= s; v *= s; w *= s; const a = u * cy + w * sy, b = -u * sy + w * cy, e = v * cx - b * sx, g = v * sx + b * cx;
    const k = DP / Math.max(120, DP - g - z); return [540 + (a + x) * k, 960 + (e + y - 160) * k, k * s, g + z];
  };
  f.css = `translate3d(${x}px,${y}px,${z}px) rotateX(${rx}rad) rotateY(${ry}rad) scale3d(${s},${s},${s})`; return f;
}
// ---------- Matière ----------
function texte(s, x, y, taille, { a = 1, col = TEXTE, gras = 600, al = "center", esp = 0 } = {}) {
  if (a <= .004) return; c.save(); c.globalAlpha *= a; c.fillStyle = col; c.textAlign = al; c.textBaseline = "middle"; c.letterSpacing = esp + "px"; c.font = `${gras} ${taille}px ${POLICE}`; c.fillText(s, x, y); c.restore();
}
function halo(x, y, r, col, a) { if (a <= .004) return; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(col, a)); g.addColorStop(.4, rgba(col, a * .32)); g.addColorStop(1, rgba(col, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
function sphere(x, y, r, pal, act = .4, a = 1) {
  if (a <= .004 || r < .5) return; const [b, l] = PAL[pal]; c.save(); c.globalAlpha *= a;
  halo(x, y, r * 2.4, b, .42 * act);
  let g = c.createRadialGradient(x - r * .35, y - r * .4, r * .08, x, y, r);
  g.addColorStop(0, rgba(l, .62)); g.addColorStop(.38, rgba(b, .30)); g.addColorStop(.8, rgba(b, .16)); g.addColorStop(1, rgba(b, .62));
  c.fillStyle = "rgba(16,16,17,.55)"; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.fillStyle = g; c.fill();
  c.strokeStyle = rgba(l, .8); c.lineWidth = Math.max(1.2, r * .04); c.stroke();
  if (r > 9) { c.strokeStyle = rgba(l, .26); c.beginPath(); c.arc(x + r * .03, y + r * .04, r * .82, 0, 7); c.stroke(); }
  g = c.createRadialGradient(x, y, 0, x, y, r * .55); g.addColorStop(0, rgba(l, .2 + .8 * borne(act))); g.addColorStop(1, rgba(b, 0)); c.fillStyle = g; c.beginPath(); c.arc(x, y, r * .55, 0, 7); c.fill();
  c.strokeStyle = "rgba(255,255,245,.8)"; c.lineWidth = Math.max(1.2, r * .075); c.lineCap = "round"; c.beginPath(); c.arc(x, y, r * .7, Math.PI * 1.1, Math.PI * 1.42); c.stroke();
  c.strokeStyle = rgba(b, .5); c.beginPath(); c.arc(x, y, r * .8, Math.PI * .2, Math.PI * .45); c.stroke(); c.restore();
}
function lien(p, q, pal, ep = 6, a = 1, imp = -1) {
  if (a <= .004) return; const [b, l] = PAL[pal], k = (p[2] + q[2]) / 2; ep *= k; c.save(); c.globalAlpha *= a; c.lineCap = "round";
  for (const [e, s] of [[ep, rgba(b, .2)], [Math.max(1.1, ep * .26), rgba(l, .5)]]) { c.lineWidth = e; c.strokeStyle = s; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); }
  if (imp > 0 && imp < 1) halo(mix(p[0], q[0], imp), mix(p[1], q[1], imp), 19 * k, l, Math.sin(imp * Math.PI)); c.restore();
}
function face(pts, remp, bord, ep = 2) { c.beginPath(); pts.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); if (remp) { c.fillStyle = remp; c.fill(); } if (bord) { c.strokeStyle = bord; c.lineWidth = ep; c.lineJoin = "round"; c.stroke(); } }
function boite(P, x, y, z, w, h, d, col, clair, op = .3, bord = .7, ep = 2) {   // x,y : centre ; z : face arrière
  const X = [x - w / 2, x + w / 2], Y = [y - h / 2, y + h / 2], Z = [z, z + d], q = (i, j, k) => P(X[i], Y[j], Z[k]);
  const F = [[[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], .45], [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0], .7], [[1, 0, 0], [1, 0, 1], [1, 1, 1], [1, 1, 0], .55], [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1], 1.5], [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1], .4], [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1], 1]];
  F.map(f => { const p = f.slice(0, 4).map(v => q(...v)); return [p, p.reduce((s, v) => s + v[3], 0), f[4]]; }).sort((a, b) => a[1] - b[1]).forEach(([p, , k]) => face(p, rgba(col, borne(op * k)), bord ? rgba(clair, bord) : null, ep));
}
function plaque(P, x, y, z, w, h, pal, a = 1) { const [b, l] = PAL[pal], p = [P(x - w / 2, y - h / 2, z), P(x + w / 2, y - h / 2, z), P(x + w / 2, y + h / 2, z), P(x - w / 2, y + h / 2, z)]; c.save(); c.globalAlpha *= a; const g = c.createLinearGradient(p[0][0], p[0][1], p[2][0], p[2][1]); g.addColorStop(0, rgba(l, .15)); g.addColorStop(.35, rgba(b, .05)); g.addColorStop(1, rgba(b, .10)); face(p, g, rgba(l, .38), 1.6); c.restore(); }
function etiquette(s, x, y, a, pal = "saphir", taille = 40) {   // petite plaque de verre avec tranche
  if (a <= .004) return; c.save(); c.globalAlpha *= borne(a); c.font = `600 ${taille}px ${POLICE}`; const l = c.measureText(s).width + taille * 1.7, h = taille * 1.75, X = x - l / 2, Y = y - h / 2 + (1 - borne(a)) * 18, [b, r] = PAL[pal];
  c.fillStyle = "rgba(0,0,0,.35)"; c.beginPath(); c.roundRect(X + 5, Y + 9, l, h, h / 2); c.fill(); c.fillStyle = rgba(b, .5); c.beginPath(); c.roundRect(X, Y + 5, l, h, h / 2); c.fill();
  c.fillStyle = "rgba(24,25,28,.93)"; c.beginPath(); c.roundRect(X, Y, l, h, h / 2); c.fill(); c.strokeStyle = rgba(r, .6); c.lineWidth = 1.8; c.stroke();
  c.fillStyle = r; c.beginPath(); c.arc(X + taille * .62, Y + h / 2, taille * .13, 0, 7); c.fill(); c.fillStyle = "#F4F2EC"; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText(s, X + taille * .98, Y + h / 2 + 1); c.restore();
}
function statut(s, a) { if (a <= .004) return; c.save(); c.globalAlpha *= borne(a) * .8; c.font = `500 29px ${POLICE}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = SECOND; c.fillText(s, 540, 1478); c.restore(); }

// ---------- Décor continu : il ne s'arrête jamais, ce qui lie toutes les scènes ----------
const POUSS = Array.from({ length: 90 }, (_, i) => [hasard(i) * 2600 - 1300, hasard(i + 200) * 3000 - 1500, hasard(i + 400) * 3000, .4 + hasard(i + 600)]);
function decor(t) {
  c = arriere; const e = souffle(t), k = choc(t);
  const g = c.createRadialGradient(W * (.36 + .06 * Math.sin(t * .11)), H * .30, 40, W * .5, H * .48, 1300);
  const v = Math.round(38 + 9 * e + 9 * k); g.addColorStop(0, `rgb(${v},${v},${v + 3})`); g.addColorStop(.45, "#19191B"); g.addColorStop(1, "#0F0F10"); c.fillStyle = g; c.fillRect(0, 0, W, H);
  POUSS.forEach(([x, y, z, s], i) => { const Z = (z + t * 70) % 3000 - 2400, q = DP / (DP - Z), X = 540 + (x + 40 * Math.sin(t * .1)) * q, Y = 960 + y * q, a = Math.min(1, (Z + 2400) / 700, (600 - Z) / 500) * (.10 + .22 * e + .2 * k); if (a > .01) { c.fillStyle = `rgba(196,214,236,${a})`; c.beginPath(); c.arc(X, Y, 2.3 * s * q, 0, 7); c.fill(); } });
  c = ecran;
}

const suivi = t => D.suivi[Math.round(t * 30)];

const cles = (t, K) => { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i], b = K[Math.min(i + 1, K.length - 1)], k = b === a ? 0 : doux((t - a[0]) / (b[0] - a[0])), o = {}; for (const n in a[1]) o[n] = mix(a[1][n], b[1][n], k); return o; };
// ---------- Réseau en couches de verre ----------
function reseau3d(P, couches, { ec = 330, pas: py = 150, r = 40, a = 1, act = () => .5, col = COUL, imp = null, plaques = true, larg = 250 } = {}) {
  const n = couches.length, N = couches.map((m, k) => Array.from({ length: m }, (_, i) => [(k - (n - 1) / 2) * ec, (i - (m - 1) / 2) * py, 0, k, i])), O = [];
  N.forEach((L, k) => { if (plaques) O.push([P((k - (n - 1) / 2) * ec, 0, 0)[3] - 2, () => { const h = couches[k] * py + 60, x = (k - (n - 1) / 2) * ec, l = larg / 2, q = [P(x, -h / 2, -l), P(x, -h / 2, l), P(x, h / 2, l), P(x, h / 2, -l)], g = c.createLinearGradient(q[0][0], q[0][1], q[2][0], q[2][1]), [b, w] = PAL[col[k % col.length]]; g.addColorStop(0, rgba(w, .16)); g.addColorStop(.4, rgba(b, .05)); g.addColorStop(1, rgba(b, .13)); c.save(); c.globalAlpha *= a; face(q, g, rgba(w, .42), 1.6); c.restore(); }]);
    if (k < n - 1) L.forEach(p => N[k + 1].forEach(q => { const u = P(...p), v = P(...q), h = hasard(p[4] * 17 + q[4] * 5 + k * 31); O.push([Math.min(u[3], v[3]) - 1, () => lien(u, v, "titane", 2 + 7 * h, a * .62, imp ? imp(k, h) : -1)]); }));
    L.forEach(p => { const u = P(p[0], p[1], 0); O.push([u[3], () => sphere(u[0], u[1], r * u[2], col[k % col.length], act(k, p[4]), a)]); }); });
  O.sort((x, y) => x[0] - y[0]).forEach(o => o[1]());
}

// Sous-titres : chaque mot s'éclaire à l'instant où il est dit.
function sousTitre(t) {
  const s = D.T.st.find(s => t >= s.d && t < s.f); if (!s) return; const taille = 62; c.save(); c.font = `700 ${taille}px ${POLICE}`; c.textBaseline = "middle"; c.textAlign = "left"; c.lineJoin = "round";
  const mots = []; s.m.forEach(([m, f, q]) => { if (/^[?!:]$/.test(m) && mots.length) mots[mots.length - 1][0] += "\u00a0" + m; else mots.push([m, f, q]); });
  const lg = mots.map(m => c.measureText(m[0]).width), esp = c.measureText(" ").width, tot = lg.reduce((a, b) => a + b + esp, -esp), nl = Math.ceil(tot / 900), but = tot / nl * 1.06, L = [[]]; let l = 0;
  mots.forEach((m, i) => { if (l && (l + esp + lg[i] > 930 || (l + lg[i] * .5 > but && L.length < nl))) { L.push([]); l = 0; } L[L.length - 1].push(i); l += (l ? esp : 0) + lg[i]; });
  const a = pas(t, s.d - .02, .16) * (1 - pas(t, s.f - .1, .1));
  L.forEach((g, i) => { let x = 540 - (g.reduce((q, j) => q + lg[j], 0) + esp * (g.length - 1)) / 2; const y = 1600 + (i - (L.length - 1) / 2) * 80; g.forEach(j => { const [m, f, q] = mots[j]; c.globalAlpha = a; c.lineWidth = 11; c.strokeStyle = "rgba(14,14,15,.72)"; c.strokeText(m, x, y); c.globalAlpha = a * mix(.40, 1, pas(t, q - .1, .2)); c.fillStyle = f ? "#8DB9FA" : "#F6F4EE"; c.fillText(m, x, y); x += lg[j] + esp; }); }); c.restore();
}
