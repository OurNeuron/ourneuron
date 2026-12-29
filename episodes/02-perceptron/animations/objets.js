// Objets du cours, en 2,5D : mangue, main, fiche, équation, neurone, réglages, ordinateur.
// Légende stable dans toute la vidéo : ambre = couleur (x₁), améthyste = toucher (x₂),
// saphir = poids, cuivre = biais, jade = oui, titane = non (éteint, jamais « rouge »).
const PX1 = "ambre", PX2 = "amethyste", PW = "saphir", PB = "cuivre", OUI = "jade", NON = "titane";
// Instant du k-ième mot de la prise n qui commence par ce texte.
const mot = (n, m, k = 0) => { const l = PL[n].mots.filter(q => q[2].toLowerCase().startsWith(m.toLowerCase())); if (!l[k]) throw new Error(`mot introuvable : ${n} ${m} ${k}`); return l[k][0]; };
const deb = n => PL[n].d, fin = n => PL[n].f, fort = n => PL[n].fort;
const vis = (t, a, b, e = .5, s = .45) => pas(t, a, e) * (1 - pas(t, b, s));
const groupe = (a, f) => { if (a <= .004) return; c.save(); c.globalAlpha *= borne(a); f(); c.restore(); };
const camera = (t, a, b, o = {}) => { const k = borne((t - a) / (b - a)), e = 1 - pas(t, a - .4, 1.3), { y = 0, x = 0, rx = .10, ry = [-.22, .16], z = [0, 90], s = 1 } = o; return pose({ x, y, z: mix(z[0], z[1], k) - 420 * e, rx: rx + .08 * e, ry: mix(ry[0], ry[1], k) - .35 * e, s }); };
const melange = (h1, h2, k) => { const v = i => Math.round(mix(parseInt(h1.slice(i, i + 2), 16), parseInt(h2.slice(i, i + 2), 16), k)).toString(16).padStart(2, "0"); return "#" + v(1) + v(3) + v(5); };

