/**
 * Un geste à montrer. Coordonnées dans la scène dessinée (320 × 360).
 * @typedef {{type:'glisser'|'maintenir'|'toucher', de:number[], vers?:number[], zone:number[],
 *   avant:Record<string,number>, apres:Record<string,number>, suit?:string, duo?:number}} Geste
 * de, vers : départ et arrivée du doigt. zone : x, y, largeur, hauteur à toucher.
 * duo : appuyer avec deux doigts, à cette distance de part et d'autre de de.
 * avant, apres : état du dessin. suit : la valeur qui accompagne le doigt pendant le geste.
 */

const REG = { reg: 1 }, LISTE = { reg: 1, sw: 1, rech: 1, trouve: 1 };

/** Toucher qui mène d'un écran au suivant. @param {number} x @param {number} y @returns {Geste} */
const page = (x, y, l = 208, h = 50) => ({ type: 'toucher', de: [x, y], zone: [l > 200 ? 56 : x - l / 2, y - h / 2, l, h], avant: {}, apres: { suite: 1 } });

/** @type {Record<string, Geste>} */
export const GESTES = {
  eteindre: { type: 'glisser', de: [140, 262], vers: [140, 300], zone: [85, 190, 110, 150], avant: { led: 1 }, apres: { couv: 1 }, suit: 'couv' },
  approcher: { type: 'glisser', de: [86, 250], vers: [122, 250], zone: [10, 40, 150, 310], avant: { couv: 1, loin: 1, tel: 1 }, apres: { couv: 1, tel: 1 }, suit: 'loin' },
  allumer: { type: 'glisser', de: [122, 300], vers: [122, 262], zone: [67, 200, 110, 160], avant: { couv: 1, tel: 1 }, apres: { tel: 1, led: 1 }, suit: 'couv' },
  balayer: { type: 'glisser', de: [160, 36], vers: [160, 240], zone: [40, 10, 240, 120], avant: {}, apres: { pan: 1 }, suit: 'pan' },
  maintenir: { type: 'maintenir', de: [160, 116], zone: [122, 80, 76, 96], avant: { pan: 1 }, apres: REG },
  activer: { type: 'toucher', de: [238, 126], zone: [56, 98, 208, 56], avant: REG, apres: { reg: 1, sw: 1 } },
  rechercher: { type: 'toucher', de: [160, 188], zone: [56, 160, 208, 56], avant: { reg: 1, sw: 1 }, apres: LISTE },
  choisir: { type: 'toucher', de: [150, 220], zone: [56, 192, 208, 56], avant: LISTE, apres: { ...LISTE, dial: 1 } },
  connecter: { type: 'toucher', de: [150, 220], zone: [56, 192, 208, 56], avant: LISTE, apres: { ...LISTE, ok: 1 } },
  valider: { type: 'toucher', de: [216, 292], zone: [160, 266, 108, 52], avant: { ...LISTE, dial: 1 }, apres: { ...LISTE, ok: 1 } },
  // Matériel : ancien couvercle, AudioStream, prise et adaptateur du RONDO 3.
  oter: { type: 'glisser', de: [140, 240], vers: [140, 325], zone: [85, 140, 110, 210], avant: {}, apres: { couv: 3, parti: 1 }, suit: 'couv' },
  audiostream: { type: 'glisser', de: [122, 325], vers: [122, 225], zone: [60, 235, 124, 125], avant: { couv: 2.6, tel: 1 }, apres: { tel: 1, led: 1 }, suit: 'couv' },
  cache: { type: 'glisser', de: [172, 226], vers: [146, 262], zone: [100, 175, 120, 100], avant: {}, apres: { cap: 1 }, suit: 'cap' },
  adaptateur: { type: 'glisser', de: [100, 325], vers: [100, 262], zone: [45, 245, 110, 115], avant: { cap: 1, bas: 1, tel: 1 }, apres: { cap: 1, tel: 1, branche: 1 }, suit: 'bas' },
  // Télévision et AudioLink XT : dessinés dans source/vues/gestes-audiolink.js.
  'tv-cable': { type: 'glisser', de: [224, 250], vers: [224, 168], zone: [160, 196, 128, 110], avant: {}, apres: { branche: 1 }, suit: 'branche' },
  'xt-allumer': { type: 'maintenir', de: [160, 76], zone: [102, 44, 116, 66], avant: {}, apres: { etat: 1 } },
  'xt-appairer': { type: 'maintenir', de: [160, 148], zone: [98, 114, 124, 68], duo: 31, avant: { etat: 1 }, apres: { etat: 1, cligne: 1 } },
  'xt-sonnet': { type: 'glisser', de: [122, 300], vers: [122, 262], zone: [67, 200, 110, 160], avant: { couv: 1, etat: 1, cligne: 1 }, apres: { etat: 1, trouve: 1, led: 1 }, suit: 'couv' },
  'xt-station': { type: 'glisser', de: [160, 128], vers: [160, 232], zone: [105, 16, 110, 230], avant: { etat: 1 }, apres: { etat: 1, pose: 1 }, suit: 'pose' },
  'tv-allumer': { type: 'toucher', de: [167, 248], zone: [138, 220, 58, 56], avant: {}, apres: { tv: 1 } },
  // Aide auditive de l'autre côté.
  'aide-eteindre': { type: 'glisser', de: [160, 118], vers: [160, 218], zone: [95, 40, 130, 170], avant: {}, apres: { range: 1 }, suit: 'range' },
  'aide-allumer': { type: 'glisser', de: [88, 246], vers: [88, 136], zone: [20, 170, 136, 160], avant: { range: 1, etat: 1, cligne: 1 }, apres: { etat: 1, cligne: 1, aide: 1 }, suit: 'range' },
  'aide-tel': { type: 'glisser', de: [88, 246], vers: [88, 136], zone: [20, 170, 136, 160], avant: { range: 1 }, apres: {}, suit: 'range' },
  'aide-sonnet': { type: 'glisser', de: [122, 300], vers: [122, 262], zone: [67, 200, 110, 160], avant: { couv: 1, etat: 1, cligne: 1, aide: 1 }, apres: { etat: 1, trouve: 1, aide: 1, led: 1 }, suit: 'couv' },
  'xt-micro': { type: 'toucher', de: [193, 100], zone: [170, 76, 48, 50], avant: { etat: 1 }, apres: { etat: 1, micro: 1 } },
  // Récepteur FM et boucle magnétique.
  'fm-recepteur': { type: 'glisser', de: [160, 290], vers: [160, 206], zone: [95, 220, 130, 135], avant: {}, apres: { monte: 1 }, suit: 'monte' },
  'fm-brancher': { type: 'glisser', de: [160, 320], vers: [160, 260], zone: [95, 250, 130, 110], avant: { etat: 1 }, apres: { etat: 1, monte: 1 }, suit: 'monte' },
  'fm-ecouter': { type: 'toucher', de: [178, 122], zone: [146, 90, 66, 66], avant: { etat: 1 }, apres: { etat: 1, ecoute: 1 } },
  'boucle-placer': { type: 'glisser', de: [160, 312], vers: [160, 166], zone: [85, 240, 150, 118], avant: { etat: 1 }, apres: { etat: 1, monte: 1 }, suit: 'monte' },
  'boucle-toucher': { type: 'toucher', de: [99, 140], zone: [68, 110, 56, 62], avant: { etat: 1 }, apres: { etat: 1, tele: 1, ecoute: 1 } },
  // SONNET 3 d'un côté, SONNET 2 ou RONDO 3 de l'autre.
  'oter-as': { type: 'glisser', de: [140, 240], vers: [140, 325], zone: [85, 140, 110, 210], avant: {}, apres: { couv: 3, parti: 1 }, suit: 'couv' },
  'mixte-rondo-off': { type: 'maintenir', de: [160, 140], zone: [100, 80, 120, 120], avant: {}, apres: { eteint: 1 } },
  'mixte-poser-s3': { type: 'glisser', de: [160, 308], vers: [72, 195], zone: [105, 250, 115, 110], avant: { couv: 1, etat: 1, cligne: 1 }, apres: { couv: 1, etat: 1, cligne: 1, monte: 1 }, suit: 'monte' },
  'mixte-allumer-s3': { type: 'glisser', de: [285, 280], vers: [285, 240], zone: [235, 180, 85, 150], avant: { couv: 1, etat: 1, cligne: 1, monte: 1 }, apres: { etat: 1, cligne: 1, monte: 1, trouve: 1, led: 1 }, suit: 'couv' },
  'mixte-poser-s2': { type: 'glisser', de: [160, 308], vers: [72, 195], zone: [105, 250, 115, 110], avant: { couv: 1.6, etat: 1, cligne: 1, trouve: 1 }, apres: { couv: 1.6, etat: 1, cligne: 1, trouve: 1, monte: 1 }, suit: 'monte' },
  'mixte-allumer-s2': { type: 'glisser', de: [285, 300], vers: [285, 250], zone: [235, 190, 85, 165], avant: { couv: 1.6, etat: 1, cligne: 1, trouve: 1, monte: 1 }, apres: { etat: 1, trouve: 1, aide: 1, monte: 1, led: 1 }, suit: 'couv' },
  'mixte-poser-r3': { type: 'glisser', de: [256, 190], vers: [110, 190], zone: [205, 135, 110, 170], avant: { etat: 1, cligne: 1, trouve: 1 }, apres: { etat: 1, cligne: 1, trouve: 1, monte: 1 }, suit: 'monte' },
  'mixte-allumer-r3': { type: 'maintenir', de: [110, 190], zone: [72, 145, 76, 90], avant: { etat: 1, cligne: 1, trouve: 1, monte: 1 }, apres: { etat: 1, trouve: 1, aide: 1, monte: 1 } },
  'mixte-micro-s2': { type: 'toucher', de: [193, 100], zone: [170, 76, 48, 50], avant: { etat: 1 }, apres: { etat: 1, micro: 1 } },
  'mixte-micro-r3': { type: 'toucher', de: [193, 100], zone: [170, 76, 48, 50], avant: { etat: 1 }, apres: { etat: 1, micro: 1 } },
  // Écrans enchaînés : dessinés dans source/vues/gestes-ecrans.js.
  'ios-reglages': page(234, 275, 58, 68),
  'ios-defiler': { type: 'glisser', de: [160, 310], vers: [160, 160], zone: [48, 100, 224, 260], avant: {}, apres: { defile: 1 }, suit: 'defile' },
  'ios-accessibilite': page(150, 240), 'ios-auditifs': page(150, 156), 'ios-chercher': page(150, 130, 208, 60),
  'ios-choisir': page(150, 226), 'ios-connecter': page(150, 226), 'ios-jumeler': page(210, 276, 104, 52),
  'ak-ouvrir': page(160, 275, 58, 68), 'ak-menu': page(74, 78, 48, 48), 'ak-options': page(130, 150),
  'ak-audiostream': page(150, 214), 'ak-configurer': page(150, 128), 'ak-cote': page(150, 184), 'ak-deux': page(150, 234),
  'ak-aides': page(150, 262), 'ak-suivant': page(160, 320, 180, 50), 'ak-relier': page(160, 320, 180, 50),
  'ak-nom': page(160, 234, 180, 52), 'ak-jumeler': page(210, 276, 104, 52),
  // Ajouter un processeur dans AudioKey.
  'android-localisation': page(238, 127, 60, 56), 'ios-position': page(222, 286), 'ak-ajouter': page(236, 270, 208, 52),
  'ak-directe': page(238, 236), 'ak-boitier': page(238, 172), 'ak-valider': page(210, 306, 100, 52),
  ecouter: { type: 'toucher', de: [160, 288], zone: [118, 246, 84, 84], avant: { mus: 1 }, apres: { mus: 1, joue: 1 } },
};

