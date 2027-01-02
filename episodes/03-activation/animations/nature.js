// Outils de l'épisode 03 : calculs exacts, graphiques en verre, images de la nature, grands titres.
// Légende stable : ambre = sigmoïde (soleil), saphir = tanh (vent), jade = ReLU (graine),
// améthyste = softmax (rivière), titane = interrupteur et repères, cuivre = erreur.
const sig = z => 1 / (1 + Math.exp(-z)), relu = z => Math.max(0, z), seuil = z => z > 0 ? 1 : 0;
const softmax = S => { const p = S.map(Math.exp), s = p.reduce((a, b) => a + b); return p.map(v => v / s); };
const fr = (x, n = 2) => (x < 0 ? "−" : "") + Math.abs(x).toFixed(n).replace(".", ",").replace(/^0,0+$/, "0");
const CLAIR = "#EEF4FC", OR = "#F6C36A";
const MG = [{ n: "souple", z: 3, mur: .95, y: 1 }, { n: "presque prête", z: -1, mur: .72, y: 0 }, { n: "toute dure", z: -4, mur: .08, y: 0 }];
const trait = (pts, col, ep, ferme = 0) => { if (pts.length < 2) return; c.beginPath(); pts.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); if (ferme) c.closePath(); c.strokeStyle = col; c.lineWidth = ep; c.lineCap = c.lineJoin = "round"; c.stroke(); };
const mention = (s, a = 1) => texte(s, 540, 1492, 32, { a: a * .8, col: SECOND, gras: 500 });
const mesure = (s, taille, gras = 800) => { c.save(); c.font = `${gras} ${taille}px ${POLICE}`; const l = c.measureText(s).width; c.restore(); return l; };