// ---------- Mangue : enveloppe translucide, noyau visible, reflet d'atelier ----------
function cheminMangue(r, creux = 0) {
  c.beginPath(); c.moveTo(-.10 * r, -.98 * r);
  c.bezierCurveTo(.44 * r, -1.12 * r, .94 * r, -.66 * r, (.92 - .20 * creux) * r, (-.06) * r);
  c.bezierCurveTo((.90 - .06 * creux) * r, .50 * r, .34 * r, .92 * r, -.16 * r, 1.0 * r);
  c.bezierCurveTo(-.52 * r, 1.06 * r, -.76 * r, .70 * r, -.77 * r, .16 * r); c.bezierCurveTo(-.78 * r, -.38 * r, -.56 * r, -.88 * r, -.10 * r, -.98 * r); c.closePath();
}
function mangue(x, y, r, { mur = .8, a = 1, xray = .45, creux = 0, rot = .16, taches = 0, eteint = 0, tige = 1, lueur = 0 } = {}) {
  if (a <= .004 || r < 1) return; let base = mur < .5 ? melange("#6E9A55", "#C9A24B", mur * 2) : melange("#C9A24B", "#E08F45", (mur - .5) * 2), joue = mur < .4 ? melange("#5B8A50", "#C98F4A", mur / .4) : melange("#D9824B", "#C4573F", (mur - .4) / .6); base = melange(base, "#7E868C", eteint); joue = melange(joue, "#6B7278", eteint);
  c.save(); c.globalAlpha *= a; c.translate(x, y);
  c.fillStyle = "rgba(0,0,0,.34)"; c.beginPath(); c.ellipse(r * .08, r * 1.10, r * .72, r * .13, 0, 0, 7); c.fill();
  if (lueur > 0) halo(0, 0, r * 1.9, base, .4 * lueur);
  c.rotate(rot); c.transform(1, 0, 0, 1, 0, 0);
  if (tige) { c.strokeStyle = "#7A6248"; c.lineWidth = r * .07; c.lineCap = "round"; c.beginPath(); c.moveTo(-.08 * r, -.95 * r); c.quadraticCurveTo(-.10 * r, -1.14 * r, .04 * r, -1.22 * r); c.stroke(); }
  cheminMangue(r, creux); c.fillStyle = "rgba(20,20,22,.96)"; c.fill();
  let g = c.createRadialGradient(-.34 * r, -.42 * r, r * .06, 0, 0, r * 1.25); g.addColorStop(0, rgba(melange(base, "#FFF3D6", .55), .95)); g.addColorStop(.34, rgba(base, .92 - .30 * xray)); g.addColorStop(.78, rgba(joue, .86 - .30 * xray)); g.addColorStop(1, rgba(melange(joue, "#1a1210", .45), .95)); c.fillStyle = g; c.fill();
  c.save(); cheminMangue(r, creux); c.clip();
  g = c.createRadialGradient(.5 * r, .35 * r, 0, .5 * r, .35 * r, r * .9); g.addColorStop(0, rgba(joue, .55)); g.addColorStop(1, rgba(joue, 0)); c.fillStyle = g; c.fillRect(-r * 1.2, -r * 1.3, r * 2.4, r * 2.6);
  if (xray > 0) { c.globalAlpha *= xray; g = c.createRadialGradient(-.12 * r, -.05 * r, r * .05, 0, .06 * r, r * .62); g.addColorStop(0, "rgba(255,240,205,.75)"); g.addColorStop(.7, "rgba(214,170,110,.42)"); g.addColorStop(1, "rgba(120,80,50,.10)"); c.fillStyle = g; c.beginPath(); c.ellipse(0, .06 * r, r * .34, r * .60, .08, 0, 7); c.fill(); c.strokeStyle = "rgba(255,236,200,.55)"; c.lineWidth = Math.max(1, r * .014); c.stroke(); for (let i = -2; i < 3; i++) { c.beginPath(); c.moveTo(i * r * .085, -.42 * r); c.quadraticCurveTo(i * r * .16, .05 * r, i * r * .085, .54 * r); c.stroke(); } c.globalAlpha /= xray; }
  if (taches > 0) [[.34, -.38, .07], [.46, .10, .10], [.10, .55, .06], [-.42, .30, .08], [.22, .28, .05], [-.30, -.48, .05]].forEach(([u, v, q], i) => { c.fillStyle = `rgba(58,34,24,${.75 * borne(taches * 6 - i)})`; c.beginPath(); c.ellipse(u * r, v * r, q * r, q * r * .75, i, 0, 7); c.fill(); });
  c.restore(); cheminMangue(r, creux); c.strokeStyle = rgba("#FFF0D2", .62); c.lineWidth = Math.max(1.4, r * .020); c.stroke(); c.save(); c.scale(.93, .93); cheminMangue(r, creux); c.strokeStyle = rgba("#FFE4B5", .20); c.stroke(); c.restore();
  c.strokeStyle = "rgba(255,253,242,.80)"; c.lineWidth = r * .055; c.lineCap = "round"; c.beginPath(); c.ellipse(-.06 * r, -.02 * r, r * .62, r * .78, 0, Math.PI * 1.10, Math.PI * 1.34); c.stroke(); c.strokeStyle = "rgba(196,223,255,.28)"; c.lineWidth = r * .03; c.beginPath(); c.ellipse(0, 0, r * .72, r * .86, 0, .25, .95); c.stroke(); c.restore();
}

