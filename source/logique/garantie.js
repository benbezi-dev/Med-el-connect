/**
 * Garantie au mois près : seuls le mois et l'année sont connus.
 * @param {string} debut date de pose ou d'achat, « AAAA-MM »
 * @param {number} ans durée de la garantie
 * @param {Date} [auj]
 * @returns {{etat:'sous'|'limite'|'finie', finAn:number, finMois:number, moisRestants:number}} « limite » : dernier mois
 */
export function etatGarantie(debut, ans, auj = new Date()) {
  const [y, m] = debut.split('-').map(Number);
  const fin = (y + ans) * 12 + (m - 1), ajd = auj.getFullYear() * 12 + auj.getMonth();
  return { etat: ajd < fin ? 'sous' : ajd === fin ? 'limite' : 'finie', finAn: y + ans, finMois: m, moisRestants: Math.max(0, fin - ajd) };
}
