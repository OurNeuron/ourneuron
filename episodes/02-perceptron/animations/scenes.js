// Montage 03 — plans face caméra, générique, carton final et enchaînement des scènes.
const VIS = [["01a", "01d"], ["11a", "11a"], ["18a", "18d"]].map(([a, b]) => [PL[a].d, PL[b].f]);
function video(t) {                                         // arrivée et départ en profondeur ; pendant la parole, l'image reste telle que filmée
  let a = 0, tr = ""; const av = .68, ap = .62;
  VIS.forEach(([d, f], i) => {
    if (t < d - av || t > f + ap) return; const e = pas(t, d - av, .72), s = pas(t, f - .06, .68), sens = i % 2 ? -1 : 1; a = pas(t, d - av + .04, .5) * (1 - pas(t, f + .02, .56));
    tr = `translateZ(${mix(-190, 0, e) + 330 * s}px) rotateY(${sens * (6 * (1 - e) - 5 * s)}deg) rotateX(${3 * (1 - e)}deg)`; const m = 330 * (1 - e) + (e < 1 ? 1 : 0), g = d => `linear-gradient(to ${d},transparent,#000 ${m}px,#000 calc(100% - ${m}px),transparent)`; CADRE.style.maskImage = m > 0 ? g("right") + "," + g("bottom") : "none"; CADRE.style.maskComposite = "intersect";
  });
  CADRE.style.opacity = a; if (tr) CADRE.style.transform = tr; return a;
}
// Dessins discrets au-dessus de la tête et sous le visage ; le visage reste libre.
function surVisage(t, av) {
  c.save(); c.globalAlpha = av; const P = pose({ y: -625, ry: .12 * Math.sin(t * .5), rx: .06 }), o = mot("01d", "l’ouvre") - .15, p = fort("01c") - .1;
  if (t < 30) {
    etiquette("commencer petit", 540, 190, vis(t, mot("01b", "commencer") - .1, deb("01c") - .1), "saphir", 48); const n = ressort(t, p, .6), ou = pas(t, o, .7), q = [540, 125]; if (n > 0) { groupe(1 - ou, () => { sphere(540, q[1], 62 * borne(n, 0, 1.1), "saphir", .7); etiquette("le perceptron", 540, q[1] + 106, borne(n), "saphir", 38); }); if (ou > 0) neurone(P, t, { s: .46, a: ou, te: [o, o + .15], tp: [o + .3, o + .45], tb: o + .6, ts: o - .5, tsort: o + .7, sortie: "?", act: .7 }); }
  }
  if (t > deb("11a") - 1 && t < fin("11a") + 1) { const d = mot("11a", "poids") - .3; [["w₁", 1, PW], ["w₂", 2, PW], ["b", -7, PB]].forEach(([n, v, pal], i) => reglage(540 + (i - 1) * 230, 130, 52, n, v, pal, { a: pas(t, d + i * .16, .5), vise: .4 * vis(t, fort("11a"), 1e6) })); etiquette("choisis par moi", 540, 1440, pas(t, d + .5, .5), "titane", 44); }
  if (t > deb("18a") - 1) {
    const mi = pas(t, fort("18a", 1) - .1, .1), ml = pas(t, mot("18a", "milliers") - .3, .8), f1 = 1 - pas(t, deb("18b") - .3, .4); groupe(f1, () => { trio(P, t, { y: -10, s: .42 * (1 - .5 * ml), a: 1 - ml, imp: (t * .7) % 1 }); for (let i = 0; i < 240; i++) { const x = 70 + (i % 24) * 41, y = 50 + Math.floor(i / 24) * 17, v = pas(t, mot("18a", "milliers") - .3 + hasard(i) * .7, .3); c.fillStyle = rgba(PAL.saphir[1], v * (.35 + .5 * hasard(i + Math.floor(t * 5)))); c.beginPath(); c.arc(x, y, 5.5, 0, 7); c.fill(); } });
    const v2 = vis(t, mot("18b", "trompé") - .4, deb("18c") - .2), db = pas(t, mot("18b", "mais"), .5); groupe(v2, () => { groupe(1 - db, () => { etiquette("juste", 380, 130, 1, OUI, 44); etiquette("faux", 700, 130, 1, "titane", 44); }); groupe(db, () => { lien([140, 170, 1], [940, 170, 1], "titane", 8); for (let i = 0; i <= 20; i++) { c.fillStyle = rgba(TEXTE, i % 5 ? .45 : .95); c.fillRect(140 + i * 40 - 2, 170, 4, i % 5 ? 20 : 38); } texte("de combien ?", 540, 105, 52, { gras: 700, a: pas(t, fort("18b") - .2, .4) }); }); });
    const v3 = vis(t, mot("18c", "mesurer") - .3, deb("18d") - .1), de = mot("18c", "descendre") - .2, u = pas(t, de, mot("18c", "gradient") + .3 - de), pt = k => { const x = mix(150, 930, k); return [x, 80 + 135 * (1 - Math.pow(2 * Math.min(k, .999) * .5 - 1, 2)) * 1.0, 1]; }; groupe(v3, () => { c.strokeStyle = PAL.saphir[1]; c.lineWidth = 6; c.lineCap = "round"; c.beginPath(); for (let i = 0; i <= 40; i++) { const q = pt(i / 40); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); } c.stroke(); const n = Math.round(u * 7), k = mix(Math.max(0, n - 1), n, 1) / 7 * .96, q = pt(mix(.03, .96, u)); for (let i = 0; i <= n; i++) { const g = pt(mix(.03, .96, i / 7)); c.fillStyle = rgba(PAL.ambre[1], .5); c.beginPath(); c.arc(g[0], g[1], 7, 0, 7); c.fill(); } sphere(q[0], q[1] - 24, 26, "ambre", .9); texte("erreur", 390, 80, 38, { col: SECOND }); });
    etiquette("abonnez-vous", 540, 145, pas(t, mot("18d", "abonnez") - .1, .5), "saphir", 52);
  }
  c.restore();
}
function sceneLogo(t) {
  const u = t - LOGO, P = pose(cles(u, [[-1.2, { x: 0, y: -130, z: -1100, rx: .2, ry: -1.2 }], [.25, { x: 0, y: -130, z: 0, rx: .12, ry: -.5 }], [4.6, { x: 0, y: -130, z: 180, rx: .06, ry: .28 }]]));
  halo(540, 700, 760, PAL.saphir[0], .10 + .30 * Math.exp(-Math.max(0, u) * 1.6) * (u > 0)); reseau3d(P, [3, 5, 5, 3], { ec: 215, pas: 125, r: 37, col: ["titane", "saphir", "saphir", "titane"], act: k => .3 + 1.0 * Math.exp(-(((u - .08 - k * .2) / .32) ** 2)) + .35 * pas(u, .8), imp: (k, h) => ((u * .9 - k * .3 - h * .1) % 1 + 1) % 1, larg: 210 });
  const a = pas(u, -.05, .5); c.save(); c.globalAlpha *= a; const e = 1 + .10 * (1 - pas(u, -.05, 1.1)); c.translate(540, 1130); c.scale(e, e); for (let i = 9; i > 0; i--) texte("DEEP LEARNING", i * 1.1, i * 1.5, 116, { gras: 800, esp: 2, col: `rgba(${40 + i * 2},${62 + i * 2},${98 + i * 2},.55)` }); const g = c.createLinearGradient(0, -60, 0, 60); g.addColorStop(0, "#FFFFFF"); g.addColorStop(.5, "#B7C2CB"); g.addColorStop(1, "#C4DFFF"); texte("DEEP LEARNING", 0, 0, 116, { gras: 800, esp: 2, col: g }); c.restore();
  const b = pas(u, 1.1, .7); c.fillStyle = rgba(PAL.saphir[0], b); c.fillRect(540 - 220 * b, 1222, 440 * b, 5); texte("Le perceptron", 540, 1302 + 14 * (1 - b), 76, { a: b, gras: 600 }); texte("épisode 02", 540, 1384, 40, { a: b, gras: 500, col: SECOND });
}
function sceneFin(t) { const d = fin("18d") + .5, P = camera(t, d, FIN, { y: -120, ry: [-.3, .12] }); trio(P, t, { s: 1.05, act: [.8, .8, 1], imp: (t * .6) % 1 }); texte("Prochaine vidéo", 540, 1080, 48, { a: pas(t, d + .3, .6), col: SECOND, gras: 500 }); for (let i = 6; i >= 0; i--) texte("Mesurer l’erreur", 540 + i, 1180 + i * 1.4, 112, { a: pas(t, d + .6, .6) * (i ? .5 : 1), gras: 800, col: i ? "#2B4467" : "#EEF4FC" }); etiquette("github.com/OurNeuron/ourneuron", 540, 1340, pas(t, d + 1.6, .6), "saphir", 44); }
// Chaque scène dure jusqu'à l'arrivée de la suivante : [première prise, dessin].
const ORDRE = [["03a", sceneSavoir], ["04a", sceneQuestion], ["04d", sceneMaison], ["05a", sceneMarche], ["05c", sceneFiche], ["06d", scenePoids], ["07a", sceneSomme], ["08a", sceneSeuil], ["09a", sceneEquation], ["09g", sceneRecette], ["09j", sceneInterrupteur], ["09m", scenePerceptron], ["10a", sceneAutre], ["10g", sceneCode], ["10h", sceneGithub], ["10l", sceneTrois], ["11a", null], ["11b", sceneTrois], ["11c", sceneDecroche], ["12a", sceneCahier], ["12d", sceneEssai], ["13a", sceneErreur], ["13g", sceneCorrige], ["13n", sceneSel], ["14a", sceneTours], ["14c", sceneTrouve], ["14e", scenePasse], ["15a", sceneLimite], ["15g", sceneEquipe], ["16a", sceneRetenir], ["16h", sceneProfonde], ["18a", null]];
const SCENES = [[LOGO - .75, deb("03a") - .5, sceneLogo], ...ORDRE.map(([n, f], i) => { const s = ORDRE[i + 1]; return f && [deb(n) - .15, deb(s[0]) - (s[1] ? .5 : .75), f]; }).filter(Boolean), [fin("18d") + .55, FIN + 9, sceneFin]];
function dessiner(t) {
  decor(t); const av = video(t); ecran.clearRect(0, 0, W, H); c = ecran;
  if (av > .01) { const g = c.createLinearGradient(0, 1330, 0, H); g.addColorStop(0, "rgba(14,14,15,0)"); g.addColorStop(1, `rgba(14,14,15,${.62 * av})`); c.fillStyle = g; c.fillRect(0, 1330, W, 590); surVisage(t, av); }
  SCENES.forEach(([a, b, f]) => {
    if (t < a - .4 || t > b + .62) return; const e = pas(t, a - .4, .75), s = pas(t, b - .12, .72), al = pas(t, a - .4, .6) * (1 - pas(t, b - .02, .56)); if (al <= .003) return;
    c = couche.getContext("2d"); c.clearRect(0, 0, W, H); f(t); c = ecran; const z = mix(.90, 1, e) * (1 + .42 * s); c.save(); c.globalAlpha = al; c.translate(540, 800); c.scale(z, z); c.drawImage(couche, -540, -800, W, H); c.restore();
  });
  sousTitre(t); const n = Math.max(1 - pas(t, 0, .35), pas(t, FIN - .8, .75)); if (n > 0) { c.fillStyle = `rgba(14,14,15,${n})`; c.fillRect(0, 0, W, H); }
}
