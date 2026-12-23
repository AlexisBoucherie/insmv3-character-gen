// Moteur de génération. Dépend de DATA (data.js). Aucun accès au DOM.
const K = ["FO", "VO", "PE", "AG", "PR", "AP"];
const KN = { FO: "Force", VO: "Volonté", PE: "Perception", AG: "Agilité", PR: "Précision", AP: "Apparence" };
const CAT = { ph: "physique", ar: "artistique", sc: "scientifique", co: "communication", ru: "ruse", cb: "combat" };
const COST = [0, 1, 2, 4, 8];

// Résultats valides : d666 lu "1/2/3" = 123 (jamais additionné) ; d66 = 2 dés lus de même façon
const V = [], V2 = [];
for (let a = 1; a < 7; a++) for (let b = 1; b < 7; b++) { V2.push("" + a + b); for (let c = 1; c < 7; c++) V.push("" + a + b + c); }

// Attributs d'un pouvoir (chaîne parallèle aux tables) : lettre de la caractéristique associée (F V P A R H = FO VO PE AG PR AP),
// « * » = pouvoir sans niveau (« unique »), « - » = aucune ; une chaîne vide = inconnu
const KC = { F: "FO", V: "VO", P: "PE", A: "AG", R: "PR", H: "AP" };
const parse = (s, L, A) => {
  const o = [], AT = A ? A.split(";") : []; let i = 0;
  s.split(";").forEach((c, ci) => {
    const d = c[0] == "~" ? 2 : 1; if (d == 2) c = c.slice(1);
    let l = ""; if (c.includes("|")) [l, c] = c.split("|");
    const at = (AT[ci] || "").split(",");
    c.split(",").forEach((n, ni) => { const t = at[ni] || "";
      o.push({ de: L[i], a: L[i + d - 1], n: l ? l + " (" + n + ")" : n, u: t.includes("*"), k: KC[t[0]] || null }); i += d; });
  });
  if (i != L.length) throw new Error("Table incomplète : " + i + "/" + L.length);
  return o;
};
const TB = {
  ange:  { p: parse(DATA.pa, V, DATA.aa), l: parse(DATA.la, V2) },
  demon: { p: parse(DATA.pd, V, DATA.ad), l: parse(DATA.ld, V2) }
};
// Numéro de chaque pouvoir dans la table générale du camp (plage complète, ex. 121-122), pour l'affichage « [121-122] Dents »
const NUM = {};
for (const c of ["ange", "demon"]) { NUM[c] = {}; for (const x of TB[c].p) if (!(x.n in NUM[c])) NUM[c][x.n] = x.de == x.a ? x.de : x.de + "-" + x.a; }
const TL = DATA.tal.split(";").flatMap(g => { const [c, it] = g.split("|"); return it.split(",").map(x => { const [n, k] = x.split(":"); return { n, k, c }; }); });