/**
 * Étapes d'un parcours, étapes reprises d'un autre parcours comprises.
 * @param {Record<string, any[]>} table @param {string} cle
 * @returns {any[]}
 */
export function etapesGestes(table, cle) {
  /** @param {any} e @returns {any} */
  const lire = (e) => {
    if (!e.reprend) return e;
    const [p, g] = e.reprend.split('/'), base = (table[p] || []).find((/** @type {any} */ x) => (x.geste || x.reprend.split('/')[1]) === g);
    if (!base) throw new Error('étape à reprendre introuvable : ' + e.reprend);
    const { reprend, ...propre } = e;
    return { ...lire(base), ...propre };
  };
  return table[cle].map(lire);
}

/** Durée d'une démonstration, volontairement lente (ms). */
export const DUREE = 7600;
/** Appui à tenir pour réussir un appui long (ms). */
export const TENIR = 1500;

/** @param {number} x */
const borne = (x) => Math.max(0, Math.min(1, x));
/** @param {number} x */
const doux = (x) => (x < .5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2);
/** @param {number} t @param {number} a @param {number} b */
const entre = (t, a, b) => borne((t - a) / (b - a));

/**
 * La démonstration à l'instant t : où est le doigt, où en est le geste, où en est son résultat.
 * @param {Geste} g
 * @param {number} t millisecondes
 */
