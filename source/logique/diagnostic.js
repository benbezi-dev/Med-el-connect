/**
 * @typedef {{type:string, title?:unknown, vue?:string, options?:unknown}} Ecran
 */

/**
 * Questions, réponses et conclusion d'un auto-diagnostic, relues dans le parcours.
 * @param {Record<string, Ecran>} ecrans
 * @param {string[]} pile écrans traversés, le dernier est l'écran affiché
 * @returns {string[]} vide hors d'une conclusion, ou du formulaire ouvert depuis elle
 */
export function resumeDiagnostic(ecrans, pile) {
  const fin = pile.length - (pile[pile.length - 1] === 'help' ? 2 : 1), bilan = ecrans[pile[fin]];
  if (!bilan || bilan.type !== 'bilan') return [];
  const lignes = [];
  for (let i = 0; i < fin; i++) {
    const n = ecrans[pile[i]];
    if (!n || n.type !== 'menu' || !Array.isArray(n.options) || typeof n.title !== 'string' || !n.vue) continue;
    const o = n.options.find((x) => x.to === pile[i + 1]);
    if (o) lignes.push('- ' + n.title + ' ' + o.title);
  }
  lignes.push('Conclusion : ' + bilan.title);
  return lignes;
}
