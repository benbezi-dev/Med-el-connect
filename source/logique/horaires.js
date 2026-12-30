/** « 13:30 » en minutes. @param {string} h */
const enMinutes = (h) => { const [a, b] = h.split(':').map(Number); return a * 60 + b; };
/** « 13:30 » en « 13 h 30 ». @param {string} h */
const enClair = (h) => { const [a, b] = h.split(':').map(Number); return a + ' h' + (b ? ' ' + String(b).padStart(2, '0') : ''); };

/**
 * Le standard est-il ouvert ? Horaires habituels, du lundi au vendredi, à l'heure
 * de Paris quel que soit le réglage du téléphone. Les jours fériés ne sont pas connus.
 * @param {string[][]} plages plages d'ouverture d'une journée, dans l'ordre
 * @param {Date} [date]
 * @returns {{ouvert:boolean, texte:string}}
 */
export function etatStandard(plages, date = new Date()) {
  /** @type {Record<string,string>} */
  const p = {};
  new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(date).forEach((x) => { p[x.type] = x.value; });
  const jour = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(p.weekday);
  const min = Number(p.hour) * 60 + Number(p.minute);
  if (jour < 5) {
    for (let i = 0; i < plages.length; i++) {
      const [de, a] = plages[i];
      if (min < enMinutes(de)) return { ouvert: false, texte: i ? 'En pause, reprise à ' + enClair(de) : 'Ouvre aujourd’hui à ' + enClair(de) };
      if (min < enMinutes(a)) return { ouvert: true, texte: 'Ouvert jusqu’à ' + enClair(a) };
    }
  }
  return { ouvert: false, texte: 'Fermé, réouverture ' + (jour === 4 || jour === 5 ? 'lundi' : 'demain') + ' à ' + enClair(plages[0][0]) };
}
