// Montage 04 — plans face caméra, générique, carton final et enchaînement des scènes.
const VIS = [["01a", "01c"], ["08a", "08d"], ["14a", "14g"]].map(([a, b]) => [PL[a].d, PL[b].f]);
function video(t) {                                         // arrivée et départ en profondeur ; pendant la parole, l'image reste telle que filmée
  let a = 0, tr = ""; const av = .68, ap = .62;
  VIS.forEach(([d, f], i) => {
    if (t < (i ? d - av : -1) || t > f + ap) return;   // le premier plan est là dès la première image
    const un = i === 0 ? 1 : pas(t, d - av, .72), s = pas(t, f - .06, .68), sens = i % 2 ? -1 : 1; a = (i === 0 ? 1 : pas(t, d - av + .04, .5)) * (1 - pas(t, f + .02, .56));
    tr = `translateZ(${mix(-190, 0, un) + 330 * s}px) rotateY(${sens * (6 * (1 - un) - 5 * s)}deg) rotateX(${3 * (1 - un)}deg)`; const m = 330 * (1 - un) + (un < 1 ? 1 : 0), g = d => `linear-gradient(to ${d},transparent,#000 ${m}px,#000 calc(100% - ${m}px),transparent)`; CADRE.style.maskImage = m > 0 ? g("right") + "," + g("bottom") : "none"; CADRE.style.maskComposite = "intersect";
  });
  CADRE.style.opacity = a; if (tr) CADRE.style.transform = tr; return a;
}
function surVisage(t, av) { if (t > deb("14g") - .3) groupe(av, () => etiquette("abonnez-vous", 540, 1440, pas(t, mot("14g", "abonnez") - .1, .4) , "saphir", 56)); }
function sceneLogo(t) {
  const u = t - LOGO, P = pose(cles(u, [[-1.2, { x: 0, y: -130, z: -1100, rx: .2, ry: -1.2 }], [.25, { x: 0, y: -130, z: 0, rx: .12, ry: -.5 }], [4.6, { x: 0, y: -130, z: 180, rx: .06, ry: .28 }]]));
  halo(540, 700, 760, PAL.saphir[0], .10 + .30 * Math.exp(-Math.max(0, u) * 1.6) * (u > 0)); reseau3d(P, [3, 5, 5, 3], { ec: 215, pas: 125, r: 37, col: ["titane", "ambre", "jade", "amethyste"], act: k => .3 + 1.0 * Math.exp(-(((u - .08 - k * .2) / .32) ** 2)) + .35 * pas(u, .8), imp: (k, h) => ((u * .9 - k * .3 - h * .1) % 1 + 1) % 1, larg: 210 });
  const a = pas(u, -.05, .5); groupe(a, () => { const e = 1 + .10 * (1 - pas(u, -.05, 1.1)); relief("LES FONCTIONS", 1100, 120, 1, CLAIR, e); relief("D’ACTIVATION", 1226, 138, 1, OR, e); }); const b = pas(u, 1.1, .7); texte("Deep learning · épisode 03", 540, 1362 + 14 * (1 - b), 52, { a: b, gras: 600, col: "#D9DEE4" });
}
function sceneFin(t) {                                      // bille qui descend la pente : annonce de l'épisode suivant
  const d = fin("14g") + .5, u = t - d, f = x => 1020 - 380 * ((x - 660) / 560) ** 2, k = Math.floor(borne((u - .6) / 3) * 7), e = doux(borne((u - .6) / 3) * 7 - k), xs = Array.from({ length: 9 }, (_, i) => 660 - 540 * Math.pow(.62, i)), x = mix(xs[k], xs[k + 1], e), p = []; for (let i = 0; i <= 60; i++) { const q = mix(110, 970, i / 60); p.push([q, f(q)]); } trait(p, rgba(PAL.saphir[0], .25), 34); trait(p, PAL.saphir[1], 9); xs.slice(0, k + 1).forEach(q => { c.fillStyle = rgba(OR, .5); c.beginPath(); c.arc(q, f(q) - 4, 9, 0, 7); c.fill(); }); sphere(x, f(x) - 44, 42, "ambre", 1);
  texte("Prochaine vidéo", 540, 300, 60, { a: pas(u, .2, .5), col: "#D9DEE4" }); relief("LA DESCENTE", 410, 138, pas(u, .4, .5), CLAIR); relief("DE GRADIENT", 540, 138, pas(u, .6, .5), OR); etiquette("github.com/OurNeuron", 540, 1260, pas(u, 1.4, .5), "saphir", 52); etiquette("abonnez-vous", 540, 1390, pas(u, 1.8, .5), "ambre", 56);
}
// Chaque scène dure jusqu'à l'arrivée de la suivante : [première prise, dessin].
const ORDRE = [["03a", sceneDeux], ["03h", sceneInterrupteur], ["04a", sceneAube], ["04e", sceneSigmoide], ["05a", sceneFormule], ["06a", sceneArbre], ["06f", sceneTanh], ["07a", sceneGraine], ["07d", sceneRelu], ["08a", null], ["09a", scenePlante], ["09d", sceneDroite], ["09j", sceneTourne], ["10a", sceneRiviere], ["10e", sceneParts], ["11a", sceneChoix], ["12a", sceneCaillou], ["12d", sceneEcart], ["12i", scenePerte], ["13a", sceneResume], ["13c", sceneRappel], ["13d", sceneCode], ["14a", null]];
const SCENES = [[LOGO - .75, deb("03a") - .5, sceneLogo], ...ORDRE.map(([n, f], i) => { const s = ORDRE[i + 1]; return f && [deb(n) - .15, deb(s[0]) - (s[1] ? .5 : .75), f]; }).filter(Boolean), [fin("14g") + .55, FIN + 9, sceneFin]];
function dessiner(t) {
  decor(t); const av = video(t); ecran.clearRect(0, 0, W, H); c = ecran;
  if (av > .01) { let g = c.createLinearGradient(0, 1330, 0, H); g.addColorStop(0, "rgba(14,14,15,0)"); g.addColorStop(1, `rgba(14,14,15,${.62 * av})`); c.fillStyle = g; c.fillRect(0, 1330, W, 590); surVisage(t, av); }
  SCENES.forEach(([a, b, f]) => {
    if (t < a - .4 || t > b + .62) return; const e = pas(t, a - .4, .75), s = pas(t, b - .12, .72), al = pas(t, a - .4, .6) * (1 - pas(t, b - .02, .56)); if (al <= .003) return;
    c = couche.getContext("2d"); c.clearRect(0, 0, W, H); f(t); c = ecran; const z = mix(.90, 1, e) * (1 + .42 * s); c.save(); c.globalAlpha = al; c.translate(540, 800); c.scale(z, z); c.drawImage(couche, -540, -800, W, H); c.restore();
  });
  titres(t); sousTitre(t); const n = pas(t, FIN - .8, .75); if (n > 0) { c.fillStyle = `rgba(14,14,15,${n})`; c.fillRect(0, 0, W, H); }
}
