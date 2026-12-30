  // ---------- écrans enchaînés (iPhone, AudioKey) et prise du RONDO 3 ----------
  // Un geste = l'écran de départ et l'écran d'arrivée. Dessins simplifiés : les barres
  // grises tiennent la place de ce que nous n'avons pas pu vérifier dans AudioKey.
  ENCHAINEMENTS={
    'ios-reglages':['accueil','iosReglages'], 'ios-defiler':['iosReglages'], 'ios-accessibilite':['iosReglagesBas','iosAccess'],
    'ios-auditifs':['iosAccess','iosAuditifs'], 'ios-chercher':['iosAuditifs','iosTrouve'], 'ios-choisir':['iosTrouve','iosDemande','fondu'],
    'ios-connecter':['iosTrouve','iosConnecte','fondu'], 'ios-jumeler':['iosDemande','iosConnecte','fondu'],
    'ak-ouvrir':['accueil','akAccueil'], 'ak-menu':['akAccueil','akMenu','fondu'], 'ak-options':['akMenu','akOptions'], 'ak-audiostream':['akOptions','akStream'],
    'ak-configurer':['akStream','akCote'], 'ak-cote':['akCote','akCoteOk','fondu'], 'ak-deux':['akCote','akDeuxOk','fondu'], 'ak-aides':['akAides','akInfos'], 'ak-suivant':['akInfos','akConsignes'], 'ak-relier':['akConsignes','akReussi','fondu'], 'ak-nom':['akNom','akDemande','fondu'], 'ak-jumeler':['akDemande','akOk','fondu'],
  };

  dessinEcrans(geste,nom){
    if(geste==='cache'||geste==='adaptateur') return this.dessinRondo();
    let suite=this.ENCHAINEMENTS[geste]; if(!suite) return '';
    // Après AudioKey, l'iPhone connaît déjà l'AudioStream ; pour un SONNET 3, il faut lancer la recherche.
    if(geste==='ios-auditifs'&&nom==='AudioStream') suite=['iosAccess','iosTrouve'];
    const T=(x,y,t,s,p)=>'<text x="'+x+'" y="'+y+'" font-size="'+(s||15)+'" '+(p||'font-weight="600" fill="#1A1718"')+'>'+t+'</text>';
    const m='text-anchor="middle"', noir='font-weight="700" fill="#1A1718"', bleu='#1F5FC4';
    const fond=(c)=>'<rect x="48" y="22" width="224" height="380" fill="'+c+'"/>', chev=(x,y)=>'<path d="m'+x+' '+(y-6)+' 6 6-6 6" fill="none" stroke="#8C8386" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>';
    const haut=(t,s)=>'<path d="m68 71-7 7 7 7" fill="none" stroke="'+bleu+'" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>'+T(80,84,t,s||18,noir);
    const rang=(y,t,o={})=>'<rect x="56" y="'+y+'" width="208" height="'+(o.h||44)+'" rx="13" fill="'+(o.f||'#fff')+'"'+(o.s?' stroke="'+o.s+'" stroke-width="2.500"':'')+'/>'+(o.ic||'')+T(o.x||70,y+28,t,o.t||15,o.p)+(o.fin?T(241,y+28,o.fin,13,'text-anchor="end" fill="#5A5356"'):'')+(o.nu?'':chev(250,y+22));
    const pastille=(y,c)=>'<rect x="66" y="'+(y+10)+'" width="24" height="24" rx="7" fill="'+c+'"/>';
    const bouton=(y,t,c)=>'<rect x="76" y="'+y+'" width="168" height="44" rx="22" fill="'+(c||bleu)+'"/>'+T(160,y+28,t,16,m+' font-weight="700" fill="#fff"');
    const barres=(y)=>[0,1,2].map(i=>'<rect x="56" y="'+(y+i*58)+'" width="208" height="46" rx="13" fill="#fff"/><rect x="70" y="'+(y+18+i*58)+'" width="'+[120,92,136][i]+'" height="10" rx="5" fill="#DDD6D4"/>').join('');
    const app=(x,c,ic,t)=>'<g transform="translate('+x+' 268)"><rect x="-26" y="-26" width="52" height="52" rx="15" fill="'+c+'"/><g fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round">'+ic+'</g>'+T(0,46,t,13,m+' font-weight="700" fill="#fff"')+'</g>';
    const demande=(t)=>'<rect x="48" y="22" width="224" height="380" fill="#1A1718" opacity=".5"/><rect x="58" y="158" width="204" height="150" rx="22" fill="#fff"/>'+T(160,190,'Demande de',16,m+' '+noir)+T(160,210,'jumelage Bluetooth',16,m+' '+noir)+T(160,234,t,15,m+' fill="#5A5356"')
      +T(108,281,'Annuler',15,m+' font-weight="700" fill="#5A5356"')+'<rect x="162" y="254" width="92" height="44" rx="22" fill="'+bleu+'"/>'+T(208,281,'Jumeler',15,m+' font-weight="700" fill="#fff"');
    const REG=['Wi-Fi','Bluetooth','Notifications','Sons','Général','Affichage','Accessibilité','Photos','Batterie'], COUL=['#2D7FF9','#2D7FF9','#E2001A','#C2316A','#77707A','#2D7FF9','#1F5FC4','#5A5356','#1E9E5A'];
    const reglages=(d)=>fond('#F1ECEA')+'<g data-g="contenu" transform="translate(0 '+-d+')">'+T(60,86,'Réglages',25,noir)+REG.map((t,i)=>rang(104+i*50,t,{x:100,ic:pastille(104+i*50,COUL[i]),fin:t==='Bluetooth'?'Activé':''})).join('')+'</g>';
    const auditifs=(corps)=>fond('#F1ECEA')+haut('Appareils auditifs',17)+corps;
    const mfi=T(60,190,'Appareils auditifs MFi',14,'font-weight="700" fill="#5A5356"');
    const ak=(titre,corps)=>fond('#EEEEEE')+titre+corps, tiret='<path d="M64 71h20M64 78h20M64 85h20" stroke="#1A1718" stroke-width="3" stroke-linecap="round"/>';
    const cotes=(k)=>ak(haut('Configurer'),['Gauche','Droite','Droite et Gauche'].map((t,i)=>rang(108+i*52,t,{nu:1,f:i===k?'#E6EEFB':'#fff',s:i===k?bleu:'',p:noir})).join('')+bouton(290,'Suivant',k==null?'#A79FA1':bleu));
    const P={
      accueil:()=>fond('url(#gtFond)')+'<circle cx="240" cy="230" r="95" fill="#fff" opacity=".16"/>'+T(160,132,'10:52',54,m+' fill="#fff" font-weight="600"')
        +app(86,'#1E9E5A','<path d="M-9-8q-1 10 8 17q7 5 10-1l-6-5-3 3q-4-3-5-7l3-3-4-6z"/>','Appels')+app(160,'#fff','<path d="M-10 6V-1M-3 11V-9M4 7V-5M11 3V-1" stroke="#E2001A"/>','AudioKey')+app(234,'#5A5356','<path d="M-12-7H12M-12 7H12"/><circle cx="-4" cy="-7" r="3.500" fill="#fff"/><circle cx="5" cy="7" r="3.500" fill="#fff"/>','Réglages'),
      iosReglages:()=>reglages(0), iosReglagesBas:()=>reglages(186),
      iosAccess:()=>fond('#F1ECEA')+haut('Accessibilité')+T(60,122,'Audition',14,'font-weight="700" fill="#5A5356"')+rang(134,'Appareils auditifs')+rang(184,'Audio et visuel')+T(60,258,'Général',14,'font-weight="700" fill="#5A5356"')+rang(270,'Raccourci')+rang(320,'Réglages d’app'),
      iosAuditifs:()=>auditifs('<rect x="56" y="102" width="208" height="58" rx="13" fill="#fff"/>'+T(70,127,'Jumeler l’appareil',15,'font-weight="700" fill="'+bleu+'"')+T(70,147,'auditif MFi',15,'font-weight="700" fill="'+bleu+'"')),
      iosTrouve:()=>auditifs(mfi+rang(204,nom,{p:noir})),
      iosDemande:()=>auditifs(mfi+rang(204,nom,{p:noir}))+demande(nom),
      iosConnecte:()=>auditifs(mfi+'<rect x="56" y="204" width="208" height="54" rx="14" fill="#E6F5ED" stroke="#1E9E5A" stroke-width="2"/><circle cx="82" cy="231" r="13" fill="#1E9E5A"/><path d="m76 231 4 5 8-9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'+T(104,227,nom,15,noir)+T(104,246,'Connecté',14,'font-weight="700" fill="#0B6135"')),
      akAccueil:()=>ak(tiret+T(160,84,'AudioKey',18,m+' '+noir),barres(112)),
      akMenu:()=>ak(tiret+T(160,84,'AudioKey',18,m+' '+noir),barres(112))+'<rect x="48" y="22" width="224" height="380" fill="#1A1718" opacity=".45"/><rect x="48" y="22" width="206" height="380" fill="#fff"/><rect x="66" y="98" width="90" height="10" rx="5" fill="#DDD6D4"/><rect x="54" y="126" width="194" height="48" rx="13" fill="#F4F1EF"/>'+T(64,155,'Options de connectivité',14.5,noir)+[200,240,280].map((y,i)=>'<rect x="66" y="'+y+'" width="'+[110,140,84][i]+'" height="10" rx="5" fill="#DDD6D4"/>').join(''),
      akOptions:()=>ak(tiret+T(96,83,'Options de connectivité',14.5,noir),['AudioLink','AudioLink XT','AudioStream','SONNET 3'].map((t,i)=>rang(92+i*50,t,{p:noir})).join('')),
      akStream:()=>ak(haut('AudioStream'),['Configurer','Mise à jour','Réinitialiser'].map((t,i)=>rang(106+i*50,t,{p:noir})).join('')),
      akCote:()=>cotes(null), akCoteOk:()=>cotes(1), akDeuxOk:()=>cotes(2),
      akAides:()=>ak(tiret+T(96,83,'Options de connectivité',14.5,noir),rang(100,'AudioStream',{p:noir})+rang(150,'SONNET 3',{p:noir})+T(160,220,'Aides auditives',14,m+' '+noir)+rang(238,'Starkey + SONNET 3',{p:noir,h:48})+rang(294,'Starkey + AudioStream',{p:noir})),
      akInfos:()=>ak(haut('Configurer'),T(160,122,'Informations importantes',14.5,m+' '+noir)+barres(130).replace(/height="46"/g,'height="44"')+bouton(302,'Suivant')),
      akConsignes:()=>ak(haut('Configurer'),'<g transform="translate(118 196) scale(.72)">'+this.dessinAide()+'</g><g transform="translate(222 90) scale(.5)">'+this.dessinSonnet3().replace(/ data-g="\w+"/g,'')+'</g>'+bouton(298,'Configurer')),
      akReussi:()=>ak(haut('Configurer'),'<circle cx="160" cy="170" r="42" fill="#1E9E5A"/><path d="m141 171 13 13 26-28" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'+T(160,244,'Réglage réussi',17,m+' '+noir)+bouton(276,'OK')),
      akNom:()=>ak(haut('Votre nom'),'<rect x="60" y="120" width="200" height="52" rx="13" fill="#fff" stroke="'+bleu+'" stroke-width="2.500"/>'+T(76,153,'MAMIE',20,noir)+T(246,152,'5/7',14,'text-anchor="end" fill="#5A5356"')+bouton(212,'Sauvegarder')),
      akDemande:()=>ak(haut('Configurer'),barres(112))+demande(nom),
      akOk:()=>ak(haut('Configurer'),'<circle cx="160" cy="170" r="42" fill="#1E9E5A"/><path d="m141 171 13 13 26-28" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'+T(160,244,nom+' jumelé',17,m+' '+noir)+bouton(276,'OK')),
    };
    return '<rect x="38" y="12" width="244" height="420" rx="40" fill="#1A1718"/><g clip-path="url(#gtEcran)"><g data-g="pageA">'+P[suite[0]]()+'</g>'+(suite[1]?'<g data-g="pageB" data-fondu="'+(suite[2]?1:'')+'">'+P[suite[1]]()+'</g>':'')
      +'<g data-g="bandeau"><rect data-g="voile" x="48" y="22" width="224" height="30"/>'+T(66,42,'10:52',13,'font-weight="700" data-g="heure" fill="#1A1718"')+'</g></g><circle cx="160" cy="36" r="5" fill="#1A1718"/>';
  }

  // RONDO 3 vu de face, posé devant le téléphone. Prise en bas, fermée par un cache.
  dessinRondo(){
    return '<g data-g="tel"><rect x="188" y="30" width="180" height="300" rx="30" fill="#1A1718"/><rect x="197" y="39" width="162" height="282" rx="22" fill="url(#gtFond)"/><text x="262" y="104" font-size="34" text-anchor="middle" fill="#fff" font-weight="600">10:52</text></g>'
      +'<g data-g="rondo"><rect x="-15" y="54" width="30" height="20" rx="4" fill="#8C8386"/><rect x="-9" y="66" width="18" height="6" rx="3" fill="#1A1718"/>'+this.dessinRondo3()
      +'<g data-g="cap"><rect x="-19" y="65" width="38" height="17" rx="8" fill="#E2001A"/></g>'
      +'<g data-g="adapt"><rect x="-8" y="64" width="16" height="26" rx="3" fill="#CFC8C9"/><rect x="-29" y="84" width="58" height="82" rx="19" fill="#fff" stroke="#A79FA1" stroke-width="2.500"/><path transform="translate(0 122) scale(1.500)" d="'+this.BT+'" fill="none" stroke="#1F5FC4" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></g></g>'
      +'<g data-g="fait"><circle cx="150" cy="86" r="21" fill="#1E9E5A" stroke="#fff" stroke-width="4"/><path d="m141 87 6 6 12-13" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>';
  }

  poserEcrans(R,nom,v,op,tr){
    if(R.rondo){
      const seul=nom==='cache'; tr('rondo','translate('+(seul?160:100)+' 150)'); op('tel',v('tel'));
      tr('cap','rotate('+(105*v('cap')).toFixed(1)+' -19 73)'); op('adapt',seul?0:1); tr('adapt','translate(0 '+(63*v('bas')).toFixed(1)+')'); op('fait',v('branche')); return;
    }
    if(nom==='ios-defiler') tr('contenu','translate(0 '+(-186*v('defile')).toFixed(1)+')');
    const s=v('suite');
    if(R.pageB){
      if(R.pageB.dataset.fondu) op('pageB',s);
      else { tr('pageA','translate('+(-70*s).toFixed(1)+' 0)'); tr('pageB','translate('+(224*(1-s)).toFixed(1)+' 0)'); }
    }
    const accueil=/-ouvrir|-reglages/.test(nom)&&s<.5;
    R.heure.setAttribute('fill',accueil?'#fff':'#1A1718'); R.voile.setAttribute('fill',nom.startsWith('ak')?'#EEEEEE':'#F1ECEA');
    op('voile',nom==='ios-defiler'||nom==='ios-accessibilite'?1:0);
  }