// ---------- Main X-Ray : 21 articulations, phalanges et os visibles ----------
const DOIGTS = [[-62, 20, -2.55, 58, 44, 34], [-44, -78, -1.78, 66, 42, 32], [-10, -90, -1.60, 74, 47, 34], [24, -82, -1.44, 68, 43, 32], [54, -62, -1.24, 52, 34, 28]];
function main3d(P, { x = 0, y = 0, z = 0, s = 1, rot = 0, plie = 0, miroir = 1, a = 1, pal = "titane" } = {}) {   // plie : 0 ouverte, 1 fermée ; nombre ou liste de 5
  if (a <= .004) return; const cr = Math.cos(rot), sr = Math.sin(rot), T = (u, v, w) => { u *= miroir * s; v *= s; return P(x + u * cr - v * sr, y + u * sr + v * cr, z + w * s); }, C = DOIGTS.map((d, i) => { const k = Array.isArray(plie) ? plie[i] : plie, p = [[d[0], d[1], 0]]; let b = 0; d.slice(3).forEach((l, j) => { b += k * [.75, 1.25, .8][j]; const q = p[p.length - 1]; p.push([q[0] + Math.cos(d[2]) * l * Math.cos(b), q[1] + Math.sin(d[2]) * l * Math.cos(b), q[2] + l * Math.sin(b)]); }); return p.map(q => T(...q)); });
  const paume = [[-30, 112], [-58, 60], [-66, 14], [-52, -74], [-10, -88], [26, -80], [58, -58], [62, 10], [44, 72], [34, 112]].map(q => T(q[0], q[1], 0)), bras = [[-30, 108], [34, 108], [40, 250], [-38, 250]].map(q => T(q[0], q[1], 0)), k = P(x, y, z)[2] * s, [b, l] = PAL[pal];
  const tracer = (ep, col) => { c.strokeStyle = col; c.fillStyle = col; c.lineCap = c.lineJoin = "round"; for (const S of [bras, paume]) { c.lineWidth = Math.max(1, ep - 20 * k); c.beginPath(); S.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); c.fill(); c.stroke(); } C.forEach((d, i) => { c.lineWidth = ep - (i === 4 ? 5 * k : i ? 2 * k : -2 * k); c.beginPath(); d.forEach((q, j) => j ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke(); }); };
  c.save(); c.globalAlpha *= a; tracer(35 * k, rgba(l, .9)); tracer(30.5 * k, "#1d2023"); tracer(30.5 * k, rgba(b, .20)); tracer(22 * k, rgba(b, .13));
  const o = T(0, 96, 0); c.lineCap = "round"; C.forEach((d, i) => { const L = [o, ...d]; for (let j = i ? 0 : 0; j < L.length - 1; j++) { const p = L[j], q = L[j + 1], u = .12; c.strokeStyle = "rgba(242,240,230,.62)"; c.lineWidth = (j ? 7 : 6) * k; c.beginPath(); c.moveTo(mix(p[0], q[0], u), mix(p[1], q[1], u)); c.lineTo(mix(p[0], q[0], 1 - u), mix(p[1], q[1], 1 - u)); c.stroke(); } d.forEach(q => { c.fillStyle = "rgba(255,252,240,.85)"; c.beginPath(); c.arc(q[0], q[1], 4.6 * k, 0, 7); c.fill(); }); });
  c.restore(); return C;
}

