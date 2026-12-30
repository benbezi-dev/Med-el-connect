  // ---------- AudioLink XT, station d'accueil et télévision ----------
  // Dessin maison. Centré sur 0 : x -50 à 50, y -100 à 100. Voyant d'état en haut à droite,
  // symboles de connexion gauche et droite sur la touche principale.
  dessinAudioLinkXT(){
    const arcs=(s)=>'<path d="M'+(14*s)+'-74q'+(7*s)+' 8 0 16M'+(21*s)+'-79q'+(11*s)+' 13 0 26" fill="none" stroke-width="3.500" stroke-linecap="round"/>';
    const touche=(d)=>'<path d="'+d+'" fill="#2B2628"/>';
    return '<rect x="-50" y="-100" width="100" height="200" rx="24" fill="#fff" stroke="#A79FA1" stroke-width="2.500"/>'
      +'<circle cx="34" cy="-92" r="2.600" fill="#A79FA1"/><circle data-g="etatXt" cx="34" cy="-92" r="4.500" fill="#1E9E5A"/>'
      +touche('M-28-86H28Q40-86 40-74V-54Q40-44 28-43Q0-40-28-43Q-40-44-40-54V-74Q-40-86-28-86Z')
      +'<g stroke="#8C8386"><circle cy="-66" r="3.500" fill="#8C8386" stroke="none"/>'+arcs(-1)+arcs(1)+'</g><g data-g="symG" stroke="#5AA2FF">'+arcs(-1)+'</g><g data-g="symD" stroke="#5AA2FF">'+arcs(1)+'</g>'
      +touche('M-32-36Q-14-33-6-33Q-3-33-3-28V-4Q-3 0-8 0Q-24 1-32 5Q-40 7-40-2V-28Q-40-37-32-36Z')+touche('M32-36Q14-33 6-33Q3-33 3-28V-4Q3 0 8 0Q24 1 32 5Q40 7 40-2V-28Q40-37 32-36Z')
      // Télécoil : une oreille et un T. Micro.
      +'<path data-g="toucheTele" opacity="0" d="M-32-36Q-14-33-6-33Q-3-33-3-28V-4Q-3 0-8 0Q-24 1-32 5Q-40 7-40-2V-28Q-40-37-32-36Z" fill="#1F6FE0"/><path d="M-28-13Q-32-27-22-28Q-14-28-15-20Q-19-16-19-12Q-21-7-25-9M-13-12H-7M-10-12V-6" fill="none" stroke="#fff" stroke-width="2.300" stroke-linecap="round"/>'
      +'<path data-g="toucheMicro" opacity="0" d="M32-36Q14-33 6-33Q3-33 3-28V-4Q3 0 8 0Q24 1 32 5Q40 7 40-2V-28Q40-37 32-36Z" fill="#1F6FE0"/><rect x="17" y="-29" width="8" height="14" rx="4" fill="#fff"/><path d="M13-19q0 9 8 9t8-9M21-10v4" fill="none" stroke="#fff" stroke-width="2.300" stroke-linecap="round"/>'
      +touche('M-32 14Q0 7 32 14Q40 16 40 24V34Q40 42 30 43H-30Q-40 42-40 34V24Q-40 16-32 14Z')+'<path d="M-30 29H-20M20 29H30M25 24V34M-9 33H9V25Z" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/>'
      // Le nom sur l'appareil, pour ne pas le confondre avec l'AudioLink classique.
      +'<text y="67" font-size="13" font-weight="700" text-anchor="middle" fill="#5A5356">AudioLink</text><text y="88" font-size="21" font-weight="800" text-anchor="middle" fill="#1A1718">XT</text>';
  }
  // Station d'accueil, centrée sur 0 : le socle dépasse devant l'AudioLink XT posé dedans.
  stationXT(partie){ return partie==='fond'?'<path d="M-54-26L-42-40H54L44-26Z" fill="#D8D1D2" stroke="#A79FA1" stroke-width="2.500" stroke-linejoin="round"/><path d="M-34-30L-30-36H40L36-30Z" fill="#4A4346"/>'
    :'<path d="M44-26L54-40V30L44 44Z" fill="#D8D1D2" stroke="#A79FA1" stroke-width="2.500" stroke-linejoin="round"/><rect x="-54" y="-26" width="98" height="70" rx="6" fill="#fff" stroke="#A79FA1" stroke-width="2.500"/>'; }

  // Aide auditive de l'autre côté : contour simple, sans imiter une marque. Centrée sur 0 : x -56 à 33, y -58 à 52.
  dessinAide(){
    return '<path d="M4-46C-20-64-48-52-48-18V16" fill="none" stroke="#6B6467" stroke-width="7" stroke-linecap="round"/><path d="M4-46C-20-64-48-52-48-18V16" fill="none" stroke="#E9E2DF" stroke-width="3.500" stroke-linecap="round"/>'
      +'<path d="M-56 24Q-56 14-48 14T-40 24Q-40 36-48 36T-56 24Z" fill="#6B6467"/><path d="M-2-48C18-58 34-42 32-18C31 8 24 34 12 46C4 54-10 50-10 38C-10 20-4 6-6-14C-8-30-14-42-2-48Z" fill="#8FA0AE" stroke="#4F5D69" stroke-width="2.500" stroke-linejoin="round"/>'
      +'<path d="M6-36Q18-40 21-26" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/><rect x="10" y="-14" width="9" height="22" rx="4.500" fill="#4F5D69" transform="rotate(6 14 -3)"/>';
  }
  // Chargeur centré sur 0, l'aide auditive descend entre le fond et la face.
  chargeur(partie){ return partie==='fond'?'<path d="M-66-22L-54-38H54L66-22Z" fill="#4A4346" stroke="#2B2628" stroke-width="2" stroke-linejoin="round"/>'
    :'<rect x="-66" y="-22" width="132" height="62" rx="12" fill="#2B2628"/><text y="16" font-size="15" text-anchor="middle" font-weight="800" fill="#fff">Chargeur</text>'; }

  // Adaptateur FM (prise USB en haut) et récepteur FM (fiches en haut), centrés sur 0. Formes simplifiées.
  adaptateurFM(){ return '<rect x="-9" y="-42" width="18" height="18" rx="2" fill="#CFC8C9" stroke="#6B6467" stroke-width="2"/><rect x="-40" y="-28" width="80" height="56" rx="12" fill="#fff" stroke="#A79FA1" stroke-width="2.500"/><path d="M-14 28h28" stroke="#2B2628" stroke-width="5"/><text y="6" font-size="15" text-anchor="middle" font-weight="800" fill="#1A1718">FM</text>'; }
  recepteurFM(){ return '<path d="M-9-20v-9M0-20v-9M9-20v-9" stroke="#8C8386" stroke-width="4" stroke-linecap="round"/><rect x="-22" y="-20" width="44" height="40" rx="9" fill="#4F5D69" stroke="#2B2628" stroke-width="2"/><path d="M-9 4q9-12 18 0M-4 9q4-5 8 0" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>'; }
  // Symbole de la boucle magnétique : une oreille et un T.
  panneauBoucle(){ return '<rect x="-34" y="-34" width="68" height="68" rx="12" fill="#1F5FC4" stroke="#fff" stroke-width="3"/><path d="M-19 2Q-26-24-6-25Q10-24 7-9Q-1-2-1 6Q-5 17-13 12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M8 10H26M17 10V26" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'; }

  dessinXT(geste){
    const T=(x,y,t,s,p)=>'<text x="'+x+'" y="'+y+'" font-size="'+s+'" text-anchor="middle" font-weight="800" '+(p||'fill="#1A1718"')+'>'+t+'</text>';
    const xt=(x,y,k)=>'<g data-g="xt" data-x="'+x+'" data-y="'+y+'"><g transform="scale('+k+')">'+this.dessinAudioLinkXT()+'</g></g>';
    const aide=(x,y,k)=>'<g data-g="aide" data-x="'+x+'" data-y="'+y+'"><g transform="scale('+k+')">'+this.dessinAide()+'</g></g>';
    const poste=(x,y)=>'<g transform="translate('+x+' '+y+')">'+this.chargeur('fond')+'</g>'+aide(x,y-(geste==='aide-eteindre'?172:156),1)+'<g transform="translate('+x+' '+y+')">'+this.chargeur('face')+'</g>';
    const ecoute=(x,y)=>'<g data-g="son"><circle data-g="onde0" cx="'+x+'" cy="'+y+'" fill="none" stroke="#E2001A" stroke-width="4"/><circle data-g="onde1" cx="'+x+'" cy="'+y+'" fill="none" stroke="#E2001A" stroke-width="4"/></g><circle cx="'+x+'" cy="'+y+'" r="40" fill="#D8CBC6" stroke="#A79FA1" stroke-width="3"/><g transform="translate('+(x+14)+' '+(y-71)+') scale(.34)">'+this.dessinSonnet3().replace(/ data-g="\w+"/g,'')+'</g>';
    const cacheOuvert='<path d="M-30 96q-14 4-14 18" fill="none" stroke="#A79FA1" stroke-width="7" stroke-linecap="round"/>';
    // RONDO 3 avec son adaptateur AudioStream, centré sur le processeur : y -72 à 150.
    const rondoAS='<rect x="-8" y="60" width="16" height="20" rx="3" fill="#CFC8C9"/><rect x="-29" y="74" width="58" height="76" rx="19" fill="#fff" stroke="#A79FA1" stroke-width="2.500"/><path transform="translate(0 112) scale(1.500)" d="'+this.BT+'" fill="none" stroke="#1F5FC4" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>'+this.dessinRondo3();
    if(/^mixte-(poser|allumer)-s/.test(geste)) return xt(72,170,1.15)+'<path data-g="filM" fill="none" stroke="#A79FA1" stroke-width="6" stroke-linecap="round"/><path data-g="filM2" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><g transform="translate(285 40) scale(.75)">'+(/s3$/.test(geste)?this.dessinSonnet3():this.dessinSonnet2({manchon:'audiostream'}))+'</g>'
      +'<g data-g="monte" data-x="160" data-y="308" data-dx="-88" data-dy="-113"><circle r="36" fill="#fff" stroke="#A79FA1" stroke-width="2.500"/><path d="M-13-33V3A13 13 0 0 0 13 3V-33" fill="#F4F0EE" stroke="#D3CCCD" stroke-width="2"/></g>';
    if(geste==='mixte-rondo-off') return '<g transform="translate(160 140) scale(1.150)">'+rondoAS+'</g><g data-g="eteint"><rect x="222" y="122" width="82" height="36" rx="18" fill="#1A1718"/>'+T(263,146,'Éteint',16,'fill="#fff"')+'</g>';
    if(/^mixte-(poser|allumer)-r3/.test(geste)) return xt(110,164,1.35)+'<g data-g="monte" data-x="256" data-y="190" data-dx="-146" data-dy="0"><g transform="scale(.56)">'+rondoAS+'</g></g>';
    if(/^mixte-micro/.test(geste)) return this.dessinXT('xt-micro').replace('<g transform="translate(236 295) scale(.56)">'+this.dessinAide()+'</g>',/r3$/.test(geste)?'<g transform="translate(230 282) scale(.32)">'+rondoAS+'</g>':'<g transform="translate(243 226) scale(.31)">'+this.dessinSonnet2({manchon:'audiostream'}).replace(/ data-g="\w+"/g,'')+'</g>');
    if(geste==='fm-recepteur') return '<g transform="translate(160 120) scale(1.400)">'+this.adaptateurFM()+'</g><g data-g="monte" data-x="160" data-y="290" data-dy="-103"><g transform="scale(1.400)">'+this.recepteurFM()+'</g></g>'+T(160,42,'Adaptateur FM',16);
    if(geste==='fm-brancher') return '<g data-g="monte" data-x="160" data-y="306" data-dy="-61">'+this.adaptateurFM()+'<g transform="translate(0 48)">'+this.recepteurFM()+'</g></g><g transform="translate(160 117)">'+cacheOuvert+'</g>'+xt(160,117,1);
    if(geste==='fm-ecouter') return '<circle cx="72" cy="62" r="30" fill="#8C6A56"/><path d="M28 150Q28 100 72 100T116 150Z" fill="#6B6467"/><rect x="156" y="66" width="44" height="80" rx="12" fill="#2B2628"/><path d="M168 80h20M168 87h20" stroke="#8C8386" stroke-width="3" stroke-linecap="round"/><circle cx="178" cy="122" r="13" fill="#E2001A"/><path d="M174 117a7 7 0 1 0 8 0M178 114v7" fill="none" stroke="#fff" stroke-width="2.300" stroke-linecap="round"/>'+T(178,56,'Micro FM',14)
      +'<g data-g="voix" fill="none" stroke="#E2001A" stroke-width="5" stroke-linecap="round"><path d="M112 58q7 10 0 20M124 50q12 18 0 36"/><path d="M212 92q7 10 0 20M224 84q12 18 0 36"/></g>'
      +'<g transform="translate(84 236) scale(.62)">'+'<g transform="translate(0 128)">'+this.adaptateurFM()+'<g transform="translate(0 48)">'+this.recepteurFM()+'</g></g></g>'+xt(84,236,.62)+ecoute(236,262);
    if(geste==='boucle-placer') return '<rect x="30" y="22" width="260" height="214" rx="26" fill="#DCE7F8" stroke="#1F5FC4" stroke-width="5" stroke-dasharray="14 9"/><g transform="translate(78 72) scale(.9)">'+this.panneauBoucle()+'</g>'+T(205,80,'Zone équipée',17,'fill="#1F5FC4"')
      +'<g data-g="monte" data-x="160" data-y="312" data-dy="-146"><circle cx="-26" cy="-16" r="17" fill="#8C6A56"/><path d="M-54 38Q-54 6-26 6T2 38Z" fill="#6B6467"/><g transform="translate(28 6) scale(.36)">'+this.dessinAudioLinkXT()+'</g></g>';
    if(geste==='boucle-toucher') return xt(125,160,1.25)+'<g transform="translate(256 84)">'+this.panneauBoucle()+'</g>'+ecoute(256,268);
    if(geste==='aide-eteindre') return poste(160,290).replace('scale(1)','scale(1.150)');
    if(geste==='aide-allumer') return poste(88,300)+xt(240,170,1.15);
    if(geste==='aide-tel') return '<rect x="188" y="30" width="180" height="300" rx="30" fill="#1A1718"/><rect x="197" y="39" width="162" height="282" rx="22" fill="url(#gtFond)"/>'+T(262,104,'10:52',34,'fill="#fff"')+poste(88,300);
    if(geste==='aide-sonnet') return this.dessinXT('xt-sonnet')+'<g transform="translate(254 326) scale(.46)">'+this.dessinAide()+'</g>';
    if(geste==='xt-micro'){ const rond=(x,d)=>'<g data-g="son'+x+'">'+[0,1].map(i=>'<circle data-g="rond'+i+x+'" cx="'+x+'" cy="294" fill="none" stroke="#E2001A" stroke-width="4"/>').join('')+'</g><circle cx="'+x+'" cy="294" r="40" fill="#D8CBC6" stroke="#A79FA1" stroke-width="3"/>'+d;
      return xt(170,118,1.1)+'<circle cx="46" cy="92" r="24" fill="#8C6A56"/><path d="M12 160Q12 122 46 122T80 160Z" fill="#6B6467"/><g data-g="voix" fill="none" stroke="#E2001A" stroke-width="5" stroke-linecap="round"><path d="M80 82q7 10 0 20M92 74q12 18 0 36"/></g>'
        +rond(90,'<g transform="translate(104 223) scale(.34)">'+this.dessinSonnet3().replace(/ data-g="\w+"/g,'')+'</g>')+rond(230,'<g transform="translate(236 295) scale(.56)">'+this.dessinAide()+'</g>'); }
    if(geste==='xt-allumer'||geste==='xt-appairer') return xt(160,170,1.45);
    if(geste==='xt-sonnet') return this.dessinProcesseur(false,false).replace(/<g data-g="tel">[\s\S]*?<g data-g="mesure">[\s\S]*?<\/g><\/g>/,'<rect x="186" y="30" width="134" height="330" fill="#E9DFDB"/>')+xt(252,180,1.08);
    if(geste==='xt-station') return '<g transform="translate(160 280) scale(1.250)">'+this.stationXT('fond')+'</g>'+xt(160,118,1).replace('<g transform="scale(1)">','<g transform="scale(1)"><path data-g="cacheXt" d="M-30 96q-14 4-14 18" fill="none" stroke="#A79FA1" stroke-width="7" stroke-linecap="round"/>')+'<g transform="translate(160 280) scale(1.250)">'+this.stationXT('face')+'</g>';
    const fiche=(x,c)=>'<g transform="translate('+x+' 0)"><rect x="-4" y="-22" width="8" height="14" rx="2" fill="#B9B2B4" stroke="#6B6467" stroke-width="1.500"/><rect x="-10" y="-10" width="20" height="34" rx="6" fill="'+c+'" stroke="#6B6467" stroke-width="2"/></g>';
    const prise=(x,c)=>'<circle cx="'+x+'" cy="112" r="13" fill="'+c+'" stroke="#fff" stroke-width="2.500"/><circle cx="'+x+'" cy="112" r="5" fill="#1A1718"/>';
    if(geste==='tv-cable') return '<rect x="24" y="22" width="272" height="132" rx="12" fill="#2B2628"/><path d="M44 44H150M44 56H150M44 68H150" stroke="#4A4346" stroke-width="5" stroke-linecap="round"/><rect x="172" y="58" width="104" height="80" rx="9" fill="#4A4346"/>'+T(224,80,'SORTIE AUDIO',11.5,'fill="#fff"')+T(224,92,'AUDIO OUT',9,'fill="#D3CCCD"')+prise(204,'#F7F4F2')+prise(244,'#F7F4F2')
      +T(94,112,'Arrière de la TV',14,'fill="#D3CCCD"')
      +'<path data-g="filTv" fill="none" stroke="#A79FA1" stroke-width="5" stroke-linecap="round"/>'
      +'<g transform="translate(82 300) scale(.95)">'+this.stationXT('fond')+this.stationXT('face')+'</g>'+T(78,316,'Station',14)
      +'<g data-g="fiches">'+fiche(-20,'#F7F4F2')+fiche(20,'#F7F4F2')+'</g>';
    if(geste==='tv-allumer') return '<path d="M120 178L104 204H216L200 178Z" fill="#4A4346"/><rect x="28" y="20" width="264" height="162" rx="12" fill="#1A1718"/><rect x="38" y="30" width="244" height="142" rx="5" fill="#3A3335"/>'
      +'<g data-g="image"><rect x="38" y="30" width="244" height="142" rx="5" fill="#8EC5F0"/><circle cx="238" cy="62" r="15" fill="#FFD84A"/><path d="M38 150Q90 92 142 138T282 122V167Q282 172 277 172H43Q38 172 38 167Z" fill="#3E9B62"/><path d="M118 172Q150 128 214 128" fill="none" stroke="#F4E7C8" stroke-width="9"/></g>'
      +'<g transform="translate(66 306) scale(.62)">'+this.stationXT('fond')+'<g transform="translate(0 -62)">'+this.dessinAudioLinkXT().replace(/ data-g="etatXt"/,'')+'</g>'+this.stationXT('face')+'</g>'
      +'<rect x="140" y="222" width="54" height="130" rx="16" fill="#2B2628"/><circle cx="167" cy="248" r="13" fill="#E2001A"/><path d="M163 243a7 7 0 1 0 8 0M167 240v7" fill="none" stroke="#fff" stroke-width="2.300" stroke-linecap="round"/>'+[0,1,2].map(l=>[152,167,182].map(x=>'<circle cx="'+x+'" cy="'+(278+l*18)+'" r="5" fill="#6B6467"/>').join('')).join('')
      +'<g data-g="son"><circle data-g="onde0" cx="262" cy="290" fill="none" stroke="#E2001A" stroke-width="4"/><circle data-g="onde1" cx="262" cy="290" fill="none" stroke="#E2001A" stroke-width="4"/><circle cx="262" cy="290" r="40" fill="#E9DFDB" stroke="#E2001A" stroke-width="3"/><g transform="translate(276 219) scale(.34)">'+this.dessinSonnet3().replace(/ data-g="\w+"/g,'')+'</g></g>';
    return '';
  }

  poserXT(R,nom,v,op,tr,t){
    // Les deux symboles clignotent pendant l'appairage ; celui du côté trouvé reste allumé.
    const clin=v('cligne')*(t%520<300?1:0);
    op('etatXt',v('etat')); const lent=v('ecoute')*(.5+.5*Math.sin(t/420)); op('symG',Math.max(clin,lent,v('trouve'))); op('symD',Math.max(clin,lent,v('aide'))); op('toucheTele',v('tele'));
    if(R.monte){ const m=R.monte.dataset; tr('monte','translate('+(+m.x+(m.dx||0)*v('monte')).toFixed(1)+' '+(+m.y+m.dy*v('monte')).toFixed(1)+')'); } op('toucheMicro',v('micro')); op('voix',Math.max(v('micro'),v('ecoute')));
    if(R.aide) tr('aide','translate('+R.aide.dataset.x+' '+(+R.aide.dataset.y+(nom==='aide-eteindre'?100:110)*v('range'))+')');
    [90,230].forEach(x=>{ if(!R['son'+x]) return; op('son'+x,v('micro')); [0,1].forEach(i=>{ const u=(t/1500+i/2)%1; R['rond'+i+x].setAttribute('r',(40+20*u).toFixed(1)); op('rond'+i+x,1-u); }); });
    if(R.xt) tr('xt','translate('+R.xt.dataset.x+' '+(+R.xt.dataset.y+104*v('pose'))+')');
    if(nom==='xt-sonnet'||nom==='aide-sonnet'){ ['fil','proc'].forEach(k=>tr(k,'translate(122 -22)')); tr('couv','translate(0 '+(38*v('couv')).toFixed(1)+')'); op('led',v('led')); op('attente',0); }
    if(R.fiches){ const y=232-82*v('branche'); tr('fiches','translate(224 '+y+')'); R.filTv.setAttribute('d','M136 310C190 318 188 '+(y+66)+' 204 '+(y+24)+'M136 316C214 330 236 '+(y+76)+' 244 '+(y+24)); }
    op('eteint',v('eteint'));
    if(R.filM){ // Le câble souple va du processeur à l'antenne.
      tr('couv','translate(0 '+(38*v('couv')).toFixed(1)+')'); op('led',v('led'));
      const x=160-88*v('monte'), y=308-113*v('monte'), d='M307 150C345 210 330 '+(338+8*v('monte')).toFixed(1)+' 250 345S'+(x+52).toFixed(1)+' '+(y+44).toFixed(1)+' '+(x+30).toFixed(1)+' '+(y+20).toFixed(1); R.filM.setAttribute('d',d); R.filM2.setAttribute('d',d); }
    op('cacheXt',1-v('pose')); op('image',v('tv'));
    if(R.onde0){ op('son',Math.max(v('tv'),v('ecoute'))); [0,1].forEach(i=>{ const u=(t/1500+i/2)%1; R['onde'+i].setAttribute('r',(40+20*u).toFixed(1)); op('onde'+i,1-u); }); }
  }
