  DATA = (()=>{
    const br=(label,html)=>({label,html});
    // Libellé de bouton : français, puis l'original anglais de la vidéo MED-EL.
    const K=(fr,en)=>'<b>'+fr+'</b>'+(en&&en!==fr?' <span style="opacity:.6">('+en+')</span>':'');
    const V=(id,label)=>({url:'https://www.youtube.com/watch?v='+id,label});
    const avecNotePro=(st,base)=>[base, st.profil==='pro' ? 'MED-EL ne publie pas de tutoriel pour les professionnels sur ce point : ce parcours suit les tutoriels utilisateurs officiels. Les encarts <b>Point pro</b> ajoutent ce qu’il faut vérifier avec le patient.' : ''].filter(Boolean).join('<br><br>');
    const sav='Toujours rien ? Essayez un autre téléphone. Sinon retournez-nous l’AudioStream : s’il a moins de deux ans, il sera remplacé à neuf.';

    // Sonnet 3, Bluetooth intégré — vidéos P-QCeVF8DRE (iOS), xgRZCRpKlKY (Android).
    // Une action par écran, gestes animés. Textes et sources : source/donnees/gestes-telephone.json.
    const gestes=(cle,st,plus)=>Logique.etapesGestes(DONNEES['gestes-telephone'],cle).map(e=>({...e,...((e.variantes||{})[st.marque]||{}),geste:'',tel:e.geste,parMarque:!!e.variantes,
      rondo:cle.startsWith('adaptateur'), appareil:cle.startsWith('sonnet3-aide-')?'Aide auditive':cle.startsWith('sonnet3')?'Sonnet 3':'AudioStream', ...(plus[e.geste]||{})}));
    // Le guide et les gestes sont souvent sur le même téléphone.
    const memeTel=(a,b)=>({ic:'phone',t:'Ce guide est sur le même téléphone ?',s:'Regardez d’abord les étapes '+a+' à '+b+', puis faites-les d’affilée. Votre place ici est gardée.'});
    const jumeau=(id,quoi)=>br('Une aide auditive de l’autre côté ?','Android 12 ou plus et aide auditive compatible ASHA : '+quoi+' <a href="https://www.youtube.com/watch?v='+id+'" target="_blank" rel="noopener">Vidéo</a>');
    const s3Android=(st)=>gestes('sonnet3-android',st,{
      balayer:{tip:memeTel(4,9)}, valider:{video:V('xgRZCRpKlKY','Voir la vidéo officielle MED-EL')},
      ecouter:{video:V('5IsQNF7-U2s','Voir la vidéo : téléphoner'),
        branches:[jumeau('Lmw3I0Q1Mto','une fois le Sonnet 3 connecté, allumez l’aide auditive et jumelez-la dans le Bluetooth. Si elle gère le <b>Bluetooth LE Audio</b>, désactivez ce réglage.'),
          br('Aide auditive Starkey ?','Dans AudioKey : '+K('Options de connectivité')+' → <b>Aides auditives</b> → <b>Starkey + SONNET 3</b>, puis '+K('Suivant')+'.')],
        ecrans:[{e:'options',tap:[50,94.2],legende:'Aide Starkey : Starkey + SONNET 3'},{e:'bimodalS3',tap:[73,95],legende:'Lisez puis touchez Suivant'}],
        pro:'Bimodal : liste de téléphones testés sur <b>go.medel.com/sonnet3-bimodal-compatibility</b>.'}});
    const s3Apple=(st)=>gestes('sonnet3-iphone',st,{
      'ios-reglages':{tip:memeTel(4,10)}, 'ios-jumeler':{video:V('P-QCeVF8DRE','Voir la vidéo officielle MED-EL')}, ecouter:{video:V('5IsQNF7-U2s','Voir la vidéo : téléphoner')}});

    // AudioStream : couvercle pour Sonnet 1·2 (R=false), adaptateur pour Rondo 3 (R=true).
    // Vidéos des playlists PLT_--N4wea5D9Qec2QPA1tTrrzPimyDPa et PLT_--N4wea5C6aA7f583X6ArbCSeh4zP5.
    const asSteps=(R,apple,st)=>{
      const deux=!R&&!apple&&st.nombre===2;
      const id=R?{as:'1wIGRH1BGeo',ios:'RWd83-m6U3w',and:'mxcYVlAiYcY',appel:'qrxoqnQ0Wpg',musique:'8DUIVnY9oB4',bimodal:'vhNSPxRwcaY',liste:'go.medel.com/audiostream-adapter'}
                :{as:'uRrmI4liHTk',ios:'7lnUBsJcTL4',and:'_9jmG3JN0-g',appel:'Rl8SA7rUr14',musique:'bMQFiFZ6lRk',bimodal:'Rp-dMLu5Bmg',liste:'go.medel.com/audiostream'};
      const pose={video:V(id.as,'Voir la vidéo : '+(R?'fixer l’adaptateur':'installer AudioStream')),
        branches:R?[]:[br('Pour un enfant','tournez le verrou du couvercle dans le sens des aiguilles d’une montre pour le bloquer.')],
        pro:R?'L’adaptateur AudioStream <b>ne convient pas aux enfants de moins de 3 ans</b>.':'La <b>micro-batterie rechargeable</b> ne se verrouille pas : déconseillée avant 3 ans.'};
      return gestes((R?'adaptateur-':'audiostream-')+(apple?'iphone':'android')+(deux?'-2':''),st,{ audiostream:pose, adaptateur:pose,
        balayer:deux?{}:{tip:R?memeTel(3,8):memeTel(4,9)}, 'ak-ouvrir':{tip:deux?memeTel(3,15):memeTel(2,15),pro:'MED-EL tient une liste de téléphones testés : <b>'+id.liste+'</b>.'},
        connecter:{video:V(id.and,'Voir la vidéo : appairage Android')},
        choisir:{pro:(R?'':'Pratique du SAV : Bluetooth direct avec un seul processeur, AudioKey avec deux. ')+'MED-EL configure d’abord l’AudioStream dans AudioKey ('+K('Options de connectivité')+' → AudioStream → '+K('Configurer')+'). Si l’AudioStream n’apparaît pas dans le Bluetooth, faites cette configuration.',video:V(id.and,'Voir la vidéo : appairage Android')},
        'ak-jumeler':{video:V(id.ios,'Voir la vidéo : appairage iPhone')},
        'ios-connecter':{pro:'Toujours rien après deux essais : '+sav},
        ecouter:{video:V(id.musique,'Voir la vidéo : écouter de la musique'),
          branches:[br('Pour téléphoner','appelez ou décrochez comme d’habitude, puis parlez dans le micro du téléphone. <a href="https://www.youtube.com/watch?v='+id.appel+'" target="_blank" rel="noopener">Vidéo</a>'),
            ...(apple?[]:[jumeau(id.bimodal,'éteignez les deux, Bluetooth activé, rallumez AudioStream (il se connecte seul), puis allumez l’aide auditive et jumelez-la dans le Bluetooth.'),
              br('Aide auditive Starkey ?','Dans AudioKey : '+K('Options de connectivité')+' → <b>Aides auditives</b> → <b>Starkey + AudioStream</b>. Lisez les informations puis touchez '+K('Suivant')+'.')])],
          ecrans: apple?[]:[{e:'options',tap:[50,83.3],legende:'Aides auditives → Starkey + AudioStream'},{e:'bimodalAS',tap:[73,95],legende:'Lisez puis touchez Suivant'}],
          pro: apple?'Les vidéos AudioStream ne traitent le streaming bimodal que sous Android 12 ou plus.':'Bimodal : Android 12+ et aide auditive ASHA ; appareils testés sur <b>'+id.liste+'</b>.'}});
    };
    return {
    home:{type:'menu',eyebrow:'Bonjour',title:'Qui a besoin d\u2019<em style="font-style:italic;color:var(--accent)">aide</em> ?',lede:'L\u2019assistant s\u2019adapte : marche \u00e0 suivre pour le porteur, rep\u00e8res techniques pour le professionnel.',
      options:[
        {to:'appareil',icon:'user',title:'Utilisateur',sub:'Porteur du processeur, proche ou aidant',memo:{profil:'patient'}},
        {to:'appareil',icon:'stetho',title:'Professionnel',sub:'Audioproth\u00e9siste, ORL, technicien SAV',memo:{profil:'pro'}}
      ],
      help:{label:'Dois-je choisir \u00ab Professionnel \u00bb ?',items:[
        {tag:'Vous',name:'Utilisateur',desc:'Les \u00e9tapes sont \u00e9crites en langage courant, sans r\u00e9f\u00e9rence technique.'},
        {tag:'Pro',name:'Professionnel',desc:'M\u00eames parcours, enrichis des r\u00e9f\u00e9rences mat\u00e9riel, des incompatibilit\u00e9s connues et des points de contr\u00f4le.'}
      ]}},

    appareil:{type:'menu',crumb:'Processeur',trail:'Processeur',eyebrow:'\u00c9tape 2',
      title:'Quel <em style="font-style:italic;color:var(--accent)">processeur</em> ?',
      lede:'Le choix du processeur filtre la suite : vous ne verrez que ce qui est compatible avec lui.',
      options:(st,c)=>Object.entries(c.APPAREILS).map(([cle,a])=>({
        to:'aide', title:a.nom, sub: c.estPro() ? a.tech : a.sous, memo:{appareil:cle},
        img: a.vign || a.img, icon: a.fam==='Rondo' ? 'chip' : 'proc'
      })),
      help:{label:'Comment reconna\u00eetre mon processeur ?',items:[
        {tag:'S',name:'Gamme Sonnet',desc:'Bo\u00eetier port\u00e9 derri\u00e8re l\u2019oreille, reli\u00e9 \u00e0 une antenne aimant\u00e9e s\u00e9par\u00e9e pos\u00e9e sur la t\u00eate.'},
        {tag:'R',name:'Gamme Rondo',desc:'Un seul disque aimant\u00e9 pos\u00e9 sur la t\u00eate, sans rien derri\u00e8re l\u2019oreille.'},
        {tag:'N\u00b0',name:'Le num\u00e9ro',desc:'Il est grav\u00e9 sur le bo\u00eetier ou inscrit sur la carte d\u2019implant remise par le centre.'}
      ]}},

    aide:{type:'menu',crumb:'Type d\u2019aide',trail:'Aide',eyebrow:'\u00c9tape 3',
      title:(st,c)=>'Que faire avec votre <em style="font-style:italic;color:var(--accent)">'+(c.appareil()?c.appareil().nom:'processeur')+'</em> ?',
      lede:'Deux chemins : brancher le mat\u00e9riel, ou chercher d\u2019o\u00f9 vient une panne.',
      options:(st,c)=>{
        const a=c.appareil(); const liste=[];
        liste.push({to: (a&&a.aucuneConnectivite)?'sans_connect':'telephone', n:'1',
          title:'Aide \u00e0 la connectivit\u00e9', sub:'Appairer un accessoire, l\u2019application ou le t\u00e9l\u00e9phone'});
        liste.push({to: c.racineDiag()==='sans_diag' ? 'sans_diag' : 'carte_sav', n:'2', title:'Auto-diagnostic',
          sub:'Le processeur ne marche pas comme d\u2019habitude'});
        // Avec un auto-diagnostic, le contact est proposé à la fin, sur la conclusion.
        if(c.racineDiag()==='sans_diag') liste.push({to:'help', icon:'support', title:'Demander l\u2019aide d\u2019un technicien',
          sub:'Par mail, SMS ou téléphone', accent:true});
        return liste;
      }},

    sans_connect:{type:'menu',crumb:'Connectivit\u00e9',trail:'Connectivit\u00e9',eyebrow:'Connectivit\u00e9',
      title:(st,c)=>'Le '+(c.appareil()?c.appareil().nom:'ce processeur')+' passe par le <em style="font-style:italic;color:var(--accent)">t\u00e9l\u00e9coil</em>',
      lede:'Ce processeur n\u2019a ni Bluetooth int\u00e9gr\u00e9 ni cl\u00e9 AudioStream : il passe par son t\u00e9l\u00e9coil int\u00e9gr\u00e9 \u2014 boucle magn\u00e9tique, syst\u00e8mes FM. L\u2019assistant n\u2019a pas encore de marche \u00e0 suivre \u00e9crite pour cela ; plut\u00f4t que d\u2019en inventer une, il vous met en relation.',
      options:[
        {to:'help', icon:'support', title:'Demander l\u2019aide d\u2019un technicien', sub:'Par mail, SMS ou téléphone', accent:true},
        {to:'sans_diag', n:'2', title:'Auto-diagnostic', sub:'Si le processeur lui-m\u00eame pose probl\u00e8me'}
      ]},

    carte_sav:{type:'carte',crumb:'Où est le problème ?',trail:'Où ?'},
    sans_diag:{type:'menu',crumb:'Auto-diagnostic',trail:'Diagnostic',eyebrow:'Auto-diagnostic',
      title:(st,c)=>'Pas d\u2019arbre pour le <em style="font-style:italic;color:var(--accent)">'+(c.appareil()?c.appareil().nom:'ce processeur')+'</em>',
      lede:'L\u2019auto-diagnostic de cet assistant couvre le Rondo 3 et la gamme Sonnet. Pour ce processeur, mieux vaut passer par un technicien que suivre une proc\u00e9dure \u00e9crite pour un autre mod\u00e8le.',
      options:[
        {to:'help', icon:'support', title:'Demander l\u2019aide d\u2019un technicien', sub:'D\u00e9crivez le sympt\u00f4me, on vous rappelle', accent:true},
        {to:'appareil', icon:'proc', title:'Changer de processeur', sub:'Ce n\u2019est pas le bon mod\u00e8le'}
      ]},

    // Le téléphone d'abord : il fixe Android / iPhone pour tous les parcours qui suivent.
    telephone:{type:'menu',crumb:'T\u00e9l\u00e9phone',trail:'T\u00e9l\u00e9phone',eyebrow:'\u00c9tape 4',
      title:'Quel <em style="font-style:italic;color:var(--accent)">t\u00e9l\u00e9phone</em> avez-vous ?',
      lede:'Les menus ne sont pas les m\u00eames sur iPhone et sur Android : je vous montre ceux de votre t\u00e9l\u00e9phone.',
      options:[
        {to:'connect',icon:'phone',title:'iPhone',sub:'Apple',memo:{platform:'Apple'}},
        {to:'connect',icon:'phone',title:'Android',sub:'Samsung, Google Pixel, Xiaomi, Oppo, Huawei\u2026',memo:{platform:'Android'}}
      ]},

    connect:{type:'menu',crumb:'Connectivit\u00e9',trail:'Connectivit\u00e9',eyebrow:'Connectivit\u00e9',
      title:'Connectons votre <em style="font-style:italic;color:var(--accent)">matériel</em>',
      lede:(st,c)=>{ const a=c.appareil(); return a ? ('Seules les options compatibles avec le '+a.nom+' sont affich\u00e9es.') : 'Choisissez ce que vous souhaitez connecter. Je vous guide \u00e9tape par \u00e9tape.'; },

      // Le processeur est déjà connu : on pointe droit sur les parcours compatibles
      // et on saute les menus intermédiaires opt1 / opt3 / p_legacy.
      options:(st,c)=>{
        const a=c.appareil();
        if(!a) return [
          {to:'opt1',n:'1',title:'AudioLink · FineTuner Echo',sub:'Streaming audio & télécommande'},
          {to:'opt2',icon:'phone',title:'Application AudioKey',sub:'Réglages depuis votre smartphone'},
          {to:'opt3',icon:'chip',title:'Connexion du processeur',sub:'Sonnet 1·2 · Sonnet 3 · Rondo 3'},
          {to:'help',icon:'support',title:'Demander l’aide d’un technicien',sub:'Par mail, SMS ou téléphone',accent:true}
        ];
        const ok=a.connecte, L=[]; let n=0;
        if(ok.includes('audiolink')) L.push({img:'audiolink',to:'audiolink',n:String(++n),title:'AudioLink',sub:'Boîtier de streaming audio'});
        if(ok.includes('audiolinkxt')) L.push({img:'audiolinkxt',to:'audiolinkxt',n:String(++n),title:'AudioLink XT',sub:'Boîtier de streaming'+(st.appareil==='s3'?'':' · avec AudioStream')});
        if(st.appareil==='s3') L.push({img:'audiolinkxt',to:'tele_s3',n:String(++n),title:'Écouter la télévision',sub:'Avec l’AudioLink XT et sa station'});
        if(st.appareil==='s3') L.push({img:'audiolinkxt',to:'aide_s3',n:String(++n),title:'Relier une aide auditive',sub:'De l’autre côté, avec l’AudioLink XT'},{to:'aide_tel_s3',icon:'phone',n:String(++n),title:'Aide auditive et téléphone',sub:'Écouter le téléphone des deux côtés'},{img:'audiolinkxt',to:'fm_s3',n:String(++n),title:'Récepteur FM',sub:'En classe ou en réunion, avec l’AudioLink XT'},{img:'audiolinkxt',to:'boucle_s3',n:String(++n),title:'Boucle magnétique',sub:'Théâtre, guichet… avec l’AudioLink XT'},{img:'audiolinkxt',to:'mixte_s2',n:String(++n),title:'Sonnet 3 et Sonnet 2',sub:'Un de chaque côté, avec l’AudioLink XT'},{img:'audiolinkxt',to:'mixte_r3',n:String(++n),title:'Sonnet 3 et Rondo 3',sub:'Un de chaque côté, avec l’AudioLink XT'});
        if(ok.includes('finetuner')) L.push({img:'finetuner',to:'finetuner',n:String(++n),title:'FineTuner Echo',sub:'Télécommande'});
        if(ok.includes('audiokey')) L.push({to:'opt2',icon:'phone',title:'Application AudioKey',sub:'Réglages depuis votre smartphone'});
        if(ok.includes('proc')) L.push({to: a.fam==='Sonnet' ? (st.appareil==='s3'?'sonnet3':'sonnet12') : 'rondo3',
          img: st.appareil==='s3' ? a.img : (a.imgFlux||a.img), icon:'chip', title:'Connecter le '+a.nom+' au téléphone',
          sub: st.appareil==='s3' ? 'Bluetooth intégré' : 'Via la clé AudioStream'});
        if(ok.includes('mixte')) L.push({to:'mixte',icon:'bluetooth',title:'Sonnet 3 + AudioStream',sub:'Un processeur différent de chaque côté'});
        L.push({to:'help',icon:'support',title:'Demander l’aide d’un technicien',sub:'Par mail, SMS ou téléphone',accent:true});
        return L;
      },
      help:{label:'Je ne sais pas quel matériel j’ai',items:[
        {tag:'Proc.',name:'Processeur',desc:'Sonnet = boîtier derrière l’oreille avec antenne séparée. Rondo = un seul disque aimanté posé sur la tête.'},
        {tag:'Acc.',name:'Accessoires',desc:'AudioLink/XT = petit boîtier à boutons. FineTuner Echo = télécommande fine à écran. AudioStream = clé qui s’insère dans le processeur.'}
      ]}},
    opt1:{type:'menu',crumb:'AudioLink · FineTuner Echo',trail:'Option 1',eyebrow:'Option 1',title:'Quel <em style="font-style:italic;color:var(--accent)">appareil</em> ?',lede:'Sélectionnez l’accessoire que vous voulez appairer.',
      options:[
        {to:'audiolink',n:'1',title:'AudioLink',sub:'Modèle classique'},
        {to:'audiolinkxt',n:'2',title:'AudioLink XT',sub:'Nouvelle génération'},
        {to:'finetuner',n:'3',title:'FineTuner Echo',sub:'Télécommande'}
      ],
      help:{label:'AudioLink ou AudioLink XT ?',items:[
        {tag:'Std',name:'AudioLink',desc:'Compatible Sonnet 1 et 2. Incompatible avec le Sonnet 3 et le Rondo 2.'},
        {tag:'XT',name:'AudioLink XT',desc:'Sonnet 3 en direct. Sonnet 1·2 et Rondo 3 : seulement avec AudioStream.'}
      ]}},
    // ---------- CONNECTIVITE-DEBUT ----------
    // Parcours repris des tutoriels « Hands-On » de la chaîne YouTube MED-EL
    // (sous-titres anglais). Rien n'y est ajouté qui ne soit dit dans la vidéo
    // citée, sauf les conseils SAV déjà présents avant (remplacement < 2 ans).
    audiolink:{type:'steps',crumb:'AudioLink',objet3d:'audiolink',trail:'AudioLink',title:'AudioLink',
      notice:(st)=>avecNotePro(st,'L’AudioLink classique <strong>n’est pas compatible</strong> avec le Sonnet 3 ni le Rondo 2.'),
      steps:(st,c)=>{ const a=c.appareil(), R=a&&a.fam==='Rondo', S=a&&a.fam==='Sonnet';
        const poserS='Posez l’antenne du processeur <b>au centre du clavier</b> de l’AudioLink, puis éteignez et rallumez le processeur.';
        const poserR='Éteignez le Rondo 3, posez-le <b>au centre du clavier</b> de l’AudioLink, puis rallumez-le.';
        return [
        {scene:'audiolink',h:'Allumer l’AudioLink',p:'Appuyez <b>2 secondes</b> sur le bouton principal. Le voyant d’état s’allume en vert ou en orange.',video:V('yqspNVtnhfw','Voir la vidéo : allumer l’AudioLink'),
          q:{t:'Le voyant s’allume ?',ok:'C’est parti !',ko:'Mettez l’AudioLink en charge, puis réessayez. Orange qui clignote = batterie faible.'},
          tip:{ic:'batterie',t:'Batterie à retirer ?',s:'Séparez-la avec l’outil d’ouverture AudioLink, sans le tourner dans la rainure : le boîtier s’abîmerait.'}},
        {scene:'dock-blink',geste:'coil-audiolink',h:'Le relier au processeur',p:R?poserR:S?poserS:'Selon votre processeur :',branches:(R||S)?[]:[br('Sonnet',poserS),br('Rondo 3',poserR)],
          video:V(R?'hBVwZHeWGrg':'Y0QVh6rAl64','Voir la vidéo : appairer le processeur'),
          q:{t:'Les symboles de connexion gauche et droite s’allument ?',ok:'Appairé ! Deux processeurs ? Faites le second juste après, de la même façon.',ko:'Recommencez en posant bien le processeur au centre du clavier.'},
          pro:'Vidéos MED-EL : AudioLink avec un processeur contour d’oreille (Sonnet) et avec le Rondo 3.'},
        {scene:'audiolink-bt',h:'Passer en mode Bluetooth',p:'Seul le voyant d’état doit être allumé. Appuyez <b>ensemble 2 secondes</b> sur les touches <b>mix</b> et <b>micro</b> : le symbole Bluetooth clignote.',
          tip:{ic:'horloge',t:'60 secondes chrono',s:'Sans téléphone trouvé en 60 s, l’AudioLink quitte ce mode. Réappuyez mix + micro.'}},
        {scene:'pair',h:'Connecter le téléphone',p:'Activez le <b>Bluetooth</b> du téléphone, lancez la recherche et choisissez <b>MED-EL AudioLink</b>. Si un code est demandé, tapez <b>0000</b>.',video:V('w_RLONOLIKE','Voir la vidéo : appairer un téléphone'),
          ecrans:[{e:'audiolinkAbsent',legende:'Si AudioKey affiche ceci : l’AudioLink n’est pas encore jumelé'}],
          q:{t:'Le symbole Bluetooth de l’AudioLink reste allumé sans clignoter ?',ok:'Connecté ! L’appli AudioKey peut maintenant passer par l’AudioLink.',ko:'Les 60 secondes sont peut-être passées : réappuyez mix + micro 2 s et recommencez. Dans AudioKey, l’écran « Aucun AudioLink n’est jumelé » veut dire la même chose : refaites l’étape 3 puis touchez <b>Réessayer</b>.'}},
        {scene:'appel',h:'Téléphoner',p:'Accrochez l’AudioLink <b>près de votre bouche</b> (clip ou cordon). Appel entrant : <b>un appui</b> sur le bouton principal pour décrocher, un autre pour raccrocher. Pour refuser : <b>maintenez 2 secondes</b>.',
          tip:{ic:'phone',t:'Tout clignote ensemble ?',s:'Les symboles Bluetooth et de connexion clignotent ensemble : c’est un appel entrant.'},video:V('24eQIiyKOUs','Voir la vidéo : téléphoner'),
          q:{t:'Petit jeu : pour refuser un appel, je…',oui:'Maintiens 2 s',non:'Appuie une fois',ok:'Exact !',ko:'Non : un appui sert à décrocher ou à raccrocher. Pour refuser, maintenez 2 secondes.'}},
        {scene:'tv',geste:'cable-station',h:'La TV et la musique',p:'Reliez la station d’accueil à la TV avec les câbles fournis : <b>câble audio</b> pour écouter seul, <b>câble RCA</b> pour écouter avec d’autres. Réglez la prise de la TV en <b>sortie</b>, puis allumez la TV.',
          p2:'Musique : branchez un appareil à prise casque sur l’AudioLink ou sur la station, puis lancez la lecture.',
          tip:{ic:'music',t:'Sans fil',s:'Des applis comme Audio2Ear diffusent aussi la musique du téléphone.'},video:V('fquzlgrEQnc','Voir la vidéo : regarder la TV'),
          pro:'Selon le téléviseur, d’autres câbles peuvent être nécessaires (vidéo MED-EL).'},
        {scene:'micro',geste:'audiolink-station',h:'Le micro à distance',p:'Appuyez sur la touche <b>micro</b> : elle s’allume, l’AudioLink capte la voix autour de lui. Posez-le sur la station pour un groupe, ou clipsez-le sur la personne qui vous parle.',video:V('O61qYt9wWAc','Voir la vidéo : micro à distance'),
          q:{t:'La touche micro est allumée ?',ok:'Le micro à distance fonctionne.',ko:'Vérifiez que l’AudioLink est bien appairé au processeur (étape 2).'},
          pro:'AudioKey → '+K('Options de connectivité')+' → AudioLink : cochez la case pour entendre le mélange AudioLink + micros du processeur, décochez pour l’AudioLink seul. Touche <b>mix</b> allumée = mélange.'}
      ]; },
      done:{h:'Tout est prêt',p:'Votre AudioLink est appairé : téléphone, TV, musique et micro à distance.'}},
    audiolinkxt:{type:'steps',crumb:'AudioLink XT',objet3d:'audiolinkxt',trail:'AudioLink XT',title:'AudioLink XT',
      notice:(st)=>avecNotePro(st,'<b>Sonnet 3</b> : en direct. <b>Sonnet 1 et 2</b> : seulement avec un cover AudioStream. <b>Rondo 3</b> : seulement avec l’adaptateur AudioStream.'),
      steps:(st,c)=>{ const k=st.appareil, s12=k==='s1'||k==='s2', r3=k==='r3', s3=k==='s3';
        const prep={s3:'Éteignez le Sonnet 3.',s12:'Faites glisser le <b>cover AudioStream</b> hors du processeur : il s’éteint.',r3:'Branchez l’<b>adaptateur AudioStream</b> sur le Rondo 3, puis éteignez le Rondo 3.'};
        const connu=s3||s12||r3;
        return [
        {scene:'off',h:'Préparer le processeur',p:connu?prep[s3?'s3':s12?'s12':'r3']:'Selon votre processeur :',
          branches:connu?[]:[br('Sonnet 3',prep.s3),br('Sonnet 1 ou 2',prep.s12),br('Rondo 3',prep.r3)]},
        {scene:'audiolink',h:'Allumer l’AudioLink XT',p:'Appuyez environ <b>2 secondes</b> sur le bouton principal. Seul le voyant d’état doit être allumé.',video:V('WuKWgdfxL6s','Voir la vidéo : allumer l’AudioLink XT')},
        {scene:'audiolink-bt',h:'Mode appairage',p:'Appuyez <b>ensemble 2 secondes</b> sur les touches <b>télécoil</b> et <b>micro</b>. Les symboles bleus gauche et droite clignotent vite.',
          tip:{ic:'horloge',t:'60 secondes chrono',s:'L’AudioLink XT reste environ 60 secondes en mode appairage.'}},
        {scene:'dock-blink',geste:'proc-xt',h:'Approcher et allumer',p:'Posez le processeur près de l’AudioLink XT et allumez-le'+(s12?' en remettant le cover AudioStream':'')+'. Le symbole du côté trouvé arrête de clignoter.',
          p2:'Deux processeurs ? Recommencez avec le second. Pour quitter le mode appairage, appuyez sur une des trois touches du haut.',
          video:V(s12?'cJCltlddM_Y':r3?'YC1nb7XwUfw':'HZbbUCjaXb8','Voir la vidéo : appairer l’AudioLink XT'),
          q:{t:'Le symbole de votre côté a arrêté de clignoter ?',ok:'Appairé, bravo !',ko:'Recommencez à l’étape 3. Toujours rien ? Effacez les anciens appairages : mode appairage (télécoil + micro 2 s), puis <b>volume +</b> et <b>volume −</b> ensemble.'},
          pro:'Réinitialisation usine (vidéo MED-EL) : bouton principal + volume + + micro ensemble, relâcher quand les touches s’allument.'},
        {scene:'micro',h:'À vous de jouer !',p:'<b>TV</b> : reliez la station d’accueil à la TV (câble audio pour vous seul, RCA pour écouter à plusieurs), prise TV réglée en <b>sortie</b>.',
          p2:'<b>Micro à distance</b> : appuyez sur la touche micro, elle s’allume. Station pour un groupe, clip pour une conversation à deux. Réappuyez pour arrêter.',
          branches:s3?[br('Une aide auditive de l’autre côté ?','Coupez le Bluetooth du téléphone. Mettez l’AudioLink XT en appairage (télécoil + micro 2 s), posez Sonnet 3 et aide auditive à côté et allumez-les. <a href="https://www.youtube.com/watch?v=S8XaskywIcI" target="_blank" rel="noopener">Vidéo</a>')]:[],
          video:V('ABR6r3XMCQM','Voir la vidéo : micro à distance'),
          q:{t:'Petit jeu : le voyant d’état est orange et fixe. Ça veut dire…',oui:'Il charge',non:'Il est en panne',ok:'Exact ! Orange fixe = en charge, vert fixe = chargé.',ko:'Pas de panique : orange fixe veut dire qu’il est en charge. Vert fixe = chargé.'},
          pro:'AudioKey → '+K('Options de connectivité')+' → AudioLink XT → '+K('Configurer')+' ; mode configuration : volume + et bouton principal 2 s. Réglages : bip, arrêt du streaming après X minutes de silence.'}
      ]; },
      done:{h:'Connexion réussie',p:'Votre AudioLink XT est appairé à votre processeur.'}},
    tele_s3:{type:'steps',crumb:'Télévision',objet3d:'audiolinkxt',trail:'Télévision',title:'Sonnet 3 · Télévision',
      notice:(st)=>avecNotePro(st,'Il faut l’<b>AudioLink XT</b> et sa <b>station d’accueil</b>.'),
      steps:(st)=>gestes('sonnet3-tv',st,{ 'xt-allumer':{video:V('WuKWgdfxL6s','Voir la vidéo : allumer l’AudioLink XT')}, 'xt-appairer':{video:V('HZbbUCjaXb8','Voir la vidéo : appairer l’AudioLink XT')},
        'tv-allumer':{video:V('S_cHutMOkOc','Voir la vidéo : regarder la télévision')} }),
      done:{h:'La télévision est reliée',p:'La prochaine fois, posez l’AudioLink XT allumé dans sa station et allumez la télévision.'}},
    aide_s3:{type:'steps',crumb:'Aide auditive',objet3d:'audiolinkxt',trail:'Aide auditive',title:'Sonnet 3 · Aide auditive',
      notice:(st)=>avecNotePro(st,'Il faut l’<b>AudioLink XT</b> et une aide auditive <b>compatible ASHA</b>, Starkey par exemple. Un doute ? Demandez à votre audioprothésiste.'),
      steps:(st)=>gestes('sonnet3-aide',st,{ 'xt-allumer':{video:V('WuKWgdfxL6s','Voir la vidéo : allumer l’AudioLink XT')}, 'xt-appairer':{video:V('S8XaskywIcI','Voir la vidéo : SONNET 3 et aide auditive')}, 'xt-micro':{video:V('ABR6r3XMCQM','Voir la vidéo : micro à distance')} }),
      done:{h:'Vos deux côtés sont reliés',p:'Pour la télévision, reprenez le guide « Écouter la télévision » : l’appairage est déjà fait.'}},
    mixte_s2:{type:'steps',crumb:'Sonnet 3 et Sonnet 2',objet3d:'audiolinkxt',trail:'Sonnet 3 et Sonnet 2',title:'Sonnet 3 d’un côté, Sonnet 2 de l’autre',
      notice:(st)=>avecNotePro(st,'Il faut l’<b>AudioLink XT</b>, et un <b>AudioStream</b> sur le Sonnet 2. Sans lui, le Sonnet 2 ne peut pas communiquer avec l’AudioLink XT.'),
      steps:(st)=>gestes('sonnet3-mixte-sonnet2',st,{ 'xt-allumer':{video:V('WuKWgdfxL6s','Voir la vidéo : allumer l’AudioLink XT')}, 'xt-appairer':{video:V('cJCltlddM_Y','Voir la vidéo : appairer l’AudioLink XT')} }),
      done:{h:'Vos deux côtés sont reliés',p:'Télévision, micro FM, boucle magnétique : l’appairage est déjà fait.'}},
    mixte_r3:{type:'steps',crumb:'Sonnet 3 et Rondo 3',objet3d:'audiolinkxt',trail:'Sonnet 3 et Rondo 3',title:'Sonnet 3 d’un côté, Rondo 3 de l’autre',
      notice:(st)=>avecNotePro(st,'Il faut l’<b>AudioLink XT</b>, et l’<b>adaptateur AudioStream</b> sur le Rondo 3. Sans lui, le Rondo 3 ne peut pas communiquer avec l’AudioLink XT.'),
      steps:(st)=>gestes('sonnet3-mixte-rondo3',st,{ 'xt-allumer':{video:V('WuKWgdfxL6s','Voir la vidéo : allumer l’AudioLink XT')}, 'xt-appairer':{video:V('YC1nb7XwUfw','Voir la vidéo : appairer l’AudioLink XT')} }),
      done:{h:'Vos deux côtés sont reliés',p:'Télévision, micro FM, boucle magnétique : l’appairage est déjà fait.'}},
    fm_s3:{type:'steps',crumb:'Récepteur FM',objet3d:'audiolinkxt',trail:'Récepteur FM',title:'Sonnet 3 · Récepteur FM',
      notice:(st)=>avecNotePro(st,'Il faut l’<b>AudioLink XT</b>, son <b>adaptateur FM</b> et votre <b>récepteur FM</b>. Un doute sur la compatibilité ? Contactez-nous.'),
      steps:(st)=>gestes('sonnet3-fm',st,{ 'xt-allumer':{video:V('WuKWgdfxL6s','Voir la vidéo : allumer l’AudioLink XT')} }),
      done:{h:'Le micro FM est relié',p:'Pour arrêter, débranchez l’adaptateur FM et refermez le petit cache.'}},
    boucle_s3:{type:'steps',crumb:'Boucle magnétique',objet3d:'audiolinkxt',trail:'Boucle magnétique',title:'Sonnet 3 · Boucle magnétique',
      notice:(st)=>avecNotePro(st,'Il faut l’<b>AudioLink XT</b> et un lieu équipé d’une <b>boucle magnétique</b>.'),
      steps:(st)=>gestes('sonnet3-boucle',st,{ 'xt-allumer':{video:V('WuKWgdfxL6s','Voir la vidéo : allumer l’AudioLink XT')} }),
      done:{h:'Vous captez la boucle',p:'En partant, touchez de nouveau la touche oreille.'}},
    aide_tel_s3:{type:'steps',crumb:'Aide auditive et téléphone',trail:'Aide auditive et téléphone',title:'Sonnet 3, aide auditive et téléphone',platform:true,
      notice:(st)=>avecNotePro(st,'Un <b>SONNET 3</b> d’un côté, une <b>aide auditive compatible</b> de l’autre, Starkey par exemple.'),
      stepsAndroid:(st)=>gestes('sonnet3-aide-android',st,{ balayer:{tip:memeTel(2,8)} }),
      stepsApple:(st)=>gestes('sonnet3-aide-iphone',st,{ 'ios-reglages':{tip:memeTel(2,15)} }),
      done:{h:'Le téléphone est relié des deux côtés',p:'Le son du téléphone arrive dans le SONNET 3 et dans l’aide auditive.'}},
    finetuner:{type:'steps',crumb:'FineTuner Echo',objet3d:'finetuner',trail:'FineTuner',title:'FineTuner Echo',
      steps:[
        {scene:'remote',h:'Réinitialiser la télécommande',p:'Maintenez ensemble <b>Volume +</b>, <b>Volume −</b> et la <b>demi-lune</b> de la colonne gauche. Une lumière verte doit s’allumer puis s’éteindre seule.'},
        {scene:'off',h:'Éteindre le processeur',p:'Retirez le capuchon si c’est un <b>Sonnet</b>, ou appuyez au centre si c’est un <b>Rondo 3</b>.'},
        {scene:'remote',geste:'coil-finetuner',h:'Poser sur la télécommande',p:'Posez l’antenne du processeur sur la télécommande (Sonnet), ou déposez le Rondo 3 <b>sous l’écran</b>, puis allumez-le.'},
        {scene:'remote-ok',h:'Vérifier la validation',p:'Une flèche de validation apparaît à l’écran.',fb:{ok:'La flèche « validé » est affichée — c’est bon !',retry:'Sinon, retirez la pile de la télécommande et recommencez.'}}
      ],
      done:{h:'Télécommande appairée',p:'Votre FineTuner Echo est prêt à piloter votre processeur.'}},
    opt2:{type:'steps',crumb:'Application AudioKey',trail:'AudioKey',title:'Application AudioKey',platform:true,
      stepsAndroid:[
        {scene:'phone-bt',h:'Activer localisation & Bluetooth',p:'Sur Android, assurez-vous que la <b>géolocalisation</b> et le <b>Bluetooth</b> sont activés avant d’aller plus loin.'},
        {scene:'phone-app',h:'Ouvrir et se connecter',p:'Ouvrez l’application AudioKey et connectez-vous.'},
        {scene:'phone-app',h:'Ajouter un audio processeur',p:'Dans le <b>Profil d’utilisateur</b>, touchez le bouton rouge <b>Ajouter un audio processeur</b>.',
          ecrans:[{e:'profil',tap:[50,61],legende:'Touchez Ajouter un audio processeur'}]},
        {scene:'success',h:'Choisir le type de connexion',p:'Choisissez <b>AudioLink</b> si vous passez par votre AudioLink, ou <b>Directe</b> (Bluetooth basse consommation) pour vous connecter sans boîtier. Touchez <b>Suivant</b> et suivez les instructions.',
          p2:'Refaites la même chose avec votre second processeur si vous en avez un.',
          ecrans:[{e:'type',tap:[83,57.3],legende:'Directe : sans boîtier'},{e:'type',tap:[69,88],legende:'Puis Suivant'}],
          tip:{ic:'sliders',t:'Ce que permet AudioKey',s:'Naviguer dans vos réglages, régler le volume et la sensibilité.'}}
      ],
      stepsApple:[
        {scene:'phone-app',h:'Autoriser la position',p:'<b>Réglages</b> → <b>Applications</b> → <b>AudioKey</b> → <b>Position</b>, cochez <b>« Toujours »</b>. Activez ensuite le <b>Bluetooth</b>.'},
        {scene:'phone-app',h:'Ouvrir et se connecter',p:'Ouvrez l’application AudioKey et connectez-vous.'},
        {scene:'phone-app',h:'Ajouter un audio processeur',p:'Dans le <b>Profil d’utilisateur</b>, touchez le bouton rouge <b>Ajouter un audio processeur</b>.',
          ecrans:[{e:'profil',tap:[50,61],legende:'Touchez Ajouter un audio processeur'}]},
        {scene:'success',h:'Choisir le type de connexion',p:'Choisissez <b>AudioLink</b> si vous passez par votre AudioLink, ou <b>Directe</b> (Bluetooth basse consommation) pour vous connecter sans boîtier. Touchez <b>Suivant</b> et suivez les instructions.',
          p2:'Refaites la même chose avec votre second processeur si vous en avez un.',
          ecrans:[{e:'type',tap:[83,57.3],legende:'Directe : sans boîtier'},{e:'type',tap:[69,88],legende:'Puis Suivant'}],
          tip:{ic:'sliders',t:'Ce que permet AudioKey',s:'Naviguer dans vos réglages, régler le volume et la sensibilité.'}}
      ],
      done:{h:'AudioKey est prête',p:'Vous pouvez piloter vos processeurs depuis votre téléphone.'}},
    opt3:{type:'menu',crumb:'Connexion du processeur',trail:'Option 3',eyebrow:'Option 3',title:'Quel <em style="font-style:italic;color:var(--accent)">processeur</em> ?',lede:'Le choix dépend de votre modèle.',
      options:[
        {to:'sonnet3',n:'1',title:'Sonnet 3',sub:'Bluetooth intégré'},
        {to:'p_legacy',n:'2',title:'Sonnet 1·2 · Rondo 3',sub:'Via AudioStream'}
      ],
      help:{label:'Comment reconnaître mon processeur ?',items:[
        {tag:'S3',name:'Sonnet 3',desc:'Bluetooth intégré : il se connecte directement au téléphone, sans accessoire.'},
        {tag:'1·2',name:'Sonnet 1·2 / Rondo 3',desc:'Pas de Bluetooth intégré : nécessite la clé AudioStream insérée dans le processeur.'}
      ]}},
    sonnet3:{type:'steps',crumb:'Sonnet 3',trail:'Sonnet 3',title:'Sonnet 3',platform:true,
      notice:(st)=>avecNotePro(st,''),
      stepsAndroid:(st)=>s3Android(st),
      stepsApple:(st)=>s3Apple(st),
      done:{h:'Sonnet 3 connecté',p:'Votre processeur reçoit le son de votre téléphone.'}},
    mixte:{type:'steps',crumb:'Sonnet 3 + AudioStream',trail:'Mixte',title:'Sonnet 3 d’un côté, AudioStream de l’autre',
      notice:(st)=>avecNotePro(st,'Pour qui porte un <b>Sonnet 3</b> d’un côté et un <b>Sonnet, Sonnet 2 ou Rondo 3</b> avec AudioStream de l’autre : le son arrive des deux côtés.'),
      steps:[
        {scene:'off',h:'Tout éteindre',p:'Éteignez le Sonnet 3 et l’AudioStream. Ils ne doivent être connectés à <b>aucun</b> appareil.',p2:'Activez le <b>Bluetooth</b> du téléphone et ouvrez la <b>dernière version</b> d’AudioKey.',video:V('Ii2Wxo-Pt40','Voir la vidéo officielle MED-EL')},
        {scene:'phone-app',h:'Choisir le Sonnet 3',p:'Dans AudioKey : '+K('Options de connectivité')+' → '+K('SONNET 3')+' → '+K('Configurer')+', puis '+K('Suivant')+'.',
          ecrans:[{e:'options',tap:[50,59.6],legende:'Options de connectivité → SONNET 3'},{e:'sonnet3',tap:[50,51],legende:'Touchez Configurer'}]},
        {scene:'on',h:'Allumer le Sonnet 3',p:'Faites glisser le couvercle du compartiment à piles sur le Sonnet 3 pour l’allumer, posez-le <b>à côté du téléphone</b> et touchez '+K('Suivant')+'.'},
        {scene:'as-cover',h:'Brancher l’AudioStream',p:'Mettez le cover ou l’adaptateur AudioStream sur l’<b>autre</b> processeur, posez-le à côté du téléphone et touchez '+K('Configurer')+'.'},
        {scene:'pair',h:'Jumeler',p:'Si l’écran '+K('Demande de jumelage Bluetooth','Bluetooth pairing request')+' apparaît, touchez '+K('Jumeler','Pair')+'.',
          q:{t:'Lancez une chanson : elle arrive dans les deux oreilles ?',ok:'Stéréo des deux côtés, bravo !',ko:'Reprenez à l’étape 1 en vérifiant que rien n’est déjà connecté. Sinon, demandez l’aide d’un technicien.'},
          pro:'La vidéo dit seulement « dernière version d’AudioKey » (sans numéro).'}
      ],
      done:{h:'Les deux côtés sont connectés',p:'Le son du téléphone arrive au Sonnet 3 et à l’AudioStream.'}},
    p_legacy:{type:'menu',crumb:'Sonnet 1·2 · Rondo 3',trail:'AudioStream',eyebrow:'AudioStream',title:'Quel <em style="font-style:italic;color:var(--accent)">modèle</em> ?',lede:'La connexion se fait via l’accessoire AudioStream.',
      options:[
        {to:'sonnet12',n:'1',title:'Sonnet 1 et 2',sub:'Cover AudioStream'},
        {to:'rondo3',n:'2',title:'Rondo 3',sub:'Adaptateur AudioStream'}
      ]},
    sonnet12:{type:'steps',crumb:'Sonnet 1 et 2',objet3d:'audiostream',trail:'Sonnet 1·2',title:'Sonnet 1 & 2 · AudioStream',platform:true,
      notice:(st)=>avecNotePro(st,''),
      stepsAndroid:(st)=>asSteps(false,false,st), stepsApple:(st)=>asSteps(false,true,st),
      done:{h:'Sonnet connecté',p:'AudioStream se reconnectera tout seul dès qu’il sera allumé et le Bluetooth actif.'}},
    rondo3:{type:'steps',crumb:'Rondo 3',objet3d:'audiostream-adapter',trail:'Rondo 3',title:'Rondo 3 · AudioStream',platform:true,
      notice:(st)=>avecNotePro(st,''),
      stepsAndroid:(st)=>asSteps(true,false,st), stepsApple:(st)=>asSteps(true,true,st),
      done:{h:'Rondo 3 connecté',p:'L’adaptateur se reconnectera tout seul dès qu’il sera branché et le Bluetooth actif.'}},
    // ---------- CONNECTIVITE-FIN ----------
    // Arbre d'auto-diagnostic : source/donnees/arbre-diagnostic.json, converti à la construction.
    //@arbre

    help:{type:'form',crumb:'Demande d’aide',trail:'Aide',title:'Demander l’aide d’un <em style="font-style:italic;color:var(--accent)">technicien</em>',lede:'Remplissez ce formulaire : il prépare un mail ou un SMS pour le SAV de MED-EL France, que vous pourrez relire avant l’envoi. Vos coordonnées ne sont pas enregistrées.'}
    };
  })();