// ---------- Fiche d'une mangue : notes, puis poids ----------
function rondes(P, x, y, z, n, pal, a, t, t0) { const [b, l] = PAL[pal]; for (let i = 0; i < 5; i++) { const q = P(x + i * 46, y, z), v = i < n ? ressort(t, t0 + i * .07, .4) : 0; c.save(); c.globalAlpha *= a; c.strokeStyle = rgba(l, .45); c.lineWidth = 2.2; c.beginPath(); c.arc(q[0], q[1], 15 * q[2], 0, 7); c.stroke(); if (v > 0) { halo(q[0], q[1], 30 * q[2], b, .3 * borne(v)); c.fillStyle = rgba(b, .95); c.beginPath(); c.arc(q[0], q[1], 12.5 * q[2] * borne(v, 0, 1.15), 0, 7); c.fill(); c.fillStyle = rgba(l, .8); c.beginPath(); c.arc(q[0] - 4 * q[2], q[1] - 4 * q[2], 3.6 * q[2], 0, 7); c.fill(); } c.restore(); } }
// o : x, y, z, notes [couleur, toucher], tn (instants des notes), tx (étiquettes x), poids, tw, titre, rep, trep
function fiche(P, t, o) {
  const { x = 0, y = 0, z = 0, notes = [4, 3], tn = [-9, -9], tx = [-9, -9], poids = null, tw = [99999, 99999], a = 1, titre = "", rep = null, trep = 0, tl = [-9, -9], hl = [0, 0], legende = 0 } = o, l = 800, h = 330; if (a <= .004) return;
  c.save(); c.globalAlpha *= a; boite(P, x, y, z - 24, l, h, 22, "#2A2D31", "#F2F5F7", .92, .55, 2); plaque(P, x, y, z, l, h, "titane", 1);
  if (titre) { const q = P(x, y - h / 2 - 44, z); texte(titre, q[0], q[1], 38 * q[2], { col: SECOND, gras: 600 }); }
  [["couleur", "x₁", PX1], ["toucher", "x₂", PX2]].forEach(([nom, et, pal], i) => {
    const Y = y - 76 + i * 152, al = pas(t, tl[i], .4); if (al <= 0) return; c.save(); c.globalAlpha *= al; if (hl[i] > 0) { const q = [P(x - l / 2 + 12, Y - 66, z + 2), P(x + l / 2 - 12, Y - 66, z + 2), P(x + l / 2 - 12, Y + 66, z + 2), P(x - l / 2 + 12, Y + 66, z + 2)]; face(q, rgba(PAL[pal][0], .16 * hl[i]), rgba(PAL[pal][1], .8 * hl[i]), 3); }
    const q = P(x - 368, Y, z + 4); texte(nom, q[0], q[1] - (legende ? 14 : 0), 44 * q[2], { al: "left", gras: 700, col: PAL[pal][1] }); if (legende > 0) texte(i ? "0 dure · 5 molle" : "0 verte · 5 orange", q[0], q[1] + 34 * q[2], 30 * q[2], { al: "left", gras: 500, col: SECOND, a: legende });
    const pp = poids ? pas(t, tw[0] - .4, .6) : 0; rondes(P, x - 78 - 24 * pp, Y, z + 6, notes[i], pal, pas(t, tl[i] + .1, .4), t, tn[i]);
    const v = pas(t, tn[i], .35), r = P(x + 190 - 24 * pp, Y, z + 8); texte(String(notes[i]), r[0], r[1], 74 * r[2], { a: v, gras: 800 }); const e = P(x + 268 + 76 * (1 - pp) - 24 * pp, Y, z + 24); etiquette(et, e[0], e[1], pas(t, tx[i], .35) * (1 - pp * .999), pal, 38);
    if (poids) { const e = ressort(t, tw[i], .5), w = P(x + 322, Y, z + 20); if (e > 0) { c.save(); c.globalAlpha *= borne(e); boite(P, x + 322, Y, z + 2, 128, 96, 26, PAL[PW][0], PAL[PW][1], .55, .8, 2); texte("× " + poids[i], w[0], w[1], 60 * w[2] * borne(e, 0, 1.1), { gras: 800 }); c.restore(); } }
    c.restore();
  });
  if (rep) { const v = ressort(t, trep, .5), q = P(x + l / 2 - 40, y - h / 2, z + 40); if (v > 0) sceau(q[0], q[1], rep, borne(v), 58 * q[2]); } c.restore();
}
// Réponse oui / non : forme + mot, jamais la couleur seule.
function sceau(x, y, rep, a, taille = 56) { if (a <= .004) return; const pal = rep === "oui" ? OUI : NON, [b, l] = PAL[pal], w = taille * 3.95, h = taille * 1.55; c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(mix(1.25, 1, a), mix(1.25, 1, a)); if (rep === "oui") halo(0, 0, w * .9, b, .45); c.fillStyle = "rgba(0,0,0,.4)"; c.beginPath(); c.roundRect(-w / 2 + 5, -h / 2 + 9, w, h, h / 2); c.fill(); c.fillStyle = rep === "oui" ? melange(b, "#101011", .45) : "#2b2e32"; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, h / 2); c.fill(); c.strokeStyle = l; c.lineWidth = 3; c.stroke();
  c.lineCap = c.lineJoin = "round"; c.lineWidth = taille * .13; c.beginPath(); const X = -w / 2 + h * .56, u = taille * .22; if (rep === "oui") { c.moveTo(X - u, 0); c.lineTo(X - u * .2, u * .8); c.lineTo(X + u * 1.1, -u * .9); } else { c.moveTo(X - u * .8, -u * .8); c.lineTo(X + u * .8, u * .8); c.moveTo(X + u * .8, -u * .8); c.lineTo(X - u * .8, u * .8); } c.stroke(); texte(rep.toUpperCase(), taille * .58, 2, taille * .86, { gras: 800, col: "#FFFFFF" }); c.restore(); }

