  montrer3d=()=>this.setState({vue3d:true});
  montrerPhoto=()=>this.setState({vue3d:false});

  vueInitiale=()=>{ const v=this._vue3d; if(!v) return;
    if(v.glb){ if(v.ctl){ v.ctl.reset(); v.pivot.rotation.set(0,0,0); } v.auto=true; return; }
    v.rx=-0.38; v.ry=0.6; v.rz=0; v.zoom=1; v.auto=true; };

  // Catalogue « Accessoires en 3D » : modèles Tripo d'après les photos officielles.
  ACCESSOIRES = DONNEES.accessoires;
  // Orientation de départ de chaque modèle Tripo (radians, ordre ZXY), réglée à l'œil.
  // Les absents restent à [0,0,0] (déjà de face) : sonnet2-audiostream, chargeur, audiolinkxt.
  ROT3D = {
    'dl-coil':[Math.PI/2,0,-Math.PI/2],
    'aimant-rondo3':[Math.PI/2,0,0],
    'cadre-pile':[Math.PI/2,0,-Math.PI/2],
    'accu-standard':[Math.PI/2,0,0],
    'adaptateur-accu':[Math.PI/2,0,-Math.PI/2],
    'couvercle-micro':[Math.PI/2,0,-Math.PI/2],
    'couvercle-max':[Math.PI/2,0,-Math.PI/2],
    'audiostream-pack':[Math.PI/2,0,-Math.PI/2],
    'adaptateur-telecoil':[Math.PI/2,0,-Math.PI/2],
    'adaptateur-fm':[Math.PI/2,0,0],
    'tour-de-cou':[Math.PI/2,0,0],
    'station-accueil':[Math.PI/2,0,0],
    'batterie-audiolink':[Math.PI/2,0,-Math.PI/2],
    'clip-audiolink':[Math.PI/2,0,-Math.PI/2],
    'outil-ouverture':[Math.PI/2,0,-Math.PI/2],
    'cable-jack':[Math.PI/2,0,-Math.PI/2],
    'cable-cinch':[Math.PI/2,0,-Math.PI/2],
    'cable-adaptateur':[Math.PI/2,0,-Math.PI/2]
  };
  // ---------- modèles 3D (glb) ----------
  // Recréés d'après les visuels MED-EL (Tripo), allégés dans Blender, rangés
  // dans modeles/. Chargés à la demande : rien ne part tant que l'onglet 3D est fermé.
  MODELES3D = {
    ...Object.fromEntries(this.ACCESSOIRES.map(a=>[a.k,{url:'modeles/'+a.k+'.glb', rot:(this.ROT3D||{})[a.k]||[0,0,0]}])),
    audiolink:{url:'modeles/audiolink.glb', rot:[Math.PI/2,0,-Math.PI/2]},
    finetuner:{url:'modeles/finetuner.glb', rot:[Math.PI/2,0,-Math.PI/2]},
    audiostream:{url:'modeles/audiostream.glb', rot:[0.9,Math.PI/2,0.35]},
    'audiostream-adapter':{url:'modeles/audiostream-adapter.glb', rot:[0.75,0.5,0]},
    // SONNET et SONNET 2 ont les mêmes 13 repères (schéma « SONNET Handling Overview »).
    sonnet:{url:'modeles/sonnet.glb', rot:[0,0,0], pieces:'sonnet'},
    s1:{url:'modeles/sonnet.glb', rot:[0,0,0], pieces:'sonnet'},
    // SONNET 2 : le voyant est entre les deux microphones (indiqué par le SAV), pas derrière.
    s2:{url:'modeles/sonnet.glb', rot:[0,0,0], pieces:'sonnet', deplace:{r08_voyant_processeur:[-0.108,0.058,-0.054]}},
  };
  // Pièces touchables d'un modèle : clé = nom du nœud glb (voir outils/sonnet_pieces.py).
  // `vendu` : l'article se trouve sur la boutique MED-EL. Les prix n'y sont visibles
  // qu'une fois connecté : ils ne sont donc pas recopiés ici.
  BOUTIQUE = DONNEES.pieces.boutique;
  PIECES3D = { sonnet: {
    r01_antenne:{n:1, nom:'Antenne', role:'Se pose sur la tête, au-dessus de l’implant, et tient par un aimant. Elle transmet à l’implant, à travers la peau, le son traité par le processeur.', vendu:true},
    r02_voyant_antenne:{n:2, nom:'Voyant de l’antenne', role:'Petit voyant de l’antenne, à l’endroit où le câble s’y branche. Sa signification est détaillée dans le manuel du processeur.'},
    r03_cable:{n:3, nom:'Câble de l’antenne', role:'Relie le processeur à l’antenne. Un câble abîmé peut couper le son : il se remplace.', vendu:true},
    r04_boitier_pile:{n:4, nom:'Boîtier de pile', role:'Contient les piles ou l’accu rechargeable qui alimentent le processeur. C’est aussi là que se glisse le cover AudioStream.', vendu:true},
    r05_protection_micros:{n:5, nom:'Protection des microphones', role:'Couvre les microphones et les protège de la poussière et de l’humidité. Elle se change.', vendu:true},
    r06_unite_commande:{n:6, nom:'Unité de commande', role:'Le cœur du processeur : il capte le son, le traite et l’envoie à l’antenne.'},
    r07_microphones:{n:7, nom:'Microphones', role:'Captent les sons autour de vous.'},
    r08_voyant_processeur:{n:8, nom:'Voyant du processeur', role:'S’allume ou clignote pour indiquer l’état du processeur. Sur le Sonnet 2, il est sur le dessus, entre les deux microphones.'},
    r09_ergot_coude:{n:9, nom:'Ergot du coude', role:'Point où le coude se fixe sur le processeur.'},
    r12_coude_ci:{n:12, nom:'Coude CI', role:'Crochet qui maintient le processeur derrière l’oreille.', vendu:true},
    r13_entrees_air:{n:13, nom:'Entrées d’air', role:'Laissent passer l’air jusqu’au boîtier de pile : ne pas les boucher.'},
  } };
  // Zones de l'arbre d'auto-diagnostic -> pièces du SONNET en 3D (outils/sonnet_pieces.py).
  ZONES_PIECES = { sonnet: { battery:['r04_boitier_pile'], mic_cover:['r05_protection_micros'], microphones:['r07_microphones'],
    led:['r08_voyant_processeur'], coil:['r01_antenne'], coil_magnet:['r01_antenne'], antenna_zone:['r01_antenne'], body:['r06_unite_commande'] } };
  OBJETS3D = {
    ...Object.fromEntries(this.ACCESSOIRES.map(a=>[a.k,{nom:a.nom}])),
    audiolink:{nom:'AudioLink',img:'audiolink'}, audiolinkxt:{nom:'AudioLink XT',img:'audiolinkxt'},
    finetuner:{nom:'FineTuner Echo',img:'finetuner'}, audiostream:{nom:'AudioStream',img:'audiostream'},
    'audiostream-adapter':{nom:'Adaptateur AudioStream',img:'audiostream-rondo'} };
  // Ce que montre la vue : l'accessoire du parcours, sinon le processeur choisi.
  objet3d(node){
    const n=node||this.node();
    if(n && n.objet3d && this.OBJETS3D[n.objet3d]) return {cle:n.objet3d, ...this.OBJETS3D[n.objet3d]};
    const a=this.appareil(); return a ? {cle:this.state.appareil, nom:a.nom, img:a.img, reperes:a.reperes, legendePhoto:a.legendePhoto} : null;
  }
  // Les écrans de diagnostic surlignent une pièce : seule la vue maison sait le faire.
  urlGlb(node){ const n=node||this.node(), o=this.objet3d(n);
    const e=o && this.MODELES3D[o.cle]; if(!e) return null;
    const z=(n && n.zones)||[], zp=this.ZONES_PIECES[e.pieces];
    return !z.length || (zp && z.every(k=>zp[k])) ? (e.url||e) : null; }
  cleVue(node){ const o=this.objet3d(node); return (o?o.cle:'')+'|'+(this.urlGlb(node)||'maison'); }

  monterGlb(hote, url, voulu){
    hote.innerHTML='<div style="height:100%;display:flex;align-items:center;justify-content:center;color:var(--ink-soft);font-size:13px;font-weight:600">Chargement du modèle 3D…</div>';
    const v={hote, glb:true, voulu, raf:0, mort:false, auto:true, zones:(this.node()||{}).zones||[]}; this._vue3d=v; window.__vue3d=v;
    const rot=(this.MODELES3D[(this.objet3d()||{}).cle]||{}).rot||[0,0,0];
    const T='https://cdn.jsdelivr.net/npm/three@0.160.0';
    Promise.all([import(T+'/+esm'), import(T+'/examples/jsm/loaders/GLTFLoader.js/+esm'),
      import(T+'/examples/jsm/loaders/DRACOLoader.js/+esm'), import(T+'/examples/jsm/controls/TrackballControls.js/+esm')])
    .then(([THREE,{GLTFLoader},{DRACOLoader},{TrackballControls}])=>{
      if(v.mort) return;
      const r=new THREE.WebGLRenderer({antialias:true, alpha:true});
      r.setPixelRatio(Math.min(devicePixelRatio||1,1.75));
      r.outputColorSpace=THREE.SRGBColorSpace; r.toneMapping=THREE.ACESFilmicToneMapping; r.toneMappingExposure=1.05;
      const sc=new THREE.Scene(), cam=new THREE.PerspectiveCamera(32,1,0.01,100); cam.position.set(0,0.35,3.3);
      sc.add(new THREE.HemisphereLight(0xffffff,0xd8d0d0,1.7));
      const d1=new THREE.DirectionalLight(0xffffff,2.3); d1.position.set(2,3,4); sc.add(d1);
      const d2=new THREE.DirectionalLight(0xffffff,0.9); d2.position.set(-3,-1,-3); sc.add(d2);
      const pivot=new THREE.Group(); sc.add(pivot);
      // Trackball : la rotation n'a pas d'axe privilégié, l'objet se tourne dans tous les sens.
      const ctl=new TrackballControls(cam, r.domElement);
      ctl.rotateSpeed=3.2; ctl.zoomSpeed=1.1; ctl.noPan=true; ctl.staticMoving=false; ctl.dynamicDampingFactor=0.12;
      ctl.minDistance=1.5; ctl.maxDistance=7;
      r.domElement.style.cssText='width:100%;height:100%;display:block;touch-action:none;cursor:grab';
      // La scène vit dans `zone` : la fiche des pièces peut ainsi se placer dessous.
      const zone=document.createElement('div'); zone.style.cssText='position:relative;width:100%;height:100%;min-height:0;flex:1';
      const dim=()=>{ const b=zone.getBoundingClientRect(); if(!b.width) return; r.setSize(b.width,b.height,false);
        cam.aspect=b.width/Math.max(1,b.height); cam.updateProjectionMatrix(); ctl.handleResize(); };
      v.stop=()=>{ v.auto=false; };
      r.domElement.addEventListener('pointerdown', v.stop); r.domElement.addEventListener('wheel', v.stop, {passive:true});
      Object.assign(v,{r,ctl,pivot});
      const draco=new DRACOLoader().setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');
      new GLTFLoader().setDRACOLoader(draco).load(url, g=>{
        if(v.mort) return;
        const m=g.scene, dep=(this.MODELES3D[(this.objet3d()||{}).cle]||{}).deplace||{};
        for(const k in dep){ const o=m.getObjectByName(k); if(o) o.position.add(new THREE.Vector3(...dep[k])); }
        const box=new THREE.Box3().setFromObject(m);
        const s=box.getSize(new THREE.Vector3()), c=box.getCenter(new THREE.Vector3());
        m.position.sub(c); const w=new THREE.Group(); w.scale.setScalar(1.85/Math.max(s.x,s.y,s.z)); w.add(m);
        // Tripo ne pose pas l'objet face à nous : `rot` le redresse (radians, ordre XYZ).
        w.rotation.order='ZXY'; w.rotation.set(rot[0],rot[1],rot[2]); pivot.add(w);
        hote.innerHTML=''; zone.appendChild(r.domElement); hote.appendChild(zone);
        const pieces=this.PIECES3D[(this.MODELES3D[(this.objet3d()||{}).cle]||{}).pieces];
        if(pieces) this.brancherPieces(v, THREE, cam, m, pieces);
        dim();
        if(window.ResizeObserver){ v.ro=new ResizeObserver(dim); v.ro.observe(zone); }
        const lent=matchMedia('(prefers-reduced-motion:reduce)').matches;
        let avant=performance.now();
        const boucle=(now=performance.now())=>{ if(v.mort) return; const dt=Math.min(0.05,(now-avant)/1000); avant=now; if(v.auto && !lent) pivot.rotation.y+=0.36*dt; if(v.tick && !lent) v.tick(performance.now()/1000);
          ctl.update(); r.render(sc,cam); v.raf=requestAnimationFrame(boucle); };
        boucle();
      }, undefined, err=>{ console.error('glb:', err); this.vueEchec(v); });
    }).catch(err=>{ console.error('three:', err); this.vueEchec(v); });
  }
  // Toucher une pièce l'allume et ouvre sa fiche. Un glissé fait tourner sans sélectionner.
  brancherPieces(v, THREE, cam, modele, pieces){
    const hote=v.hote; hote.style.height='400px'; hote.style.display='flex'; hote.style.flexDirection='column';
    const cles=Object.keys(pieces), groupes={};
    modele.traverse(o=>{ if(!o.isMesh) return; let n=o; while(n && !pieces[n.name]) n=n.parent;
      if(!n) return; o.material=o.material.clone(); o.userData.c0=o.material.color.clone(); (groupes[n.name]=groupes[n.name]||[]).push(o); o.userData.piece=n.name; });
    const fiche=document.createElement('div');
    fiche.style.cssText='flex-shrink:0;margin:0 8px 8px;min-height:64px;background:#fff;border:1px solid var(--line);border-radius:14px;padding:11px 13px;font-size:13.5px;line-height:1.45;color:var(--ink)';
    const vide='<b style="color:var(--accent)">Touchez une pièce</b> pour savoir ce que c’est et à quoi elle sert.';
    fiche.innerHTML=vide; hote.appendChild(fiche);
    const montrer=(cle)=>{
      v.choix=cle; v.tick=null;
      for(const k in groupes) for(const o of groupes[k]){ o.material.color.copy(o.userData.c0); o.material.emissive=new THREE.Color(k===cle?0xE2001A:0x000000); o.material.emissiveIntensity=k===cle?0.55:0; }
      if(!cle){ fiche.innerHTML=vide; return; }
      const p=pieces[cle];
      fiche.innerHTML='<div style="display:flex;gap:10px;align-items:flex-start"><span style="flex-shrink:0;width:26px;height:26px;border-radius:50%;background:var(--accent);color:#fff;font-weight:800;font-size:13px;display:flex;align-items:center;justify-content:center">'+p.n+'</span>'
        +'<div style="flex:1"><b style="font-size:15px">'+p.nom+'</b><div style="color:var(--ink-soft);margin-top:3px">'+p.role+'</div>'
        +(p.vendu ? '<div style="margin-top:8px;display:flex;gap:10px;align-items:center;flex-wrap:wrap"><a href="'+this.BOUTIQUE+'" target="_blank" rel="noopener" style="background:var(--accent);color:#fff;text-decoration:none;font-weight:700;padding:7px 12px;border-radius:10px">Boutique MED-EL</a><span style="font-size:12px;color:var(--ink-soft)">Prix affiché après connexion à votre compte myMED-EL.</span></div>'
                  : '<div style="margin-top:6px;font-size:12px;color:var(--ink-soft)">Partie du processeur : en cas de souci, demandez l’aide d’un technicien.</div>')
        +'</div><button aria-label="Fermer" style="border:0;background:none;font-size:18px;line-height:1;cursor:pointer;color:var(--ink-soft)">×</button></div>';
      fiche.querySelector('button').onclick=()=>montrer(null);
    };
    const ray=new THREE.Raycaster(), pt=new THREE.Vector2(); let x0=0,y0=0;
    v.r.domElement.addEventListener('pointerdown',e=>{ x0=e.clientX; y0=e.clientY; });
    v.r.domElement.addEventListener('pointerup',e=>{
      if(Math.hypot(e.clientX-x0,e.clientY-y0)>6) return;
      const b=v.r.domElement.getBoundingClientRect();
      pt.set((e.clientX-b.left)/b.width*2-1, -((e.clientY-b.top)/b.height)*2+1); ray.setFromCamera(pt,cam);
      const hit=ray.intersectObject(modele,true).find(h=>h.object.userData.piece);
      montrer(hit ? hit.object.userData.piece : null);
    });
    v.montrerPiece=montrer;
    // Écran de diagnostic : la zone concernée s'allume, sans fiche à ouvrir.
    const zp=this.ZONES_PIECES[(this.MODELES3D[(this.objet3d()||{}).cle]||{}).pieces]||{};
    v.surligner=(zones)=>{
      const cles=[...new Set((zones||[]).flatMap(z=>zp[z]||[]))];
      if(!cles.length){ if(!v.choix) montrer(null); return; }
      for(const k in groupes) for(const o of groupes[k]){ const on=cles.includes(k); o.material.emissive=new THREE.Color(on?0xE2001A:0x000000); o.material.emissiveIntensity=on?0.9:0; if(on) o.material.color.setHex(0xF2B8BF); }
      // Pulsation lente de la zone : l'œil la trouve tout de suite.
      v.tick=(tps)=>{ for(const k of cles) for(const o of groupes[k]||[]) o.material.emissiveIntensity=0.55+0.45*Math.sin(tps*4); };
      fiche.innerHTML='<b style="color:var(--accent)">En rouge :</b> '+cles.map(k=>pieces[k].nom).join(', ')+'. Touchez une autre pièce pour la découvrir.';
    };
    v.surligner(v.zones);
  }