let R; // générateur pseudo-aléatoire à graine (mulberry32)
const seedRng = s => { let a = s >>> 0; R = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const d6 = () => 1 + (R() * 6 | 0);
const roll = n => Array.from({ length: n }, d6).join("");
const ri = a => a[R() * a.length | 0];
const wp = (a, w) => { let r = R() * a.reduce((s, x) => s + w(x), 0); for (const x of a) { r -= w(x); if (r < 0) return x; } return a[a.length - 1]; };
const look = (t, r) => t.find(e => r >= e.de && r <= e.a);
const tw = (P, n) => P.p.split(",").includes(n) ? 6 : P.s.split(",").includes(n) ? 2 : .05; // poids d'un talent
const cumul = n => /^Talent|^Augmentation permanente/.test(n); // seuls pouvoirs tirables plusieurs fois
// Attributs d'un pouvoir pour un supérieur : u = sans niveau, k = caractéristique associée
const KW = { force: "FO", volonté: "VO", perception: "PE", agilité: "AG", précision: "PR", apparence: "AP" };
const ATTR = {}; for (const c of ["ange", "demon"]) { ATTR[c] = {}; for (const x of TB[c].p) if (!(x.n in ATTR[c])) ATTR[c][x.n] = x; }
function pwInfo(camp, S, n) {
  if (cumul(n)) return { u: true, k: null };
  if (S.x && n == S.x.n) { const seg = S.x.i.split(" · "); return { u: /unique/.test(seg[0]), k: KW[(seg[2] || "").split(" ")[0]] || null }; }
  return ATTR[camp][n] || { u: false, k: null };
}
// Effet d'un pouvoir : augmentation permanente (+1, max 6) ou talent BONUS de niveau 6 ; renvoie la caractéristique augmentée
function applyEffect(p, cc, T, P) {
  let m = p.n.match(/^Augmentation permanente.*?(force|volonté|perception|agilité|précision|apparence)/);
  if (m) { const k = K.find(k => KN[k].toLowerCase() == m[1]); cc[k] = Math.min(6, cc[k] + 1); p.e = "+1 " + KN[k]; return k; }
  m = p.n.match(/^Talent.*?(physique|artistique|scientifique|communication|ruse|combat)/);
  if (m) {
    const cat = Object.keys(CAT).find(k => CAT[k] == m[1]);
    let pool = TL.filter(t => t.c == cat && !T[t.n]);                      // de préférence un talent non possédé
    if (!pool.length) pool = TL.filter(t => t.c == cat && !T[t.n + " bonus"]); // sinon un doublon, noté « bonus »
    if (!pool.length) return null;
    const t = wp(pool, t => tw(P, t.n)), key = T[t.n] ? t.n + " bonus" : t.n;
    T[key] = { l: 6, c: t.c, k: t.k, p: 1 }; p.e = key + " (6)";
  }
  return null;
}

function gen(campSel, supName, profName, seed, gradeSel) {
  seedRng(seed);
  const arch = profName == "archetype"; if (arch) profName = ""; // archétype du supérieur
  const ok = (p, c) => DATA.prof[p].a.includes(c[0]); // profil autorisé pour ce camp
  let S = supName ? DATA.sup.find(s => s.n == supName) : null;
  if (!S) { // camp choisi, sinon imposé par un profil réservé, sinon tiré à pile ou face
    const pc = profName && DATA.prof[profName].a.length == 1 ? (DATA.prof[profName].a == "a" ? "ange" : "demon") : "";
    S = ri(DATA.sup.filter(s => s.c == (campSel || pc || ri(["ange", "demon"]))));
  }
  let pn = profName;
  if (arch && S.p1) pn = S.p2 && R() < DATA.arch2 ? S.p2 : S.p1;
  if (!pn || !ok(pn, S.c)) pn = ri(Object.keys(DATA.prof).filter(p => ok(p, S.c)));
  const P = DATA.prof[pn];
  const rule = DATA.reg[S.c], tb = TB[S.c];

  // 1. Caractéristiques : 1 partout, puis points pondérés par le profil (max 5)
  const c = {}; K.forEach(k => c[k] = 1);
  for (let i = 0; i < rule.c - 6; i++) c[wp(K.filter(k => c[k] < 5), k => 1 + (P.b[K.indexOf(k)] - 1) / 2)]++;

  // 2. Talents : un schéma de niveaux (ex. [3,3,2,2]) ; 2 à 3 talents principaux, le reste en secondaires ;
  // niveau <= caractéristique associée
  const sch = wp(rule.sch, x => typeof x[1] == "string" ? P.w[+x[1][1]] : x[1])[0].slice().sort((a, b) => b - a);
  const np = sch.length < 3 ? sch.length : 2 + (R() < .5 ? 1 : 0), PL = P.p.split(","), SL = P.s.split(","), T = {};
  sch.forEach((l0, i) => {
    for (let l = l0; l > 0; l--) for (const pool of i < np ? [PL, SL, 0] : [SL, PL, 0]) {
      const o = TL.filter(t => !T[t.n] && c[t.k] >= l && (!pool || pool.includes(t.n)));
      if (o.length) { const t = wp(o, t => 1 + c[t.k] / 5); T[t.n] = { l, c: t.c, k: t.k }; return; }
    }
  });

  // Points restants (niveau demandé inaccessible faute de caractéristique) : toujours dépensés en entier
  const spent = () => Object.values(T).reduce((a, t) => a + COST[t.l], 0);
  for (let left = rule.t - spent(); left > 0; left = rule.t - spent()) {
    const o = [];
    for (const t of TL) { const cur = T[t.n] ? T[t.n].l : 0, nl = cur + 1; if (nl <= 3 && nl <= c[t.k] && COST[nl] - COST[cur] <= left) o.push({ t, nl }); }
    if (!o.length) break;
    const x = wp(o, y => tw(P, y.t.n) * (1 + c[y.t.k] / 5));
    T[x.t.n] = { l: x.nl, c: x.t.c, k: x.t.k };
  }

  // 3. Pouvoirs : le pouvoir propre du supérieur (toujours), 1 tiré au 1d6 sur sa table (s'il retombe sur le
  // pouvoir propre, celui-ci passe au niveau 2), puis 2 tirés au d666 sur la table générale (doublons relancés)
  const pw = [], has = n => pw.some(p => p.n == n);
  const add = (src, pick) => { for (let i = 0; i < 60; i++) { const n = pick(); if (!has(n) || cumul(n)) { pw.push({ n, s: src, lv: 1 }); return; } } };
  const gen666 = () => look(tb.p, roll(3)).n, st = S.t.split(","), own = st[5];
  pw.push({ n: own, s: "supérieur (pouvoir propre)", lv: 1 });
  const r1 = st[d6() - 1];
  if (r1 == own) pw[0].lv = 2; else pw.push({ n: r1, s: "supérieur (1d6)", lv: 1 });
  add("table générale", gen666); add("table générale", gen666);

  // 4. Effets : augmentations permanentes (+1, max 6) et talents au niveau 6
  const cc = { ...c };
  for (const p of pw) {
    p.num = p.s.startsWith("supérieur (pouvoir") ? "spé" : NUM[S.c][p.n] || "spé"; // « spé » = pouvoir propre du supérieur
    applyEffect(p, cc, T, P);
  }

  // 5. Limitation (d66), valeurs dérivées (après les pouvoirs), identité
  const lim = look(tb.l, roll(2)).n, I = DATA.id;
  const au = cc.AP >= 4 ? "séduisant" : cc.AP <= 2 ? "effacé" : "ordinaire";
  const g = {
    seed, camp: S.c, sup: S.n, dom: S.d, sp: S.x, rec: S.r, prof: P.n, c: cc, base: c, T, pw, lim, rule,
    pv: cc.FO * rule.pv, pp: cc.VO + 4,
    id: {
      nom: ri(I.pre) + " " + ri(I.nom), adr: (1 + (R() * 80 | 0)) + " " + ri(I.rue) + ", " + ri(I.ville), job: ri(P.m),
      look: `${ri(I.taille)}, ${ri(I.corps)}, ${au}, cheveux ${ri(I.cheveux)}, yeux ${ri(I.yeux)}, ${ri(I.signe)}`
    }
  };
  return appliquerGrade(g, S, P, gradeSel); // grades.js : 0 = création, 1 à 3 = missions accomplies
}

function sheet(g) {
  const tal = Object.entries(g.T).sort((a, b) => b[1].l - a[1].l).map(([n, t]) => `${n} (${t.l})${t.p ? " [pouvoir]" : ""}`).join(", ");
  return [
    `${g.id.nom} — ${g.id.job}`, `${g.camp == "ange" ? "Ange" : "Démon"} ${/^[AEIOUÉ]/.test(g.sup) ? "d’" : "de "}${g.sup}${g.dom ? " (" + g.dom + ")" : ""} · profil ${g.prof}`,
    `Grade ${g.grade} · aura ${g.aura}${g.missions ? " · " + g.missions + " mission" + (g.missions > 1 ? "s" : "") + " accomplie" + (g.missions > 1 ? "s" : "") : ""}`, "",
    K.map(k => `${k} ${g.c[k]}`).join("  "), `PV ${g.pv}   PP ${g.pp}`, "",
    "Talents : " + tal, "",
    "Pouvoirs (niveau 1 sauf mention) :", ...g.pw.map(p => `- [${p.num}] ${p.n}${p.lv > 1 ? " (niveau " + p.lv + ")" : ""}${p.e ? " → " + p.e : ""}  [${p.s}]` + (g.sp && p.n == g.sp.n ? `\n    ${g.sp.i}\n    ${g.sp.d}` : "")), "",
    ...(g.gn.length ? ["Grades :", ...g.gn.map((x, i) => `- Grade ${i + 1}${x.n ? " · " + x.n : ""} : ${x.p}`), ""] : []),
    "Limitation : " + g.lim, "",
    ...(g.rec ? ["Récupération des PP (" + g.sup + ") : " + g.rec, ""] : []),
    "Adresse : " + g.id.adr, "Apparence : " + g.id.look, "", "Graine : " + g.seed
  ].join("\n");
}

// Auto-test : invariants des règles sur plusieurs centaines de personnages
function selfTest(n = 300) {
  const err = []; let cnt = 0, under = 0;
  for (const [pn, P] of Object.entries(DATA.prof)) for (const t of [...P.p.split(","), ...P.s.split(",")]) if (!TL.some(x => x.n == t)) err.push("talent inconnu " + pn + " : " + t);
  for (let s = 1; s <= n; s++) for (const sup of DATA.sup) for (const pn of Object.keys(DATA.prof).filter(p => DATA.prof[p].a.includes(sup.c[0]))) { cnt++;
    const g = gen(sup.c, sup.n, pn, s, "0"), r = g.rule;
    const sum = K.reduce((a, k) => a + g.base[k], 0);
    const cost = Object.values(g.T).filter(t => !t.p).reduce((a, t) => a + COST[t.l], 0);
    if (sum != r.c) err.push("caracs " + sum);
    if (K.some(k => g.base[k] < 1 || g.base[k] > 5)) err.push("carac hors 1-5");
    if (cost != r.t) err.push("budget talents " + cost + "/" + r.t);
    if (Object.values(g.T).some(t => !t.p && t.l > 3)) err.push("niveau 4");
    if (Object.values(g.T).some(t => !t.p && (t.l > 4 || t.l > g.base[t.k]))) err.push("plafond talent");
    if (!(g.pw.length == 4 || g.pw.length == 3 && g.pw[0].lv == 2)) err.push("pouvoirs");
    if (g.pw[0].n != sup.t.split(",")[5] || g.pw[0].s != "supérieur (pouvoir propre)") err.push("pouvoir propre");
    const u = g.pw.filter(p => !cumul(p.n)).map(p => p.n); if (new Set(u).size != u.length) err.push("doublon");
  }
  err.push(...selfTestGrades(Math.max(10, n / 5 | 0)));
  return err.length ? err.slice(0, 5) : "OK (" + cnt + " PNJ testés, tables complètes, budget de talents toujours épuisé)";
}
