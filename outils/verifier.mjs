// Tous les contrôles du dépôt, à lancer après outils/construire.py :  node outils/verifier.mjs
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { GESTES, etapesGestes } from '../source/logique/gestes.js';

const R = fileURLToPath(new URL('..', import.meta.url)), lire = (f) => readFileSync(R + f, 'utf8');
const json = (n) => JSON.parse(lire('source/donnees/' + n + '.json')), v = (n) => json(n).valeurs;
let fautes = 0;
const faute = (t) => { fautes++; console.log('  ✗ ' + t); };
const lancer = (nom, cmd, args) => { const r = spawnSync(cmd, args, { cwd: R, encoding: 'utf8' });
  if (r.error) return console.log('– ' + nom + ' : ' + cmd + ' absent, contrôle sauté');
  if (r.status) { faute(nom); console.log(r.stdout + r.stderr); } else console.log('✓ ' + nom); };

lancer('règles de calcul', process.execPath, ['--test', 'outils/tests.mjs']);
lancer('types', 'tsc', ['--noEmit', '--allowJs', '--checkJs', '--strict', '--target', 'es2022', '--module', 'esnext', '--moduleResolution', 'bundler', '--lib', 'es2022,dom',
  ...readdirSync(R + 'source/logique').filter((f) => f.endsWith('.js')).map((f) => 'source/logique/' + f)]);

const avant = fautes;
// Arbre : liens et écrans isolés
const arbre = json('arbre-diagnostic'), vus = new Set();
for (const [k, n] of Object.entries(arbre)) for (const o of n.options || []) { vus.add(o.next); if (!arbre[o.next]) faute(k + ' mène à un écran absent : ' + o.next); }
const RACINES = ['start', 'patient_rondo3_root', 'pro_rondo3_root', 'patient_sonnet_root', 'pro_sonnet_root'];
for (const k of Object.keys(arbre)) if (!vus.has(k) && !RACINES.includes(k)) faute('écran jamais atteint : ' + k);
// Cartes et garantie : renvois vers l'arbre
for (const [a, c] of Object.entries(v('cartes'))) for (const l of Object.values(c.pannes)) for (const k of l) if (!arbre[k.replace('*', '')]) faute('carte ' + a + ' : ' + k);
const g = v('garantie');
for (const k of [...g.panne, ...g.casse, ...Object.keys(g.accessoires)]) if (!arbre[k]) faute('garantie : ' + k);
// Pièces : écrans, modèles et repères existants
const pc = v('pieces');
for (const [k, p] of Object.entries(pc.pieces)) {
  for (const c of p.conclusions) if (!arbre[c]) faute('pièce ' + k + ' : écran absent ' + c);
  for (const m of p.modeles) if (!v('appareils')[m]) faute('pièce ' + k + ' : modèle inconnu ' + m);
}
for (const [m, r] of Object.entries(pc.reperes)) for (const [n, l] of Object.entries(r)) {
  if (!v('appareils')[m].reperes.some((x) => x.n === +n)) faute('pièces ' + m + ' : repère absent ' + n);
  for (const k of l) if (!pc.pieces[k]?.modeles.includes(m)) faute('pièces ' + m + ' : ' + k);
}
// Sources : chaque clé citée existe
const sources = v('sources'), cites = [['contact', json('contact').sources], ['pieces', json('pieces').sources], ...Object.entries(v('appareils')).map(([k, a]) => [k, a.sources])];
const diag = v('sources-diagnostic');
const STATUTS = ['confirme', 'deduit', 'sans-source', 'a-corriger', 'menu'], HORS = ['start', 'device_patient', 'device_pro'];
for (const k of Object.keys(arbre)) if (!HORS.includes(k) && !diag[k]) faute('écran sans statut de source : ' + k);
for (const [k, s] of Object.entries(diag)) { if (['confirme', 'deduit', 'a-corriger'].includes(s.statut) || s.sources.length) cites.push([k, s.sources]); if (!STATUTS.includes(s.statut)) faute(k + ' : statut inconnu ' + s.statut); if (!arbre[k]) faute('source pour un écran absent : ' + k); if (!['confirme', 'menu'].includes(s.statut) && !s.note) faute(k + ' : déduction sans explication'); }
// Gestes animés : dessin connu, source citée, déduction expliquée
for (const k of Object.keys(v('gestes-telephone'))) etapesGestes(v('gestes-telephone'), k).forEach((e, i) => { const n = k + ' étape ' + (i + 1);
  cites.push([n, e.sources]); if (e.geste !== 'nombre' && !GESTES[e.geste]) faute(n + ' : geste inconnu ' + e.geste); if (e.statut !== 'confirme' && !e.note) faute(n + ' : déduction sans explication'); });
for (const [k, l] of cites) if (!l?.length || l.some((s) => !sources[s])) faute('source inconnue ou manquante : ' + k);
// Images et modèles (« sonnet2-dessin » : tracé par source/vues/images.js)
const images = new Set(['sonnet2-dessin', ...readdirSync(R + 'source/images').map((f) => f.replace(/\.\w+$/, ''))]);
for (const [k, a] of Object.entries(v('appareils'))) for (const c of ['img', 'vign', 'imgFlux']) if (a[c] && !images.has(a[c])) faute(k + ' : image absente ' + a[c]);
for (const a of v('accessoires')) if (!existsSync(R + 'modeles/' + a.k + '.glb')) faute('modèle 3D absent : ' + a.k);
// Dépôt public : pas d'adresse nominative
const page = JSON.parse(lire('index.html').match(/<script type="__bundler\/template">\s*([\s\S]*?)\s*<\/script>/)[1]);
for (const m of page.match(/[\w.-]+@(?:\w+\.)?medel\.com/g) || []) if (/^[a-z]+\.[a-z]+@medel/i.test(m)) faute('adresse nominative : ' + m);
if (fautes === avant) console.log('✓ données : liens, renvois, sources, images');

lancer('index.html à jour avec source/', 'python3', ['outils/construire.py', '--verifier']);
console.log('  écrans de diagnostic : ' + STATUTS.map((t) => t + ' ' + Object.values(diag).filter((s) => s.statut === t).length).join(', '));
console.log(fautes ? fautes + ' faute(s)' : 'Tout est bon.');
process.exit(fautes ? 1 : 0);