// ---------- Équation : chaque morceau arrive quand la voix le dit ----------
// morceaux : [texte, palette ou null, instant, options { val, tv, sous, ts, hl }]
function equation(M, y, taille, t, { a = 1, x = 540, max = 980, cadre = 0 } = {}) {
  if (a <= .004) return []; c.save(); c.globalAlpha *= a; c.font = `700 ${taille}px ${POLICE}`; const es = taille * .24, l = M.map(m => c.measureText(m[0]).width), tot = l.reduce((p, q) => p + q + es, -es), k = Math.min(1, max / tot), R = []; let X = x - tot * k / 2;
  if (cadre > 0) { c.save(); c.globalAlpha *= cadre; c.fillStyle = "rgba(27,27,29,.86)"; c.beginPath(); c.roundRect(X - 40, y - taille * .95 * k, tot * k + 80, taille * 1.9 * k, 26); c.fill(); c.strokeStyle = rgba(PAL.titane[1], .4); c.lineWidth = 2; c.stroke(); c.restore(); }
  M.forEach(([s, pal, ti, o = {}], i) => { const e = ressort(t, ti - .08, .42), cx = X + l[i] * k / 2, tk = taille * k; R.push([cx, y, l[i] * k]); if (e > 0) { const col = pal ? PAL[pal][1] : TEXTE, h = Math.exp(-Math.max(0, t - ti) * 2.6) + (o.hl || 0); if (h > .02) halo(cx, y, tk * 1.25, pal ? PAL[pal][0] : "#C4DFFF", .5 * borne(h)); texte(s, cx, y + 24 * (1 - borne(e)), tk * mix(.7, 1, Math.min(e, 1.08)), { a: borne(e), gras: 700, col });
      if (o.sous !== undefined && t > o.ts) { const v = ressort(t, o.ts, .45); c.strokeStyle = rgba(col, .8 * borne(v)); c.lineWidth = 4; c.lineCap = "round"; const w = (o.large || l[i]) * k / 2, xx = cx + (o.dec || 0) * k; c.beginPath(); c.moveTo(xx - w, y + tk * .60); c.lineTo(xx + w, y + tk * .60); c.stroke(); texte(o.sous, xx, y + tk * 1.62, tk * (o.ps || .95), { a: borne(v), gras: 800, col }); } }
    X += (l[i] + es) * k; }); c.restore(); return R;
}
const jet = (n, L) => { const vu = {}; return L.map(([s, pal, m, o]) => { if (typeof m === "number") return [s, pal, m, o]; const k = vu[m] || 0; vu[m] = k + 1; return [s, pal, mot(n, m, k), o]; }); };   // instants pris dans la voix

