/** Version du format enregistré : à augmenter si sa forme change. */
const FORMAT = 1;
/** Au-delà, on ne propose plus de reprendre. */
const JOURS = 30;
/** Accueil, processeur, type d'aide : trop tôt pour qu'il y ait quelque chose à reprendre. */
const ECRANS_MIN = 4;

/**
 * Ce qui est gardé sur le téléphone. Jamais le formulaire : ni nom, ni mail,
 * ni téléphone, ni description.
 * @typedef {{format:number, date:number, accueil:boolean, stack:string[], stepIndex:number, platform:string,
 *   profil:string|null, appareil:string|null, nombre:number, progress:Record<string,unknown>, quiz:Record<string,unknown>,
 *   oreilles:string[]}} Progression
 */

/**
 * @param {any} etat état du composant
 * @param {number} [date]
 * @returns {Progression|null} rien à garder si le parcours vient de commencer
 */
export function photographier(etat, date = Date.now()) {
  if (!Array.isArray(etat.stack) || etat.stack.length < ECRANS_MIN) return null;
  return { format: FORMAT, date, accueil: false, stack: etat.stack, stepIndex: etat.stepIndex, platform: etat.platform,
    profil: etat.profil, appareil: etat.appareil, nombre: etat.nombre === 2 ? 2 : 1, progress: etat.progress, quiz: etat.quiz,
    oreilles: (etat.contact && etat.contact.oreilles) || [] };
}

/**
 * Relit un enregistrement et l'écarte s'il est abîmé, trop vieux, ou s'il mène à
 * un écran ou un processeur qui n'existe plus dans cette version de l'application.
 * @param {string|null} texte
 * @param {Record<string, unknown>} ecrans
 * @param {Record<string, unknown>} appareils
 * @param {number} [date]
 * @returns {Progression|null}
 */
export function relire(texte, ecrans, appareils, date = Date.now()) {
  if (!texte) return null;
  let p;
  try { p = JSON.parse(texte); } catch (_) { return null; }
  /** @param {unknown} x */
  const objet = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
  /** @param {Record<string, unknown>} table @param {unknown} cle */
  const connu = (table, cle) => typeof cle === 'string' && Object.prototype.hasOwnProperty.call(table, cle);
  if (!objet(p) || p.format !== FORMAT || typeof p.date !== 'number') return null;
  if (date - p.date > JOURS * 864e5 || p.date - date > 864e5) return null;
  if (!Array.isArray(p.stack) || p.stack.length < ECRANS_MIN || p.stack.length > 200 || p.stack[0] !== 'home') return null;
  if (!p.stack.every((/** @type {unknown} */ k) => connu(ecrans, k)) || !connu(appareils, p.appareil)) return null;
  if (!Number.isInteger(p.stepIndex) || p.stepIndex < 0 || !objet(p.progress) || !objet(p.quiz)) return null;
  return { ...p, accueil: p.accueil === true, nombre: p.nombre === 2 ? 2 : 1, platform: p.platform === 'Apple' ? 'Apple' : 'Android', profil: p.profil === 'pro' ? 'pro' : 'patient',
    oreilles: Array.isArray(p.oreilles) ? p.oreilles.filter((/** @type {unknown} */ o) => o === 'g' || o === 'd') : [] };
}
