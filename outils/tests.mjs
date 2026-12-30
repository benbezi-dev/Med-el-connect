// Règles de calcul de source/logique/ :  node --test outils/tests.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { etatGarantie } from '../source/logique/garantie.js';
import { etatStandard } from '../source/logique/horaires.js';
import { resumeDiagnostic } from '../source/logique/diagnostic.js';
import { GESTES, DUREE, poseGeste, avanceeGlisse, dansCible, etapesGestes } from '../source/logique/gestes.js';
import { photographier, relire } from '../source/logique/progression.js';

test('garantie : au mois près', () => {
  const auj = new Date(2026, 9, 21);
  assert.equal(etatGarantie('2022-03', 5, auj).etat, 'sous');
  assert.equal(etatGarantie('2022-03', 5, auj).moisRestants, 5);
  assert.equal(etatGarantie('2021-10', 5, auj).etat, 'limite');
  assert.equal(etatGarantie('2021-09', 5, auj).etat, 'finie');
  assert.equal(etatGarantie('2024-11', 2, auj).etat, 'sous');
  assert.equal(etatGarantie('2024-09', 2, auj).finAn, 2026);
});

test('standard : heure de Paris, hiver et été', () => {
  const plages = [['09:00', '13:00'], ['14:00', '17:00']], a = (d) => etatStandard(plages, new Date(d)).texte;
  assert.equal(a('2026-12-30T07:59Z'), 'Ouvre aujourd’hui à 9 h');
  assert.equal(a('2026-12-30T08:00Z'), 'Ouvert jusqu’à 13 h');
  assert.equal(a('2026-12-30T12:00Z'), 'En pause, reprise à 14 h');
  assert.equal(a('2026-12-30T16:00Z'), 'Fermé, réouverture demain à 9 h');
  assert.equal(a('2027-01-01T17:00Z'), 'Fermé, réouverture lundi à 9 h');
  assert.equal(a('2027-01-02T10:00Z'), 'Fermé, réouverture lundi à 9 h');
  assert.equal(a('2027-01-03T10:00Z'), 'Fermé, réouverture demain à 9 h');
  assert.equal(a('2027-07-05T07:00Z'), 'Ouvert jusqu’à 13 h');
});

const ecrans = {
  home: { type: 'menu', title: 'Accueil', options: [] }, appareil: { type: 'menu' }, aide: { type: 'menu' }, help: { type: 'form' },
  q: { type: 'menu', vue: 'sonnet', title: 'Le voyant est-il rouge ?', options: [{ to: 'b', title: 'Oui' }] }, b: { type: 'bilan', title: 'Changer les piles' },
};
test('résumé joint au message', () => {
  const lignes = ['- Le voyant est-il rouge ? Oui', 'Conclusion : Changer les piles'];
  assert.deepEqual(resumeDiagnostic(ecrans, ['home', 'q', 'b']), lignes);
  assert.deepEqual(resumeDiagnostic(ecrans, ['home', 'q', 'b', 'help']), lignes);
  assert.deepEqual(resumeDiagnostic(ecrans, ['home', 'help']), []);
  assert.deepEqual(resumeDiagnostic(ecrans, ['home', 'q']), []);
});

const etat = { stack: ['home', 'appareil', 'aide', 'q'], stepIndex: 0, platform: 'Apple', profil: 'patient', appareil: 's2', nombre: 2, progress: {}, quiz: {},
  contact: { canal: 'sms', oreilles: ['g'] }, form: { nom: 'Dupont', mail: 'a@b.fr', tel: '0600000000', desc: 'privé' } };
const T = Date.UTC(2026, 11, 30), J = 864e5, lit = (t, d = T) => relire(t, ecrans, { s2: {} }, d);
test('progression : relue à l’identique, sans les coordonnées', () => {
  const texte = JSON.stringify(photographier(etat, T));
  for (const prive of ['Dupont', 'a@b.fr', '0600000000', 'privé']) assert.ok(!texte.includes(prive));
  assert.deepEqual(lit(texte), photographier(etat, T));
});
test('progression : le nombre de processeurs est repris, un par défaut', () => {
  const p = photographier(etat, T);
  assert.equal(lit(JSON.stringify(p)).nombre, 2);
  assert.equal(lit(JSON.stringify({ ...p, nombre: undefined })).nombre, 1);
});
test('progression : écartée si inutilisable', () => {
  const p = photographier(etat, T), avec = (x) => JSON.stringify({ ...p, ...x });
  assert.equal(photographier({ ...etat, stack: ['home', 'appareil', 'aide'] }), null);
  assert.ok(lit(avec({}), T + 30 * J));
  assert.equal(lit(avec({}), T + 31 * J), null);
  for (const t of [null, '', '{', 'null', '[]', '3', avec({ format: 0 }), avec({ stack: ['home', 'appareil', 'aide', 'disparu'] }),
    avec({ stack: ['home', 'appareil', 'aide', 'toString'] }), avec({ appareil: 'inconnu' }), avec({ stepIndex: -1 }), avec({ quiz: null })]) assert.equal(lit(t), null, String(t));
});

test('gestes : la démonstration part de l’état de départ et finit à l’arrivée', () => {
  for (const [nom, g] of Object.entries(GESTES)) {
    const a = poseGeste(g, 0), z = poseGeste(g, DUREE);
    assert.deepEqual([a.prog, a.res, z.prog, z.res], [0, 0, 1, 1], nom);
    assert.deepEqual([a.doigt.vu, z.doigt.vu], [0, 0], nom);
    let avant = 0;
    for (let t = 0; t <= DUREE; t += 50) { const p = poseGeste(g, t).prog; assert.ok(p >= avant, nom); avant = p; }
  }
});
test('gestes : un essai au doigt est jugé avec tolérance', () => {
  const b = GESTES.balayer, [x, y] = b.de, dy = b.vers[1] - y;
  assert.equal(avanceeGlisse(b, 0, dy), 1);
  assert.equal(avanceeGlisse(b, 0, -40), 0);
  assert.ok(avanceeGlisse(b, 60, dy / 2) > .49);
  assert.ok(dansCible(b, x + 20, y + 10));
  assert.ok(!dansCible(GESTES.maintenir, 10, 370));
});
test('gestes : la cible du doigt est dans la zone, une étape reprise garde ses changements', () => {
  for (const [nom, g] of Object.entries(GESTES)) assert.ok(dansCible(g, g.de[0], g.de[1]), nom);
  const t = { a: [{ geste: 'x', h: 'A', p: 'p' }], b: [{ reprend: 'a/x', h: 'B' }], c: [{ reprend: 'b/x' }], d: [{ reprend: 'a/y' }] };
  assert.deepEqual(etapesGestes(t, 'c'), [{ geste: 'x', h: 'B', p: 'p' }]);
  assert.throws(() => etapesGestes(t, 'd'));
});