// ---------- Neurone complet : entrées, poids, somme, activation, sortie ----------
function neurone(P, t, { x = 0, y = 0, z = 0, s = 1, ent = [["x₁", PX1], ["x₂", PX2]], te = [-9, -9], tp = [-9, -9], pd = ["w₁", "w₂"], tb = -9, bi = "b", ts = -9, coeur = "Σ", act = .6, tsort = -9, sortie = "", palS = OUI, imp = 1, retour = 0, a = 1 } = {}) {
  if (a <= .004) return; c.save(); c.globalAlpha *= a; const Q = (u, v, w = 0) => P(x + u * s, y + v * s, z + w * s), n = ent.length, S = Q(40, 0, 0), O = Q(390, 0, 0), f = t * .8 % 1, vs = ressort(t, ts, .6), E = ent.map((_, i) => Q(-350, (i - (n - 1) / 2) * 300, (i - (n - 1) / 2) * 70));
  ent.forEach(([e, pal], i) => { const v = pas(t, tp[i], .5); if (v > 0) { const q = Q(-350 + 330 * v, (i - (n - 1) / 2) * 300 * (1 - .85 * v), 0); lien(E[i], v < 1 ? q : S, PW, [12, 22][i % 2] * s, 1, imp && t > tp[i] + .5 ? f : -1); const m = [mix(E[i][0], S[0], .46), mix(E[i][1], S[1], .46) - 8]; etiquette(pd[i], m[0], m[1], v, PW, 38 * S[2] * s); } });
  if (t > tsort) lien(S, O, palS, 18 * s, pas(t, tsort, .5), imp ? f : -1);
  ent.forEach(([e, pal], i) => { const v = ressort(t, te[i], .55); if (v > 0) { sphere(E[i][0], E[i][1], 74 * s * E[i][2] * borne(v, 0, 1.1), pal, .55); texte(e, E[i][0], E[i][1], 52 * s * E[i][2], { a: borne(v), gras: 800 }); } });
  if (vs > 0) { sphere(S[0], S[1], 128 * s * S[2] * borne(vs, 0, 1.08), "saphir", act); texte(coeur, S[0], S[1], (coeur.length > 2 ? 50 : 84) * s * S[2], { a: borne(vs), gras: 800 }); }
  const vb = ressort(t, tb, .5); if (vb > 0) { const q = Q(40, -230, 0); lien([q[0], q[1] + 30, q[2]], [S[0], S[1] - 120 * s * S[2], S[2]], PB, 14 * s, borne(vb), -1); etiquette(bi, q[0], q[1], borne(vb), PB, 40 * s * S[2]); }
  const vo = ressort(t, tsort + .2, .5); if (vo > 0) { sphere(O[0], O[1], 78 * s * O[2] * borne(vo, 0, 1.08), palS, .9); texte(sortie, O[0], O[1], (sortie.length > 2 ? 42 : 54) * s * O[2], { a: borne(vo), gras: 800 }); }
  if (retour > 0) { c.save(); c.setLineDash([16, 16]); c.lineDashOffset = -t * 60; c.strokeStyle = PAL.titane[1]; c.lineWidth = 5; c.lineCap = "round"; c.beginPath(); const q = Q(390, 110, 0), r = Q(40, 430, 0), m = Q(-160, 170, 0), N = 40; for (let i = 0; i <= N * retour; i++) { const u = i / N, X = (1 - u) ** 2 * q[0] + 2 * u * (1 - u) * r[0] + u * u * m[0], Y = (1 - u) ** 2 * q[1] + 2 * u * (1 - u) * (r[1] + 60) + u * u * m[1]; i ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.stroke(); c.restore(); }
  c.restore(); return { S, O, E };
}
// Réseau de trois neurones : deux qui regardent, un qui décide.
function trio(P, t, { x = 0, y = 0, s = 1, a = 1, v = [1, 1, 1], act = [.6, .6, .6], noms = null, liens = 1, imp = -1, coul = ["saphir", "saphir", "jade"], signes = 0, vn = null } = {}) {
  if (a <= .004) return; c.save(); c.globalAlpha *= a; const N = [[-190, -170, 60], [-190, 170, -60], [210, 0, 0]].map(q => P(x + q[0] * s, y + q[1] * s, q[2] * s)); [0, 1].forEach(i => { lien(N[i], N[2], i && signes ? "cuivre" : "saphir", 17 * s, liens * v[i] * v[2], imp); if (signes) texte(i ? "− 1" : "+ 1", mix(N[i][0], N[2][0], .5), mix(N[i][1], N[2][1], .5) + (i ? 44 : -44) * s, 38 * s, { a: signes * v[2], col: i ? PAL.cuivre[1] : PAL.saphir[1], gras: 700 }); });
  N.forEach((q, i) => { sphere(q[0], q[1], 98 * s * q[2] * v[i], coul[i], act[i]); if (noms && noms[i]) noms[i].split("\n").forEach((l, j, L) => texte(l, q[0], q[1] + (j - (L.length - 1) / 2) * 38 * s, 33 * s * q[2], { a: vn ? vn[i] : v[i], gras: 700 })); }); c.restore(); return N;
}

// ---------- Ordinateur portable, réglages, panneau de code ----------
function ordinateur(P, x, y, z, s, allume, contenu) {
  const A = (u, v, w) => P(x + u * s, y + v * s, z + w * s); boite((u, v, w) => A(u, v, w), 0, 120, -40, 330, 16, 230, "#7E8890", "#F2F5F7", .42, .7, 2);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 9; j++) { const q = [A(-140 + j * 32, 111, -10 + i * 34), A(-116 + j * 32, 111, -10 + i * 34), A(-116 + j * 32, 111, 14 + i * 34), A(-140 + j * 32, 111, 14 + i * 34)]; face(q, "rgba(20,22,24,.75)", rgba(PAL.titane[1], .22), 1); }
  boite((u, v, w) => A(u, v, w), 0, 0, -58, 330, 220, 14, "#5b646b", "#F2F5F7", .6, .8, 2.2); const e = [A(-148, -96, -42), A(148, -96, -42), A(148, 96, -42), A(-148, 96, -42)]; face(e, "rgba(14,15,17,.96)", rgba(PAL.saphir[1], .3 + .5 * allume), 2); if (allume > 0) { const q = A(0, 0, -40); halo(q[0], q[1], 260 * s * q[2], PAL.saphir[0], .4 * allume); } if (contenu) contenu(A(0, 0, -38), s);
}
function reglage(x, y, r, nom, val, pal, { a = 1, vise = 0, angle = null, inconnu = 0 } = {}) {   // bouton rotatif gradué
  if (a <= .004) return; const [b, l] = PAL[pal], th = (angle === null ? borne(val / 10, -1, 1) * 2.1 : angle) - Math.PI / 2; c.save(); c.globalAlpha *= a; if (vise > 0) halo(x, y, r * 2.1, b, .5 * vise); c.fillStyle = "rgba(0,0,0,.35)"; c.beginPath(); c.ellipse(x + 6, y + r * .16, r * 1.02, r * 1.0, 0, 0, 7); c.fill();
  for (let i = -10; i <= 10; i++) { const u = i / 10 * 2.1 - Math.PI / 2; c.strokeStyle = rgba(l, i % 5 ? .3 : .75); c.lineWidth = i % 5 ? 2 : 3.4; c.beginPath(); c.moveTo(x + Math.cos(u) * r * 1.12, y + Math.sin(u) * r * 1.12); c.lineTo(x + Math.cos(u) * r * (i % 5 ? 1.2 : 1.26), y + Math.sin(u) * r * (i % 5 ? 1.2 : 1.26)); c.stroke(); }
  const g = c.createRadialGradient(x - r * .4, y - r * .45, r * .1, x, y, r * 1.1); g.addColorStop(0, "#5a636b"); g.addColorStop(.55, "#2d3236"); g.addColorStop(1, "#17191b"); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.strokeStyle = rgba(l, .8); c.lineWidth = 3; c.stroke(); c.strokeStyle = rgba(l, .25); c.beginPath(); c.arc(x, y, r * .80, 0, 7); c.stroke();
  c.strokeStyle = l; c.lineWidth = r * .09; c.lineCap = "round"; c.beginPath(); c.moveTo(x + Math.cos(th) * r * .72, y + Math.sin(th) * r * .72); c.lineTo(x + Math.cos(th) * r * .94, y + Math.sin(th) * r * .94); c.stroke();
  texte(inconnu > .5 ? "?" : (val < 0 ? "−" : "") + Math.abs(Math.round(val)), x, y + 2, r * .82, { gras: 800, col: l }); texte(nom, x, y + r * 1.52, r * .46, { gras: 700, col: l }); c.restore();
}
const MOTS_CLES = /^(def|if|else|for|in|return|print|range)$/;
function code(P, t, { x = 0, y = 0, z = 0, l = 900, lignes, titre, t0, vit = 90, hl = {}, sortie = [], ts = 1e9, a = 1, taille = 31 }) {
  if (a <= .004) return; const p = taille * 1.52, h = (lignes.length + sortie.length + 2.4) * p; c.save(); c.globalAlpha *= a; boite(P, x, y, z - 24, l, h + 40, 22, "#2A2D31", "#F2F5F7", .95, .5, 2); const q0 = P(x - l / 2 + 34, y - h / 2 + 14, z); [0, 1, 2].forEach(i => { c.fillStyle = [PAL.cuivre, PAL.ambre, PAL.jade][i][0]; c.beginPath(); c.arc(q0[0] + i * 30, q0[1], 9, 0, 7); c.fill(); }); texte(titre, q0[0] + 110, q0[1], 28 * q0[2], { al: "left", col: SECOND, gras: 500 });
  let n = (t - t0) * vit; const ecrire = (s, i, col) => { const Y = y - h / 2 + (i + 1.9) * p, q = P(x - l / 2 + 34, Y, z + 2); if (hl[i] && t > hl[i][0]) { const v = vis(t, hl[i][0], hl[i][1], .25, .3); face([P(x - l / 2 + 14, Y - p * .5, z + 1), P(x + l / 2 - 14, Y - p * .5, z + 1), P(x + l / 2 - 14, Y + p * .5, z + 1), P(x - l / 2 + 14, Y + p * .5, z + 1)], rgba(PAL.saphir[0], .28 * v), rgba(PAL.saphir[1], .8 * v), 2.5); } c.font = `500 ${taille * q[2]}px "Ubuntu Mono", "DejaVu Sans Mono", monospace`; c.textBaseline = "middle"; c.textAlign = "left"; const u = c.measureText("0").width; let X = 0; s.split(/(\s+|[A-Za-z_éè0-9]+|"[^"]*"|#.*)/).filter(Boolean).forEach(m => { c.fillStyle = col || (m[0] === "#" ? "#8b8f93" : m[0] === '"' ? PAL.jade[1] : MOTS_CLES.test(m) ? PAL.amethyste[1] : /^\d+$/.test(m) ? PAL.ambre[1] : "#ECEAE3"); c.fillText(m, q[0] + X * u, q[1]); X += m.length; }); };
  lignes.forEach((s, i) => { if (n > 0) ecrire(s.slice(0, Math.floor(n)), i); n -= s.length; }); sortie.forEach((s, i) => { if (t > ts + i * .45) ecrire(s, lignes.length + i + .4, PAL.jade[1]); }); c.restore();
}
