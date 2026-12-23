// Grades INS/MV : on part d'un PNJ de grade 0 (généré par engine.js) et on lui fait vivre des missions.
// Chaque mission tire une récompense (1d6 + modificateur) : niveau de pouvoir ou de talent, point de pouvoir, nouveau pouvoir.
// Dépend de DATA (data.js) et des fonctions d'engine.js ; utilise le même générateur à graine (R) : un PNJ reste reproductible.
const entre = (a, b) => a + Math.floor(R() * (b - a + 1));
const choix = t => t[entre(0, t.length - 1)];
const GR = () => DATA.grades;

// Puissance de l'aura selon les PP maximum
const aura = pp => pp <= 10 ? "Faible" : pp <= 20 ? "Moyenne" : pp <= 40 ? "Forte" : "Très forte";
// Un pouvoir vaut son niveau ; un pouvoir sans niveau (« unique ») vaut 1
const totalPouvoirs = p => p.pw.reduce((s, x) => s + (x.u ? 1 : x.lv), 0);
const atteintG2 = p => p.pp >= GR().seuilPP || totalPouvoirs(p) >= GR().seuilPouvoirs;
// Niveau maximum d'un pouvoir : sa caractéristique associée (6 au plus) ; 5 si elle n'est pas connue
const niveauMax = (p, x) => x.k ? Math.min(6, p.c[x.k]) : 5;
const montableP = (p, x) => !x.u && x.lv < niveauMax(p, x);

function tirerGrade() {
  let r = R() * GR().poids.reduce((a, b) => a + b);
  return GR().poids.findIndex(w => (r -= w) < 0);
}

function nouveauPouvoir(p, ctx) {
  const st = ctx.S.t.split(","), tb = TB[p.camp];
  for (let i = 0; i < 100; i++) {
    // 70 % table du supérieur (1d6), 30 % table générale (d666) ; sortie de secours vers la table générale si tout est saturé
    const general = i >= 20 || R() >= GR().partSuperieur;
    const n = general ? look(tb.p, roll(3)).n : st[d6() - 1], connu = p.pw.find(x => x.n == n), inf = pwInfo(p.camp, ctx.S, n);
    if (connu && !cumul(n)) { if (montableP(p, connu)) { connu.lv++; return; } continue; } // déjà connu : +1 niveau, sinon relancer
    const x = { n, s: "mission", lv: 1, num: NUM[p.camp][n] || "spé", u: inf.u, k: inf.k };
    p.pw.push(x);
    const k = applyEffect(x, p.c, p.T, ctx.P);
    if (k == "VO") p.pp++; // une volonté plus haute relève aussi les PP maximum
    return;
  }
}

function monterTalent(p, ctx) {
  const t = wp(TL, t => tw(ctx.P, t.n)), c = p.T[t.n], max = x => Math.min(6, p.c[x.k]);
  if (!c) p.T[t.n] = { l: 1, c: t.c, k: t.k };
  else if (!c.p && c.l < max(c)) c.l++;
  else { const autres = Object.values(p.T).filter(x => !x.p && x.l < max(x)); if (autres.length) choix(autres).l++; }
}

function monterNiveau(p, ctx) {
  const pv = p.pw.filter(x => montableP(p, x));
  if (pv.length && R() < GR().partNiveauPouvoir) choix(pv).lv++; else monterTalent(p, ctx);
}

function mission(p, ctx) {
  const r = d6() + choix(GR().modifs);
  if (r >= 9 || (r >= 3 && r <= 4)) monterNiveau(p, ctx);
  if (r >= 9 || (r >= 5 && r <= 6)) p.pp++;
  if (r >= 7) nouveauPouvoir(p, ctx);
  p.missions++;
}

// g0 : PNJ de grade 0 ; sel : "" (tirage aléatoire) ou 0 à 3
function appliquerGrade(g0, S, P, sel) {
  const grade = sel === "" || sel == null ? tirerGrade() : +sel, ctx = { S, P };
  let p = JSON.parse(JSON.stringify(g0)); p.missions = 0;
  p.pw.forEach(x => { const i = pwInfo(p.camp, S, x.n); x.u = i.u; x.k = i.k; });
  if (grade === 1) {
    for (let n = entre(...GR().missionsG1); n > 0; n--) {
      const essai = JSON.parse(JSON.stringify(p)); mission(essai, ctx);
      if (atteintG2(essai)) break; // un grade 1 reste sous les seuils du grade 2
      p = essai;
    }
    p.missions = Math.max(p.missions, 1);
  }
  if (grade >= 2) while (!atteintG2(p) && p.missions < 100) mission(p, ctx);
  if (grade === 3) for (let n = entre(...GR().missionsG3); n > 0; n--) mission(p, ctx);
  p.pv = p.c.FO * p.rule.pv;
  p.grade = grade; p.aura = aura(p.pp); p.total = totalPouvoirs(p);
  // noms de grade et pouvoirs annexes propres au supérieur (S.g), à défaut libellés génériques
  p.gn = Array.from({ length: grade }, (_, i) => (S.g && S.g[i]) || { n: "", p: "Pouvoir de grade " + (i + 1) });
  return p;
}

// Contrôle des règles de grade sur des PNJ générés
function selfTestGrades(n = 60) {
  const err = [];
  for (let s = 1; s <= n; s++) for (const sup of DATA.sup) for (const grade of [1, 2, 3]) {
    const g = gen(sup.c, sup.n, "", s * 7, "" + grade);
    if (g.grade != grade || g.aura != aura(g.pp)) err.push("grade/aura");
    if (grade == 1 && atteintG2(g)) err.push("grade 1 au-dessus des seuils");
    if (grade >= 2 && !atteintG2(g)) err.push("grade " + grade + " sous les seuils");
    if (g.pp < g.c.VO + 4 || g.pv != g.c.FO * g.rule.pv) err.push("PP/PV");
    // le pouvoir propre peut démarrer au niveau 2 (règle de création), même si sa caractéristique est plus basse
    if (g.pw.some(x => !x.u && x.lv > Math.max(niveauMax(g, x), x.s.startsWith("supérieur (pouvoir") ? 2 : 0))) err.push("niveau de pouvoir > caractéristique");
    if (Object.values(g.T).some(t => !t.p && t.l > Math.min(6, g.c[t.k]))) err.push("niveau de talent > caractéristique");
    const u = g.pw.filter(x => !cumul(x.n)).map(x => x.n); if (new Set(u).size != u.length) err.push("doublon de pouvoir");
  }
  return err.slice(0, 5);
}