export function poseGeste(g, t) {
  const glisse = g.type === 'glisser', long = g.type === 'maintenir';
  // Le doigt arrive (500-1500), appuie (1700), agit et se relève pendant que le résultat s'affiche.
  const fin = glisse ? 3900 : long ? 4300 : 2500, vers = g.vers || g.de;
  const prog = glisse ? doux(entre(t, 2000, fin)) : long ? entre(t, 1900, fin) : entre(t, 1900, 2000);
  const arrive = doux(entre(t, 500, 1500)), part = doux(entre(t, fin + 150, fin + 700));
  return {
    prog, res: doux(entre(t, fin + (glisse ? 0 : 250), fin + 950)),
    doigt: {
      x: g.de[0] + (vers[0] - g.de[0]) * (glisse ? prog : 0) + 46 * (1 - arrive) + 30 * part,
      y: g.de[1] + (vers[1] - g.de[1]) * (glisse ? prog : 0) + 70 * (1 - arrive) + 50 * part,
      vu: Math.min(entre(t, 500, 900), 1 - part),
      appui: Math.min(entre(t, 1650, 1850), 1 - entre(t, fin, fin + 200)),
    },
  };
}

/**
 * Valeurs du dessin pour un geste en cours.
 * @param {Geste} g @param {number} prog @param {number} res
 * @returns {Record<string, number>}
 */
export function etatDessin(g, prog, res) {
  /** @type {Record<string, number>} */
  const e = {};
  for (const k of new Set([...Object.keys(g.avant), ...Object.keys(g.apres)])) {
    const a = g.avant[k] || 0, b = g.apres[k] || 0;
    e[k] = a + (b - a) * (k === g.suit ? prog : res);
  }
  return e;
}

/** Part du glissement faite par le vrai doigt, dans le sens demandé. @param {Geste} g @param {number} dx @param {number} dy */
export function avanceeGlisse(g, dx, dy) {
  const v = g.vers || g.de, vx = v[0] - g.de[0], vy = v[1] - g.de[1];
  return borne((dx * vx + dy * vy) / (vx * vx + vy * vy || 1));
}

/** @param {Geste} g @param {number} x @param {number} y */
export function dansCible(g, x, y) {
  const [zx, zy, l, h] = g.zone;
  return x >= zx && x <= zx + l && y >= zy && y <= zy + h;
}
