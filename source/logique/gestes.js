/**
 * Un geste à montrer. Coordonnées dans la scène dessinée (320 × 360).
 * @typedef {{type:'glisser'|'maintenir'|'toucher', de:number[], vers?:number[], zone:number[],
 *   avant:Record<string,number>, apres:Record<string,number>, suit?:string}} Geste
 * de, vers : départ et arrivée du doigt. zone : x, y, largeur, hauteur à toucher.
 * avant, apres : état du dessin. suit : la valeur qui accompagne le doigt pendant le geste.
 */

const REG = { reg: 1 }, LISTE = { reg: 1, sw: 1, rech: 1, trouve: 1 };

/** @type {Record<string, Geste>} */
export const GESTES = {
  eteindre: { type: 'glisser', de: [160, 262], vers: [160, 300], zone: [105, 190, 110, 150], avant: { led: 1 }, apres: { couv: 1 }, suit: 'couv' },
  approcher: { type: 'glisser', de: [86, 250], vers: [122, 250], zone: [10, 40, 150, 310], avant: { couv: 1, loin: 1, tel: 1 }, apres: { couv: 1, tel: 1 }, suit: 'loin' },
  allumer: { type: 'glisser', de: [122, 300], vers: [122, 262], zone: [67, 200, 110, 160], avant: { couv: 1, tel: 1 }, apres: { tel: 1, led: 1 }, suit: 'couv' },
  balayer: { type: 'glisser', de: [160, 36], vers: [160, 240], zone: [40, 10, 240, 120], avant: {}, apres: { pan: 1 }, suit: 'pan' },
  maintenir: { type: 'maintenir', de: [160, 116], zone: [122, 80, 76, 96], avant: { pan: 1 }, apres: REG },
  activer: { type: 'toucher', de: [238, 126], zone: [56, 98, 208, 56], avant: REG, apres: { reg: 1, sw: 1 } },
  rechercher: { type: 'toucher', de: [160, 188], zone: [56, 160, 208, 56], avant: { reg: 1, sw: 1 }, apres: LISTE },
  choisir: { type: 'toucher', de: [150, 220], zone: [56, 192, 208, 56], avant: LISTE, apres: { ...LISTE, dial: 1 } },
  valider: { type: 'toucher', de: [216, 292], zone: [160, 266, 108, 52], avant: { ...LISTE, dial: 1 }, apres: { ...LISTE, ok: 1 } },
  ecouter: { type: 'toucher', de: [160, 288], zone: [118, 246, 84, 84], avant: { mus: 1 }, apres: { mus: 1, joue: 1 } },
};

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
