  // ---------- gestes animés sur le téléphone ----------
  // Dessins maison, sans image MED-EL ni copie d'un Android précis. La scène est dessinée
  // une fois, puis poserScene() déplace ses calques selon source/logique/gestes.js.
  // Deux usages : regarder la démonstration, ou faire le geste soi-même sur le dessin.
  BT_LIGNE='<path d="M-6-6 6 6 0 12V-12L6-6-6 6"/>';
  BT='M-7-7 7 7 0 14V-14L7-7-7 7';

  dessinTelephone(nom,rondo,connu){
    const T=(x,y,t,s,p)=>'<text x="'+x+'" y="'+y+'" font-size="'+(s||14)+'" '+(p||'')+'>'+t+'</text>';
    const m='text-anchor="middle"', gras='font-weight="700"', doux='fill="#5A5356"';
    const tuile=(x,y,nom,ic,id)=>'<g transform="translate('+x+' '+y+')"><circle r="26" fill="#4A4346" '+(id||'')+'/><g fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">'+ic+'</g>'+T(0,45,nom,13,m+' fill="#fff" font-weight="600"')+'</g>';
    const app=(x,c,ic)=>'<g transform="translate('+x+' 330)"><rect x="-21" y="-21" width="42" height="42" rx="13" fill="'+c+'"/><g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+ic+'</g></g>';
    const accueil='<rect x="48" y="22" width="224" height="380" fill="url(#gtFond)"/><circle cx="240" cy="230" r="95" fill="#fff" opacity=".18"/><circle cx="70" cy="330" r="120" fill="#fff" opacity=".14"/>'
      +T(160,132,'10:52',54,m+' fill="#fff" font-weight="600" letter-spacing="-1"')
      +app(86,'#1E9E5A','<path d="M-8-7q-1 9 7 15q6 4 9-1l-5-4-3 2q-3-2-4-6l2-3-3-5z"/>')+app(135,'#2D7FF9','<path d="M-9-6H9V7H-9zM-9-5 0 2 9-5"/>')+app(185,'#C77800','<circle r="8"/><path d="M0-4V0L4 3"/>')+app(234,'#5A5356','<path d="M-9-5H9M-9 5H9"/><circle cx="-3" cy="-5" r="2.500" fill="#fff"/><circle cx="4" cy="5" r="2.500" fill="#fff"/>');
    const panneau='<g data-g="pan"><rect x="48" y="-20" width="224" height="306" rx="26" fill="#231D1F"/>'
      +tuile(92,116,'Wi-Fi','<path d="M-11-3a16 16 0 0 1 22 0M-6 3a9 9 0 0 1 12 0"/><circle cy="9" r="1.500" fill="#fff"/>')
      +tuile(160,116,'Bluetooth','<path transform="scale(.9)" d="'+this.BT+'"/>','data-g="tuileBt"')
      +tuile(228,116,'Son','<path d="M-10-4h5l6-6V10L-5 4h-5zM6-5q5 5 0 10"/>')
      +tuile(92,210,'Lampe','<path d="M-6-11H6v5L3-2V11H-3V-2L-6-6z"/>')+tuile(160,210,'Avion','<path d="M0-11V11M-11 3 0-4 11 3M-4 11H4"/>')+tuile(228,210,'Rotation','<path d="M-9 2a9 9 0 1 1 3 6M-9 10V3h6"/>')
      +'<rect x="140" y="272" width="40" height="4" rx="2" fill="#fff" opacity=".5"/></g>';
    const ligne=(y,g,nom,ic)=>'<g data-g="'+g+'"><rect data-g="'+g+'Fond" x="56" y="'+y+'" width="208" height="52" rx="16" fill="#fff"/><g transform="translate(82 '+(y+26)+')" fill="none" stroke="#5A5356" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round">'+ic+'</g>'+T(104,y+31,nom,15,gras+' fill="#1A1718"')+'</g>';
    const reglages='<g data-g="reg"><rect x="48" y="22" width="224" height="380" fill="#F1ECEA"/>'
      +'<path d="m70 66-7 7 7 7" fill="none" stroke="#1A1718" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>'+T(80,80,'Bluetooth',20,gras+' fill="#1A1718"')
      +'<g data-g="analyser"><rect x="190" y="58" width="76" height="32" rx="16" fill="#fff"/>'+T(228,79,'Analyser',14,m+' '+gras+' fill="#1F5FC4"')+'</g>'
      +'<rect x="56" y="100" width="208" height="52" rx="16" fill="#fff"/><g data-g="swOff">'+T(70,131,'Désactivé',15,gras+' fill="#1A1718"')+'</g><g data-g="swOn">'+T(70,131,'Activé',15,gras+' fill="#1A1718"')+'</g>'
      +'<rect x="214" y="113" width="46" height="26" rx="13" fill="#A79FA1"/><rect data-g="swOn2" x="214" y="113" width="46" height="26" rx="13" fill="#2D7FF9"/><circle data-g="bouton" cx="227" cy="126" r="10" fill="#fff"/>'
      +'<g data-g="associer"><rect x="56" y="162" width="208" height="52" rx="16" fill="#fff"/><path d="M76 188h14M83 181v14" stroke="#1F5FC4" stroke-width="2.600" stroke-linecap="round"/>'+T(100,184,'Associer un',14,gras+' fill="#1F5FC4"')+T(100,201,'nouvel appareil',14,gras+' fill="#1F5FC4"')+'</g>'
      +'<g data-g="liste">'+T(60,182,connu?'Vos appareils':'Appareils disponibles',14,gras+' '+doux)+'<g data-g="roue" transform="translate(252 177)"><g data-g="tourne"><path d="M0-8a8 8 0 0 1 8 8" fill="none" stroke="#2D7FF9" stroke-width="3" stroke-linecap="round"/></g></g></g>'
      +ligne(194,'trouve',nom,this.BT_LIGNE)+'<g data-g="ok">'+'<rect x="56" y="194" width="208" height="52" rx="16" fill="#E6F5ED" stroke="#1E9E5A" stroke-width="2"/><circle cx="82" cy="220" r="13" fill="#1E9E5A"/><path d="m76 220 4 5 8-9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'+T(104,217,nom,15,gras+' fill="#1A1718"')+T(104,235,'Connecté',14,gras+' fill="#0B6135"')+'</g>'
      +ligne(254,'autre','Téléviseur','<rect x="-11" y="-9" width="22" height="15" rx="2"/><path d="M-5 10H5"/>')
      +'<g data-g="dial"><rect x="48" y="22" width="224" height="380" fill="#1A1718" opacity=".5"/><g data-g="boite"><rect x="58" y="188" width="204" height="138" rx="24" fill="#fff"/>'+T(160,222,'Associer avec',15,m+' '+doux)+T(160,246,nom+' ?',19,m+' '+gras+' fill="#1A1718"')+T(108,297,'Annuler',15,m+' '+gras+' '+doux)+'<rect x="164" y="270" width="88" height="44" rx="22" fill="#1F5FC4"/>'+T(208,297,'Associer',15,m+' '+gras+' fill="#fff"')+'</g></g></g>';
    const musique='<g data-g="mus"><rect x="48" y="22" width="224" height="380" fill="#2B2224"/><rect x="100" y="66" width="120" height="120" rx="22" fill="#E2001A"/><path d="M148 146V100l28-7v44" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="140" cy="147" r="9" fill="#fff"/><circle cx="168" cy="138" r="9" fill="#fff"/>'
      +T(160,214,'Votre musique',16,m+' '+gras+' fill="#fff"')+'<rect x="80" y="232" width="160" height="5" rx="2.500" fill="#fff" opacity=".28"/><rect data-g="temps" x="80" y="232" width="160" height="5" rx="2.500" fill="#fff"/><circle cx="160" cy="288" r="32" fill="#fff"/><path data-g="lire" d="M151 273v30l25-15z" fill="#1A1718"/><path data-g="pause" d="M152 275v26M168 275v26" stroke="#1A1718" stroke-width="7" stroke-linecap="round"/>'+'</g>';
    return '<rect x="38" y="12" width="244" height="420" rx="40" fill="#1A1718"/><g clip-path="url(#gtEcran)">'+accueil+reglages+panneau+musique
      +'<g data-g="barre">'+T(66,42,'10:52',13,gras+' data-g="heure" fill="#fff"')+'</g></g><circle cx="160" cy="36" r="5" fill="#1A1718"/>'
      // Le processeur, qui reçoit le son.
      +'<g data-g="son"><circle data-g="onde0" cx="270" cy="306" fill="none" stroke="#E2001A" stroke-width="4"/><circle data-g="onde1" cx="270" cy="306" fill="none" stroke="#E2001A" stroke-width="4"/><circle cx="270" cy="306" r="33" fill="#fff" stroke="#E2001A" stroke-width="3"/>'
      +(rondo?'<circle cx="270" cy="306" r="20" fill="#3A3335"/><circle cx="270" cy="306" r="12" fill="none" stroke="#8C8386" stroke-width="2"/>'
        :'<g transform="translate(274 271) scale(.225)"><path d="M-14 128C-50 118-62 90-60 62" fill="none" stroke="#8C8386" stroke-width="8" stroke-linecap="round"/><circle cx="-60" cy="50" r="28" fill="#3A3335"/><path d="M-8 98C-14 58 34 44 46 84" fill="none" stroke="#A79FA1" stroke-width="14" stroke-linecap="round"/><path d="M-30 128q0-36 30-36t30 36v60h-60z" fill="#3A3335"/><rect x="-33" y="174" width="66" height="112" rx="19" fill="#E2001A"/></g>')+'</g>';
  }

  dessinProcesseur(audiostream){
    const T=(x,y,t,s,p)=>'<text x="'+x+'" y="'+y+'" font-size="'+s+'" text-anchor="middle" '+(p||'')+'>'+t+'</text>';
    return '<g data-g="tel"><rect x="188" y="30" width="180" height="300" rx="30" fill="#1A1718"/><rect x="197" y="39" width="162" height="282" rx="22" fill="url(#gtFond)"/>'+T(262,104,'10:52',34,'fill="#fff" font-weight="600"')
      +'<g data-g="mesure"><path d="M156 346H187M156 339v14M187 339v14" stroke="#E2001A" stroke-width="3" stroke-linecap="round"/>'+T(112,351,'3 cm max',16,'fill="#B00015" font-weight="800"')+'</g></g>'
      +'<g data-g="proc"><path d="M-14 128C-50 118-62 90-60 62" fill="none" stroke="#8C8386" stroke-width="5" stroke-linecap="round" data-g="cable"/><g data-g="antenne"><circle cx="-60" cy="50" r="25" fill="#3A3335"/><circle cx="-60" cy="50" r="10" fill="#5A5356"/></g>'
      +'<path d="M-8 98C-14 58 34 44 46 84" fill="none" stroke="#CFC8C9" stroke-width="13" stroke-linecap="round"/>'
      +'<path d="M-30 128q0-36 30-36t30 36v78h-60z" fill="#3A3335"/><path d="M-20 124q2-22 18-23" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".25"/>'
      +'<circle cx="0" cy="124" r="6.500" fill="#5A5356"/><g data-g="led"><circle cx="0" cy="124" r="14" fill="#fff" opacity=".4"/><circle cx="0" cy="124" r="6.500" fill="#fff"/></g>'
      +'<rect x="-25" y="200" width="50" height="104" rx="12" fill="#CFC8C9"/><circle cx="0" cy="236" r="16" fill="#EEE9E7" stroke="#A79FA1" stroke-width="2"/><circle cx="0" cy="274" r="16" fill="#EEE9E7" stroke="#A79FA1" stroke-width="2"/>'
      +'<path d="M-19 182H19M-19 191H8" stroke="#fff" stroke-width="3.500" stroke-linecap="round" opacity=".9"/>'
      +'<g data-g="couv">'+(audiostream?'<rect x="-33" y="174" width="66" height="140" rx="19" fill="#fff" stroke="#A79FA1" stroke-width="2.500"/><path transform="translate(0 232) scale(1.500)" d="'+this.BT+'" fill="none" stroke="#1F5FC4" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>':'<rect x="-33" y="174" width="66" height="140" rx="19" fill="#E2001A"/><path d="M-22 190q0-7 8-7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/><path d="M-10 246H10M-10 254H10M-10 262H10" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>')+'</g></g>'
      +'<g data-g="attente"><circle cx="262" cy="120" r="34" fill="#fff"/><circle data-g="tour" cx="262" cy="120" r="34" fill="none" stroke="#1E9E5A" stroke-width="7" stroke-linecap="round" stroke-dasharray="214" transform="rotate(-90 262 120)"/><text data-g="sec" x="262" y="128" font-size="22" font-weight="800" text-anchor="middle" fill="#1A1718">2 s</text></g>';
  }

  // Applique un état au dessin : que des transform et des opacités.
  poserScene(R,nom,e,{doigt,prog,res,t,essai}){
    const v=k=>e[k]||0, op=(k,x)=>{ if(R[k]) R[k].setAttribute('opacity',Math.max(0,Math.min(1,x)).toFixed(3)); }, tr=(k,x)=>{ if(R[k]) R[k].setAttribute('transform',x); };
    if(R.pageB||R.rondo||R.contenu) this.poserEcrans(R,nom,v,op,tr);
    else if(R.proc){
      tr('proc','translate('+(nom==='eteindre'||nom==='oter'?160:122-36*v('loin'))+' -22)'); tr('couv','translate(0 '+(38*v('couv')).toFixed(1)+')');
      op('tel',v('tel')); op('mesure',nom==='approcher'?res:nom==='allumer'?1:0); if(nom==='oter') op('couv',1-v('parti')); op('led',v('led')*(res>.05&&nom!=='eteindre'?.55+.45*Math.cos(t/170):1));
      op('attente',nom==='eteindre'?res:0);
      if(nom==='eteindre'){ const a=essai?res:Math.max(0,Math.min(1,(t-4600)/2000)); R.tour.setAttribute('stroke-dashoffset',(214*(1-a)).toFixed(1)); R.sec.textContent=a>=1?'OK':a>=.5?'1 s':'2 s'; }
    } else {
      const sam=R.marque==='samsung', liste=sam?v('sw'):v('rech');
      tr('pan','translate(0 '+(-300*(1-v('pan'))).toFixed(1)+')'); op('pan',v('reg')?1-v('reg'):1); op('reg',v('reg')); op('mus',v('mus'));
      R.heure.setAttribute('fill',v('reg')>.5?'#1A1718':'#fff');
      op('swOn',v('sw')>.5?1:0); op('swOff',v('sw')>.5?0:1); op('swOn2',v('sw')); tr('bouton','translate('+(20*v('sw')).toFixed(1)+' 0)');
      op('analyser',sam?v('sw'):0); op('associer',sam?0:v('sw')*(1-v('rech'))); op('liste',liste);
      op('roue',v('ok')||nom==='connecter'?0:v('rech')); tr('tourne','rotate('+Math.round(t/4%360)+')');
      op('trouve',v('ok')>.5?0:v('trouve')); op('autre',v('trouve')); op('ok',v('ok')>.5?1:0); op('dial',nom==='valider'?1-2*v('ok'):v('dial')); tr('boite','translate(0 '+(24*(1-v('dial'))).toFixed(1)+')');
      op('lire',1-v('joue')); op('pause',v('joue')); if(R.temps) R.temps.setAttribute('width',(4+v('joue')*(20+t/90%130)).toFixed(1));
      op('son',v('joue')); [0,1].forEach(i=>{ const u=(t/1500+i/2)%1; R['onde'+i]&&R['onde'+i].setAttribute('r',(33+24*u).toFixed(1)); op('onde'+i,1-u); });
      if(R.tuileBt) R.tuileBt.setAttribute('fill',nom==='maintenir'&&(prog>0||doigt.appui>.5)?'#2D7FF9':'#4A4346');
      if(R.trouveFond) R.trouveFond.setAttribute('fill',(nom==='choisir'||nom==='connecter')&&prog>0?'#E6EEFB':'#fff');
    }
    tr('main','translate('+doigt.x.toFixed(1)+' '+doigt.y.toFixed(1)+') scale('+(1-.07*doigt.appui).toFixed(3)+')'); op('main',doigt.vu);
    tr('touche','translate('+doigt.x.toFixed(1)+' '+doigt.y.toFixed(1)+') scale('+(.6+.4*doigt.appui).toFixed(3)+')'); op('touche',doigt.appui);
    // Appui long : l'anneau se remplit tant que le doigt reste posé.
    op('anneau',R.g.type==='maintenir'&&prog>0&&res<.5?1:0); R.arc.setAttribute('stroke-dashoffset',(220*(1-prog)).toFixed(1));
    op('trace',R.g.type==='glisser'?(res>0?1-res:1)*(essai?1:.35+.65*doigt.appui):0);
  }

  monterGeste(hote,{geste,action,marque,choix,surMarque,appareil,rondo}){
    const g=Logique.GESTES[geste]; if(!g) return;
    const G=marque==='samsung'&&geste==='rechercher' ? {...g,de:[228,74],zone:[180,44,96,60]} : g;
    const proc=['eteindre','approcher','allumer','oter','audiostream'].includes(geste), calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
    const [a,b]=[G.de,G.vers||G.de], long=Math.hypot(b[0]-a[0],b[1]-a[1]), ang=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
    const bt='font-family:inherit;font-size:15px;font-weight:700;min-height:48px;border-radius:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;padding:0 12px;';
    const svg=(d)=>'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.300" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
    hote.innerHTML=(choix?'<div role="group" aria-label="Marque du téléphone" style="display:flex;gap:6px;margin-bottom:10px">'+[['samsung','Samsung'],['autre','Autre marque']].map(([k,n])=>'<button type="button" data-m="'+k+'" aria-pressed="'+(marque===k)+'" style="'+bt+'flex:1;border:2px solid '+(marque===k?'var(--ink)':'var(--line)')+';background:'+(marque===k?'var(--ink)':'var(--card-bg)')+';color:'+(marque===k?'#fff':'var(--ink)')+'">'+n+'</button>').join('')+'</div>':'')
      +'<div style="position:relative;border-radius:16px;overflow:hidden;background:#E9DFDB;border:1px solid var(--line)"><svg data-s viewBox="0 0 320 360" width="100%" role="img" style="display:block;font-family:Manrope,system-ui,sans-serif;user-select:none;-webkit-user-select:none"><defs><linearGradient id="gtFond" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C9354A"/><stop offset="1" stop-color="#6D2A4A"/></linearGradient><clipPath id="gtEcran"><rect x="48" y="22" width="224" height="410" rx="31"/></clipPath></defs>'
      +(proc?this.dessinProcesseur(geste==='audiostream'):this.dessinEcrans(geste,appareil||'Sonnet 3')||this.dessinTelephone(appareil||'Sonnet 3',rondo,geste==='connecter'))
      +'<g data-g="trace"><g transform="translate('+a[0]+' '+a[1]+') rotate('+ang+')"><path d="M0 0H'+(long-4)+'" stroke="#fff" stroke-width="15" stroke-linecap="round" opacity=".9"/><path d="M0 0H'+(long-8)+'M'+(long-16)+'-8 '+(long-6)+' 0 '+(long-16)+' 8" fill="none" stroke="#1A1718" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></g></g>'
      +'<rect data-g="cible" x="'+G.zone[0]+'" y="'+G.zone[1]+'" width="'+G.zone[2]+'" height="'+G.zone[3]+'" rx="20" fill="#FFD84A" fill-opacity=".22" stroke="#FFC400" stroke-width="4" opacity="0"/>'
      +'<g data-g="touche"><circle r="27" fill="#FFC400" opacity=".5"/><circle r="27" fill="none" stroke="#fff" stroke-width="3"/></g>'
      +'<g data-g="anneau" transform="translate('+a[0]+' '+a[1]+')"><circle r="35" fill="none" stroke="#fff" stroke-width="8" opacity=".5"/><circle data-g="arc" r="35" fill="none" stroke="#FFC400" stroke-width="8" stroke-linecap="round" stroke-dasharray="220" transform="rotate(-90)"/></g>'
      +'<g data-g="main"><path d="M-10 6C-10-5 10-5 10 6V44l22 5q14 4 12 19l-5 34q-3 16-19 16H2q-10 0-16-9l-22-31q-7-11 3-16 8-3 14 4l9 9z" fill="#fff" stroke="#1A1718" stroke-width="3.500" stroke-linejoin="round"/><path d="M10 48V64M22 51V66M33 55V69" stroke="#1A1718" stroke-width="2.500" stroke-linecap="round"/><path d="M-4 5q4-5 8 0" fill="none" stroke="#1A1718" stroke-width="1.800" stroke-linecap="round"/></g></svg></div>'
      +'<div data-r="mot" role="status" style="display:flex;align-items:center;justify-content:center;gap:9px;min-height:46px;font-size:16px;font-weight:800;text-align:center;color:var(--ink)"></div>'
      +'<div style="display:flex;gap:8px;margin-bottom:20px">'+['pause','rejouer','essai'].map(k=>'<button type="button" data-r="'+k+'" style="'+bt+'flex:1;flex-direction:column;gap:2px;padding:7px 4px;border:'+(k==='essai'?'2px solid var(--ink)':'1px solid var(--line)')+';background:'+(k==='essai'?'var(--card-bg)':'var(--page-bg)')+';color:var(--ink)"></button>').join('')+'</div>';
    const R={g:G,marque}; hote.querySelectorAll('[data-g]').forEach(n=>{ R[n.dataset.g]=n; });
    const q=k=>hote.querySelector('[data-r="'+k+'"]'), scene=hote.querySelector('[data-s]'), mot=q('mot'), bPause=q('pause'), bRejouer=q('rejouer'), bEssai=q('essai');
    scene.setAttribute('aria-label','Démonstration : '+action);
    // t : temps de la démonstration. Mouvement réduit : arrêt sur le milieu du geste, lecture à la demande.
    let t=calme?(G.type==='toucher'?1950:2900):0, joue=!calme, essai=false, prog=0, res=0, pris=null, avant=0;
    const CACHE={x:0,y:0,vu:0,appui:0};
    const dire=(txt,etat)=>{ mot.textContent=''; const s=document.createElement('span'); s.textContent=txt; mot.append(s); mot.style.color=etat==='ok'?'#0B6135':etat==='non'?'var(--accent-dark)':'var(--ink)'; };
    const habiller=()=>{
      bPause.innerHTML=joue?svg('<path d="M8 5v14M16 5v14"/>')+'Pause':svg('<path d="M7 4v16l13-8z"/>')+'Lecture';
      bPause.style.display=bRejouer.style.display=essai?'none':'flex';
      bEssai.innerHTML=essai?svg('<path d="M7 4v16l13-8z"/>')+'Revoir':svg('<path d="M9 11V5a2 2 0 0 1 4 0v6l5 1.500q2 .8 1.500 3L18 21h-8l-5-6q0-2 2-1.500l2 1.500z"/>')+'Essayer';
      scene.style.touchAction=essai?'none':'auto'; scene.style.cursor=essai?'pointer':'default';
    };
    const peindre=()=>{ const p=essai?{prog,res,doigt:pris?{x:pris.x,y:pris.y,vu:0,appui:1}:CACHE}:Logique.poseGeste(G,t);
      this.poserScene(R,geste,Logique.etatDessin(G,p.prog,p.res),{...p,t:essai?avant:t,essai});
      R.cible.setAttribute('opacity',essai&&!pris&&!res?(calme?.9:.55+.4*Math.sin(avant/280)).toFixed(2):0); };
    const lancer=(e)=>{ essai=e; joue=!e; t=0; prog=0; res=0; pris=null; habiller(); dire(e?'À vous : '+action.charAt(0).toLowerCase()+action.slice(1):action); peindre(); };
    const reussi=()=>{ pris=null; prog=1; res=Math.max(res,.001); dire('Bravo, c’est le bon geste !','ok'); try{ navigator.vibrate&&navigator.vibrate(25); }catch(_){} };
    const point=ev=>{ const r=scene.getBoundingClientRect(); return [(ev.clientX-r.left)*320/r.width,(ev.clientY-r.top)*360/r.height]; };
    scene.addEventListener('pointerdown',ev=>{ if(!essai) return; if(res){ if(res>=1) lancer(true); return; }
      const [x,y]=point(ev); if(!Logique.dansCible(G,x,y)){ dire('Touchez la zone jaune','non'); return; }
      try{ scene.setPointerCapture(ev.pointerId); }catch(_){}
      pris={x,y,x0:x,y0:y,debut:performance.now()}; });
    scene.addEventListener('pointermove',ev=>{ if(!pris) return; [pris.x,pris.y]=point(ev);
      if(G.type==='glisser'){ prog=Logique.avanceeGlisse(G,pris.x-pris.x0,pris.y-pris.y0); if(prog>=.85) reussi(); }
      else if(Math.hypot(pris.x-pris.x0,pris.y-pris.y0)>40){ pris=null; prog=0; dire('Gardez le doigt au même endroit','non'); } });
    const lacher=()=>{ if(!pris) return; if(G.type==='toucher') return reussi();
      pris=null; prog=0; dire(G.type==='maintenir'?'Restez appuyé plus longtemps':'Continuez jusqu’au bout de la flèche','non'); };
    scene.addEventListener('pointerup',lacher);
    scene.addEventListener('pointercancel',()=>{ if(pris){ pris=null; prog=0; } });
    scene.addEventListener('contextmenu',ev=>{ if(essai) ev.preventDefault(); });
    bPause.onclick=()=>{ joue=!joue; habiller(); };
    bRejouer.onclick=()=>lancer(false);
    // Le dessin entier doit être visible, hors du bandeau, avant d’y poser le doigt.
    bEssai.onclick=()=>{ lancer(!essai); scene.scrollIntoView({block:'center',behavior:calme?'auto':'smooth'}); };
    hote.querySelectorAll('[data-m]').forEach(n=>{ n.onclick=()=>surMarque(n.dataset.m); });
    bRejouer.innerHTML=svg('<path d="M3 12a9 9 0 1 0 3-6.700L3 8M3 3v5h5"/>')+'Rejouer';
    habiller(); dire(action); peindre();
    const FIN=Logique.DUREE+(geste==='eteindre'?600:0);
    const boucle=now=>{ if(!hote.isConnected||hote._version!==version) return;
      const dt=avant?Math.min(60,now-avant):0; avant=now;
      if(essai){ if(pris&&G.type==='maintenir'){ prog=Math.min(1,(now-pris.debut)/Logique.TENIR); if(prog>=1) reussi(); }
        if(res) res=calme?1:Math.min(1,res+dt/600); peindre(); }
      else if(joue){ t+=dt; if(t>FIN) t=0; peindre(); }
      requestAnimationFrame(boucle); };
    const version=hote._version=(hote._version||0)+1;
    requestAnimationFrame(boucle);
    // Pour les captures : image exacte à l'instant demandé.
    hote.allerA=x=>{ essai=false; joue=false; t=x; habiller(); peindre(); };
  }

  // Première question du guide AudioStream : la réponse choisit le parcours.
  monterNombre(hote,nombre,surNombre){
    const mini=(x)=>'<g transform="translate('+x+' 0) scale(.42)"><path d="M-14 128C-50 118-62 90-60 62" fill="none" stroke="#8C8386" stroke-width="7" stroke-linecap="round"/><circle cx="-60" cy="50" r="25" fill="#3A3335"/><path d="M-8 98C-14 58 34 44 46 84" fill="none" stroke="#A79FA1" stroke-width="13" stroke-linecap="round"/><path d="M-30 128q0-36 30-36t30 36v60h-60z" fill="#3A3335"/><rect x="-33" y="174" width="66" height="130" rx="19" fill="#fff" stroke="#A79FA1" stroke-width="4"/><path transform="translate(0 236) scale(1.600)" d="'+this.BT+'" fill="none" stroke="#1F5FC4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>';
    hote.innerHTML='<div role="group" aria-label="Nombre de processeurs" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:20px">'+[[1,'Un seul'],[2,'Deux']].map(([n,t])=>'<button type="button" data-n="'+n+'" aria-pressed="'+(nombre===n)+'" style="font-family:inherit;font-size:19px;font-weight:800;color:var(--ink);padding:14px 6px 16px;border-radius:18px;cursor:pointer;background:'+(nombre===n?'#E6EEFB':'#E9DFDB')+';border:3px solid '+(nombre===n?'#1F5FC4':'transparent')+'"><svg viewBox="0 0 150 135" width="100%" aria-hidden="true" style="display:block;margin-bottom:8px">'+(n===1?mini(80):mini(44)+mini(116))+'</svg>'+t+'</button>').join('')+'</div>';
    hote.querySelectorAll('[data-n]').forEach(b=>{ b.onclick=()=>surNombre(+b.dataset.n); });
  }
  // Change de parcours : les étapes cochées de l'ancien ne valent plus rien.
  choisirNombre=(n)=>this.setState(s=>{ const k=this.pkey(this.curKey());
    return {nombre:n,progress:{...s.progress,[k]:[0]},quiz:Object.fromEntries(Object.entries(s.quiz).filter(([x])=>!x.startsWith(k+'#'))),stepIndex:1,dir:1,nav:s.nav+1}; });

  gesteTelEl({tel:geste,action,parMarque:choix,appareil,rondo}){
    const marque=this.state.marque, cle=this.state.stepIndex+geste+marque+(appareil||'')+(rondo?'r':'')+action+(geste==='nombre'?this.state.nombre:'');
    return React.createElement('div',{key:cle,ref:n=>{ if(!n||n.dataset.cle===cle) return; n.dataset.cle=cle;
      if(geste==='nombre') return this.monterNombre(n,this.state.nombre,this.choisirNombre);
      this.monterGeste(n,{geste,action,marque,choix,appareil,rondo,surMarque:m=>this.setState({marque:m})}); }});
  }