// ---------- Grands titres ----------
function relief(s, y, taille, a, col, e = 1) {
  if (a <= .004) return; const m = mesure(s, taille), k = Math.min(Math.min(1, 980 / m) * e, 1050 / m);   // jamais plus large que l'écran, même pendant l'apparition
  c.save(); c.shadowColor = "rgba(0,0,0,.65)"; c.shadowBlur = 26; texte(s, 540, y, taille * k, { a, gras: 800, col: "#14181f" }); c.restore();
  for (let i = 6; i >= 0; i--) texte(s, 540 + i, y + i * 1.3, taille * k, { a: a * (i ? .6 : 1), gras: 800, col: i ? "#1B2A40" : col });
}
function titres(t) {
  const L = D.T.titres; L.forEach((T, i) => {
    const d = i ? T.t : -2, suiv = i < L.length - 1 ? L[i + 1].t : fin("14g") + .5; let f = suiv - .12; if (d < LOGO && f > LOGO - 1) f = LOGO - .85; if (t < d || t > f + .35) return;
    const filme = PL[T.n].image, s = 1 - pas(t, f, .3), a1 = pas(t, d, .3) * s, a2 = pas(t, d + .18, .3) * s, e = mix(1.28, 1, pas(t, d + .18, .55)), y = filme ? [104, 226, 0] : [184, 306, 430];
    c.save(); relief(T.a, y[0], filme ? 74 : 72, a1, CLAIR); relief(T.b, y[1], filme ? 148 : 146, a2, OR, e);
    const b = pas(t, d + .35, .5) * s; if (!filme) { c.fillStyle = rgba(OR, .85 * b); c.beginPath(); c.roundRect(540 - 130 * b, y[1] + 88, 260 * b, 6, 3); c.fill(); }
    const a3 = pas(t, d + .7, .45) * s; if (filme) etiquette(T.s, 540, 1440, a3, "ambre", Math.min(50, 50 * 800 / mesure(T.s, 50, 600))); else texte(T.s, 540, y[2] + 2, 46, { a: a3, gras: 600, col: "#D9DEE4" }); c.restore();
  });
}
// ---------- Graphique sur plaque de verre ----------
// o : x0,x1,y0,y1 (valeurs), w,h, cx,cy (centre), ax (graduations x), ay, nx, ny, a
function graphe(P, o) {
  const { x0 = -6, x1 = 6, y0 = 0, y1 = 1, w = 860, h = 560, cx = 0, cy = 130, ax = [], ay = [], nx = "score z", ny = "réponse", a = 1 } = o, X = v => cx - w / 2 + (v - x0) / (x1 - x0) * w, Y = v => cy + h / 2 - (v - y0) / (y1 - y0) * h, G = (u, v, q = 6) => P(X(u), Y(v), q);
  groupe(a, () => {
    boite(P, cx, cy + 18, -30, w + 110, h + 166, 24, "#2A2D31", "#F2F5F7", .9, .45, 2); plaque(P, cx, cy + 18, 0, w + 110, h + 166, "titane", .9);
    ay.forEach(v => { const p = G(x0, v), q = G(x1, v); c.save(); c.setLineDash([7, 11]); trait([p, q], rgba(PAL.titane[1], .28), 2); c.restore(); texte(typeof v === "number" ? String(v).replace("-", "−").replace(".", ",") : v, p[0] - 8, p[1] - 24, 34, { al: "left", col: SECOND, gras: 700 }); });
    const o0 = G(x0, Math.max(y0, 0)), o1 = G(x1, Math.max(y0, 0)); trait([o0, o1], rgba(PAL.titane[1], .75), 4); if (x0 < 0) trait([G(0, y0), G(0, y1)], rgba(PAL.titane[1], .35), 3);
    ax.forEach(v => { const q = G(v, Math.max(y0, 0)); trait([[q[0], q[1] - 9], [q[0], q[1] + 9]], rgba(PAL.titane[1], .8), 3); texte(String(v).replace("-", "−"), q[0], q[1] + 34, 32, { col: SECOND, gras: 600 }); });
    const n = P(cx + w / 2, cy + h / 2 + 80, 6), m = P(cx - w / 2 + 62, cy - h / 2 - 34, 6); texte(nx, n[0], n[1], 32, { al: "right", col: SECOND }); texte(ny, m[0], m[1], 32, { al: "left", col: SECOND });
  }); return G;
}
function courbe(G, f, a, b, pal, k = 1, ep = 12, al = 1) {
  if (k <= 0 || al <= .004) return; const N = 160, p = []; for (let i = 0; i <= N * k; i++) { const u = mix(a, b, i / N); p.push(G(u, f(u))); } const q = G(mix(a, b, k), f(mix(a, b, k))); p.push(q);
  c.save(); c.globalAlpha *= al; trait(p, rgba(PAL[pal][0], .22), ep * 2.6); trait(p, PAL[pal][0], ep); trait(p, rgba(PAL[pal][1], .9), ep * .3); if (k < 1) halo(q[0], q[1], 60, PAL[pal][1], .8); c.restore();
}
function repere(G, z, v, s, a, { mur = null, dx = 0, dy = -86, pal = "ambre", r = 46, bas = null } = {}) {   // point, trait vertical, valeur lisible
  if (a <= .004) return; const p = G(z, v), o = G(z, bas === null ? 0 : bas); c.save(); c.globalAlpha *= borne(a); c.save(); c.setLineDash([8, 9]); trait([o, p], rgba(PAL[pal][1], .55), 3); c.restore(); if (mur !== null) mangue(p[0], p[1], r * borne(a, 0, 1.1), { mur, xray: .3 }); else sphere(p[0], p[1], 20, pal, .9);
  const l = mesure(s, 56) + 44, x = p[0] + dx, y = p[1] + dy; c.fillStyle = "rgba(16,17,20,.92)"; c.beginPath(); c.roundRect(x - l / 2, y - 42, l, 84, 24); c.fill(); c.strokeStyle = rgba(PAL[pal][1], .7); c.lineWidth = 2.5; c.stroke(); texte(s, x, y + 2, 56, { gras: 800, col: PAL[pal][1] }); c.restore();
}
// ---------- Paysage : du lever au plein jour, lumiere de 0 (nuit) à 1 ----------
function paysage(lum, t, { x = 540, y = 930, w = 940, h = 850, a = 1 } = {}) {
  groupe(a, () => {
    const X = x - w / 2, Y = y - h / 2, R = Math.min(56, w * .08), hz = Y + h * .70, aube = Math.exp(-(((lum - .42) / .3) ** 2)); c.fillStyle = "rgba(0,0,0,.4)"; c.beginPath(); c.roundRect(X + 8, Y + 16, w, h, R); c.fill();
    c.save(); c.beginPath(); c.roundRect(X, Y, w, h, R); c.clip();
    let g = c.createLinearGradient(0, Y, 0, hz + 40); g.addColorStop(0, melange("#121318", "#5C86B4", lum)); g.addColorStop(.55, melange(melange("#1A1B22", "#9DBBD3", lum), "#8A5F6E", .55 * aube)); g.addColorStop(1, melange(melange("#22222A", "#E9D9B4", lum), "#E0905A", .8 * aube)); c.fillStyle = g; c.fillRect(X, Y, w, h);
    for (let i = 0; i < 46; i++) { const e = (1 - lum * 1.7) * (.45 + .4 * Math.sin(t * 1.3 + i)); if (e > 0) { c.fillStyle = `rgba(232,238,255,${e})`; c.beginPath(); c.arc(X + hasard(i) * w, Y + hasard(i + 70) * h * .55, (1 + 1.8 * hasard(i + 9)) * w / 940, 0, 7); c.fill(); } }
    const sx = X + w * .58, sy = mix(hz + h * .10, Y + h * .25, lum), r = w * .085; halo(sx, sy, r * 6.5, "#FFD79A", .18 + .55 * lum); g = c.createRadialGradient(sx - r * .3, sy - r * .3, r * .1, sx, sy, r); g.addColorStop(0, "#FFF9E6"); g.addColorStop(.7, "#FFD98E"); g.addColorStop(1, "#F0A85A"); c.fillStyle = g; c.beginPath(); c.arc(sx, sy, r, 0, 7); c.fill();
    [[.70, "#2A3038", "#7E9AA6", .05, 1.1], [.78, "#20262B", "#5E8577", .045, 2.3], [.87, "#171B1D", "#3F6B52", .03, 4.1]].forEach(([b, n, j, am, ph], k) => { const C = i => Y + h * (b + am * Math.sin(i / 20 * 5.5 + ph) + am * .5 * Math.sin(i / 20 * 11 + ph * 2)); c.beginPath(); c.moveTo(X, Y + h); for (let i = 0; i <= 20; i++) c.lineTo(X + i / 20 * w, C(i)); c.lineTo(X + w, Y + h); c.closePath(); const u = c.createLinearGradient(0, Y + h * b, 0, Y + h); u.addColorStop(0, melange(n, j, lum)); u.addColorStop(1, melange("#0F1112", j, lum * .45)); c.fillStyle = u; c.fill(); c.beginPath(); for (let i = 0; i <= 20; i++) i ? c.lineTo(X + i / 20 * w, C(i)) : c.moveTo(X, C(0)); c.strokeStyle = `rgba(255,232,190,${.12 + .4 * lum})`; c.lineWidth = 2; c.stroke(); });
    c.restore(); c.beginPath(); c.roundRect(X, Y, w, h, R); c.strokeStyle = rgba(PAL.titane[1], .55); c.lineWidth = 2.5; c.stroke();
  });
}
// ---------- Arbre : p de −1 à 1, penche sans jamais dépasser sa limite ----------
function arbre(x, y, s, p, t, { a = 1, xray = .6 } = {}) {   // x,y : pied du tronc
  groupe(a, () => {
    const br = (X, Y, an, l, n, i) => { const v = an + p * .108 * (1 + .12 * (6 - n)) + .012 * Math.sin(t * 2.1 + i + n), x2 = X + Math.sin(v) * l, y2 = Y - Math.cos(v) * l, mx = X + Math.sin(an) * l * .5, my = Y - Math.cos(an) * l * .5; segs.push([X, Y, mx, my, x2, y2, n]); if (n > 0) { br(x2, y2, v - .44 - .1 * hasard(i + n), l * .76, n - 1, i * 2 + 1); br(x2, y2, v + .40 + .1 * hasard(i + n + 3), l * .75, n - 1, i * 2 + 2); } else feu.push([x2, y2, i]); }, segs = [], feu = []; br(x, y, p * .05, 168 * s, 5, 1);
    c.fillStyle = "rgba(0,0,0,.4)"; c.beginPath(); c.ellipse(x + 10, y + 6, 170 * s, 24 * s, 0, 0, 7); c.fill();
    c.lineCap = "round"; segs.forEach(([a1, b1, mx, my, a2, b2, n]) => { const e = (n + 1) ** 1.45 * 3.3 * s; for (const [w, col] of [[e, "#4A4038"], [e * .72, "#7B6752"], [e * .2, `rgba(255,240,210,${.25 + .55 * xray})`]]) { c.strokeStyle = col; c.lineWidth = Math.max(1, w); c.beginPath(); c.moveTo(a1, b1); c.quadraticCurveTo(mx, my, a2, b2); c.stroke(); } });
    feu.forEach(([u, v, i], k) => { const r = (30 + 20 * hasard(i)) * s, g = c.createRadialGradient(u - r * .3, v - r * .4, r * .1, u, v, r); g.addColorStop(0, "rgba(201,244,223,.72)"); g.addColorStop(.5, "rgba(100,184,160,.50)"); g.addColorStop(1, "rgba(58,112,92,.34)"); c.fillStyle = g; c.beginPath(); c.ellipse(u, v, r * 1.15, r * .85, hasard(k) * 3, 0, 7); c.fill(); });
  });
}
function ventLignes(t, force, { y0 = 640, y1 = 1240, a = 1 } = {}) { const F = Math.abs(force); if (F < .03) return; for (let i = 0; i < 15; i++) { const L = 130 + 170 * hasard(i), v = ((t * (.35 + .25 * hasard(i + 5)) + hasard(i + 9)) % 1), x = force > 0 ? mix(-L, 1080 + L, v) : mix(1080 + L, -L, v), y = mix(y0, y1, hasard(i + 20)), p = []; for (let k = 0; k <= 12; k++) p.push([x + (k / 12 - .5) * L * 1.6, y + 10 * Math.sin(k * .6 + t * 3 + i)]); trait(p, rgba(PAL.saphir[1], a * .5 * borne(F) * Math.sin(v * Math.PI)), 4); } }
// ---------- Pousse : h = 0 sous la terre, puis hauteur ; coupe du sol visible ----------
function pousse(x, sol, s, h, t, { a = 1, germe = 0, fane = 0, r = 1 } = {}) {
  groupe(a, () => {
    const gy = sol + 120 * s, tete = h > 0 ? sol - h * s : mix(gy, sol, borne(germe)) + 4, V = melange("#64B8A0", "#8D7B58", fane), L = melange("#C9F4DF", "#CDB98E", fane), cb = 14 * Math.sin(t * 1.1) * borne(h / 300) + fane * 70 * s, pt = k => [x + cb * k * k, mix(gy, tete, k) + fane * k * k * h * .30 * s];
    for (let i = 0; i < 5; i++) { const l = (40 + 60 * hasard(i + 3)) * s * borne(germe + h / 200), an = (i - 2) * .5; trait([[x, gy], [x + Math.sin(an) * l * .6, gy + l * .6], [x + Math.sin(an) * l, gy + l * 1.1]], "rgba(236,218,180,.55)", 3.5 * s); }
    if (germe > 0 || h > 0) { const P = []; for (let k = 0; k <= 20; k++) P.push(pt(k / 20)); trait(P, melange(V, "#101011", .3), 17 * s); trait(P, V, 11 * s); trait(P, rgba(L, .8), 3.2 * s); }
    const n = Math.floor(h / 70); for (let i = 0; i <= n; i++) { const d = borne((h - i * 70) / 70) * borne(h / 40), k = borne(mix(.36, 1, (i + 1) / (n + 1))); if (h < 20) break; const [u, v] = pt(k), m = i % 2 ? -1 : 1; for (const e of i === n ? [-1, 1] : [m]) { c.save(); c.translate(u, v); c.rotate(e * (-.5 + .06 * Math.sin(t * 1.5 + i) + fane * 1.5)); c.scale(e, 1); const l = 104 * s * d * r, g = c.createLinearGradient(0, 0, l, 0); g.addColorStop(0, V); g.addColorStop(1, L); c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * .3, -l * .36, l * .8, -l * .28, l, 0); c.bezierCurveTo(l * .7, l * .22, l * .3, l * .20, 0, 0); c.fill(); c.strokeStyle = rgba("#F4FFF8", .55); c.lineWidth = 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(l * .9, 0); c.stroke(); c.restore(); } }
    halo(x, gy, 80 * s, PAL.ambre[0], .3); c.fillStyle = "#3A2A1C"; c.beginPath(); c.ellipse(x, gy, 34 * s, 24 * s, -.3, 0, 7); c.fill(); const g = c.createRadialGradient(x - 10 * s, gy - 9 * s, 2, x, gy, 32 * s); g.addColorStop(0, "#FFE9BF"); g.addColorStop(.5, "#C98F4F"); g.addColorStop(1, "rgba(90,58,32,.9)"); c.fillStyle = g; c.beginPath(); c.ellipse(x, gy, 31 * s, 21 * s, -.3, 0, 7); c.fill();
  });
}
function terre(x, y, w, h, hum = 0) {   // coupe de terre translucide
  const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, melange("#4B3B2D", "#2E3D4C", hum)); g.addColorStop(1, melange("#1D1916", "#182430", hum)); c.fillStyle = g; c.beginPath(); c.roundRect(x - w / 2, y, w, h, [10, 10, 34, 34]); c.fill(); c.strokeStyle = "rgba(255,230,190,.45)"; c.lineWidth = 3; c.beginPath(); c.moveTo(x - w / 2, y + 2); c.lineTo(x + w / 2, y + 2); c.stroke();
  for (let i = 0; i < w / 14; i++) { c.fillStyle = `rgba(${i % 3 ? "236,214,176" : "120,98,78"},${.10 + .2 * hasard(i)})`; c.beginPath(); c.arc(x - w / 2 + 12 + hasard(i + 31) * (w - 24), y + 16 + hasard(i + 62) * (h - 32), 2 + 5 * hasard(i + 90), 0, 7); c.fill(); }
}
function goutte(x, y, r, a = 1) { if (a <= .004) return; c.save(); c.globalAlpha *= a; c.translate(x, y); halo(0, 0, r * 2.6, PAL.saphir[0], .3); const g = c.createRadialGradient(-r * .3, 0, r * .1, 0, r * .2, r * 1.2); g.addColorStop(0, "#EAF4FF"); g.addColorStop(.5, "#649CF0"); g.addColorStop(1, "#2E4F86"); c.fillStyle = g; c.beginPath(); c.moveTo(0, -r * 1.5); c.bezierCurveTo(r * .5, -r * .7, r, -r * .1, r, r * .35); c.arc(0, r * .35, r, 0, Math.PI); c.bezierCurveTo(-r, -r * .1, -r * .5, -r * .7, 0, -r * 1.5); c.fill(); c.strokeStyle = "rgba(255,255,255,.55)"; c.lineWidth = 2; c.stroke(); c.restore(); }
// ---------- Rivière : largeur de chaque bras proportionnelle à sa part ----------
function riviere(t, parts, k, { x = 540, y = 560, h = 780, l = 250, larg = 880, a = 1, noms = null, tn = [] } = {}) {
  groupe(a, () => {
    const n = parts.length, y1 = y + h * .30, y2 = y + h, B = []; let acc = 0; parts.forEach((p, i) => { const x0 = x - l / 2 + (acc + p / 2) * l; acc += p; B.push({ p, x0, x1: x - larg / 2 + (i + .5) * larg / n }); });
    const rub = (A, w, j) => { const cen = u => { const v = borne((u - .30) / .70); return [mix(A.x0, A.x1, doux(v)), mix(y, y2, u)]; }, G = [], R = [], N = 46, m = Math.floor(N * k); for (let i = 0; i <= m; i++) { const u = i / N, [X, Y] = cen(u), e = w / 2 * (1 + .0 * u) + (j >= 0 ? 5 * doux((u - .3) * 3) : 0); G.push([X - e, Y]); R.unshift([X + e, Y]); } return { pol: [...G, ...R], cen, m, N }; };
    B.forEach((b, j) => { const w = Math.max(7, b.p * l), r = rub(b, w, j); if (r.m < 1) return; face(r.pol.map(q => [q[0] + 7, q[1] + 13]), "rgba(0,0,0,.35)"); const g = c.createLinearGradient(0, y, 0, y2); g.addColorStop(0, "#8FB6EE"); g.addColorStop(.5, "#5F8BD6"); g.addColorStop(1, "#8D7BD0"); face(r.pol, g, rgba(PAL.saphir[1], .7), 2.5);
      for (let i = 0; i < 4 + w / 8; i++) { const u = (hasard(i + j * 30) + t * .16) % 1; if (u > k - .05) continue; const P = []; for (let q = 0; q <= 6; q++) { const [X, Y] = r.cen(Math.min(1, u + q * .011)); P.push([X + (hasard(i * 3 + j) - .5) * w * .8, Y]); } trait(P, `rgba(255,255,255,${.5 * Math.sin(u * Math.PI)})`, 3); } });
    if (noms) B.forEach((b, j) => { const v = ressort(t, tn[j], .5); if (v <= 0) return; texte(Math.round(b.p * 100) + " %", b.x1, y2 + 62, j === 1 ? 76 : 54, { a: borne(v), gras: 800, col: j === 1 ? OR : CLAIR }); texte(noms[j], b.x1, y2 + 122, 33, { a: borne(v), gras: 600, col: SECOND }); });
  });
}
function pot(x, y, s) { const g = c.createLinearGradient(x - 110 * s, 0, x + 110 * s, 0); g.addColorStop(0, "#8A5A45"); g.addColorStop(.3, "#CB8068"); g.addColorStop(1, "#5A3A2D"); c.fillStyle = "rgba(0,0,0,.4)"; c.beginPath(); c.ellipse(x + 8, y + 196 * s, 100 * s, 18 * s, 0, 0, 7); c.fill(); c.save(); c.globalAlpha *= .62; face([[x - 108 * s, y], [x + 108 * s, y], [x + 78 * s, y + 190 * s], [x - 78 * s, y + 190 * s]], g, rgba(PAL.cuivre[1], .8), 2.5); c.restore(); c.fillStyle = g; c.beginPath(); c.roundRect(x - 122 * s, y - 16 * s, 244 * s, 40 * s, 10); c.fill(); c.strokeStyle = rgba(PAL.cuivre[1], .7); c.stroke(); }
