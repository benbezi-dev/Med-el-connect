  // ---------- gestes animés en 3D (connectivité) ----------
  // Un objet fixe, un objet mobile qui va de `de` à `a` (unités de scène ; `taille` =
  // plus grande dimension). Positions réglées à l'œil sur les modèles Tripo.
  GESTES = {
    'coil-audiolink':   {fixe:{k:'audiolink',taille:1.6}, mobile:{k:'dl-coil',taille:0.62, de:[1.05,0.75,0.7], a:[0,0.05,0.3]}, legende:'Posez l’antenne au centre du clavier'},
    'coil-finetuner':   {fixe:{k:'finetuner',taille:1.7}, mobile:{k:'dl-coil',taille:0.62, de:[1.05,0.8,0.7], a:[0,0.3,0.3]}, legende:'Posez l’antenne sur la télécommande'},
    'proc-xt':          {fixe:{k:'audiolinkxt',taille:1.5, pos:[-0.45,0,0]}, mobile:{k:'sonnet2-audiostream',taille:1.0, de:[1.5,0.3,0.3], a:[0.55,0,0.2]}, legende:'Approchez le processeur de l’AudioLink XT'},
    'cover-cadre':      {fixe:{k:'cadre-pile',taille:0.95, pos:[0,0.3,0]}, mobile:{k:'audiostream',taille:1.05, rot:[0,Math.PI/2,0], de:[0,-1.0,0.3], a:[0,0.28,0.3]}, legende:'Faites glisser le cover jusqu’au bout'},
    'audiolink-station':{fixe:{k:'station-accueil',taille:1.1, pos:[0,-0.6,0]}, mobile:{k:'audiolink',taille:1.0, de:[0,1.25,0.2], a:[0,0.15,0.2]}, legende:'Posez l’AudioLink dans sa station'},
    'cable-station':    {fixe:{k:'station-accueil',taille:1.0, pos:[0.55,0,0]}, mobile:{k:'cable-cinch',taille:0.95, de:[-1.5,0,0.4], a:[0.1,-0.05,0.4]}, legende:'Reliez la station à la TV avec le câble'},
  };
  troisD(){
    if(!this._3d){ const T='https://cdn.jsdelivr.net/npm/three@0.160.0';
      this._3d=Promise.all([import(T+'/+esm'), import(T+'/examples/jsm/loaders/GLTFLoader.js/+esm'), import(T+'/examples/jsm/loaders/DRACOLoader.js/+esm')])
        .then(([THREE,{GLTFLoader},{DRACOLoader}])=>({THREE, cache:{},
          l:new GLTFLoader().setDRACOLoader(new DRACOLoader().setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/'))})); }
    return this._3d;
  }
  // Modèle chargé une fois, cloné, centré, mis à l'échelle et redressé comme dans la visionneuse.
  glbNormalise(k, taille, rotForcee){
    return this.troisD().then(({THREE,l,cache})=>{ const e=this.MODELES3D[k], url=e.url||e;
      cache[url]=cache[url]||new Promise((ok,ko)=>l.load(url,g=>ok(g.scene),undefined,ko));
      return cache[url].then(src=>{ const m=src.clone(true), box=new THREE.Box3().setFromObject(m);
        const s=box.getSize(new THREE.Vector3()), c=box.getCenter(new THREE.Vector3()); m.position.sub(c);
        const w=new THREE.Group(); w.add(m); w.scale.setScalar(taille/Math.max(s.x,s.y,s.z));
        const r=rotForcee||e.rot||[0,0,0]; w.rotation.order='ZXY'; w.rotation.set(r[0],r[1],r[2]);
        const g=new THREE.Group(); g.add(w); return g; }); });
  }
  gesteEl(nom){
    this._gesteRefs=this._gesteRefs||{};
    const ref=this._gesteRefs[nom]=this._gesteRefs[nom]||(el=>this.monterGeste(el,nom));
    return React.createElement('div',{key:'geste-'+nom, ref, style:{height:'210px',margin:'-6px -6px 18px',borderRadius:'14px',position:'relative',overflow:'hidden',
      background:'linear-gradient(160deg,#FBF8F8,#F1ECEC)',border:'1px solid var(--line)'}});
  }
  detruireGeste(){ const v=this._geste; if(!v) return; v.mort=true; cancelAnimationFrame(v.raf);
    if(v.ro) v.ro.disconnect(); if(v.r){ v.r.dispose(); v.r.forceContextLoss(); } this._geste=null; }
  monterGeste(hote, nom){
    if(!hote){ if(this._geste && this._geste.nom===nom) this.detruireGeste(); return; }
    if(this._geste && this._geste.hote===hote) return;
    this.detruireGeste();
    const G=this.GESTES[nom], v={hote,nom,mort:false,raf:0}; this._geste=v; window.__geste=v;
    hote.innerHTML='<div style="height:100%;display:flex;align-items:center;justify-content:center;color:var(--ink-soft);font-size:13px;font-weight:600">Chargement de l’animation…</div>';
    Promise.all([this.troisD(), this.glbNormalise(G.fixe.k,G.fixe.taille,G.fixe.rot), this.glbNormalise(G.mobile.k,G.mobile.taille,G.mobile.rot)])
    .then(([{THREE},fixe,mob])=>{ if(v.mort) return;
      const r=new THREE.WebGLRenderer({antialias:true,alpha:true}); v.r=r;
      r.setPixelRatio(Math.min(devicePixelRatio||1,1.75)); r.outputColorSpace=THREE.SRGBColorSpace; r.toneMapping=THREE.ACESFilmicToneMapping;
      const sc=new THREE.Scene(), cam=new THREE.PerspectiveCamera(30,1,0.01,100); cam.position.set(0,0.35,5.2); cam.lookAt(0,0,0);
      sc.add(new THREE.HemisphereLight(0xffffff,0xd8d0d0,1.7));
      const d1=new THREE.DirectionalLight(0xffffff,2.3); d1.position.set(2,3,4); sc.add(d1);
      const monde=new THREE.Group(); sc.add(monde);
      fixe.position.set(...(G.fixe.pos||[0,0,0])); monde.add(fixe); monde.add(mob); v.fixe=fixe; v.mob=mob;
      const de=new THREE.Vector3(...G.mobile.de), a=new THREE.Vector3(...G.mobile.a);
      const anneau=new THREE.Mesh(new THREE.RingGeometry(0.16,0.21,48), new THREE.MeshBasicMaterial({color:0xE2001A,transparent:true,side:THREE.DoubleSide,depthTest:false}));
      anneau.position.copy(a); anneau.renderOrder=9; monde.add(anneau);
      hote.innerHTML=''; r.domElement.style.cssText='width:100%;height:100%;display:block'; hote.appendChild(r.domElement);
      const leg=document.createElement('div'); leg.textContent=G.legende;
      leg.style.cssText='position:absolute;left:10px;bottom:9px;background:rgba(255,255,255,.92);border-radius:99px;padding:5px 11px;font-size:12px;font-weight:700;color:var(--ink)';
      hote.appendChild(leg);
      const dim=()=>{ const b=hote.getBoundingClientRect(); if(!b.width) return; r.setSize(b.width,b.height,false); cam.aspect=b.width/b.height; cam.updateProjectionMatrix(); };
      dim(); if(window.ResizeObserver){ v.ro=new ResizeObserver(dim); v.ro.observe(hote); }
      const lent=matchMedia('(prefers-reduced-motion:reduce)').matches, t0=performance.now();
      const doux=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
      // 3,2 s : attente, déplacement, « clic » (l'anneau s'élargit et s'efface), recommence.
      const boucle=(now)=>{ if(v.mort) return;
        const u=(lent||v.figer)?0.99:((now-t0)/3200)%1, k=u<.2?0:u<.65?doux((u-.2)/.45):1;
        mob.position.lerpVectors(de,a,k);
        if(k<1){ anneau.scale.setScalar(1); anneau.material.opacity=0.35+0.25*Math.sin(now/180); }
        else { const f=(u-.65)/.35; anneau.scale.setScalar(1+f*0.9); anneau.material.opacity=0.9*(1-f); }
        monde.rotation.y=lent?0:0.22*Math.sin(now/2600);
        r.render(sc,cam); v.raf=requestAnimationFrame(boucle); };
      v.raf=requestAnimationFrame(boucle);
    }).catch(err=>{ console.error('geste:',err); if(!v.mort) hote.innerHTML='<div style="height:100%;display:flex;align-items:center;justify-content:center;color:var(--ink-soft);font-size:13px">Animation indisponible sur cet appareil.</div>'; });
  }
  vueEchec(v){ if(v.mort) return;
    v.hote.innerHTML='<div style="height:100%;display:flex;align-items:center;justify-content:center;text-align:center;padding:20px;color:var(--ink-soft);font-size:13px;font-weight:600">Vue 3D indisponible sur cet appareil — voyez l’onglet Photo.</div>'; }

  curKey(){ return this.state.stack[this.state.stack.length-1]||'home'; }
  node(){ return this.resoudre(this.DATA[this.curKey()]); }

  // Un nœud peut porter des fonctions à la place de ses valeurs : elles reçoivent
  // l'état et renvoient le contenu à afficher (options filtrées, titre, notice…).
  resoudre(d){
    if(!d) return d;
    const out={}; let change=false;
    for(const champ of ['options','title','lede','notice','steps','stepsAndroid','stepsApple','help','crumb']){
      if(typeof d[champ]==='function'){ out[champ]=d[champ](this.state,this); change=true; }
    }
    return change ? {...d,...out} : d;
  }
  activeSteps(node){ return node.platform ? (this.state.platform==='Apple'?node.stepsApple:node.stepsAndroid) : node.steps; }
  pkey(key){ return key+'__'+this.state.platform; }
  doneArr(key){ return this.state.progress[this.pkey(key)]||[]; }
  isDoneNow(){ const n=this.node(); if(!n||n.type!=='steps') return false; return this.state.stepIndex>=this.activeSteps(n).length; }

  toggleConfirm=()=>this.setState(s=>{
    const k=this.pkey(this.curKey()); const arr=new Set(s.progress[k]||[]);
    if(arr.has(s.stepIndex)) arr.delete(s.stepIndex); else arr.add(s.stepIndex);
    return {progress:{...s.progress,[k]:[...arr]}};
  });
  next=()=>this.setState(s=>{
    const k=this.pkey(this.curKey()); const arr=new Set(s.progress[k]||[]); arr.add(s.stepIndex);
    return {progress:{...s.progress,[k]:[...arr]}, stepIndex:s.stepIndex+1, dir:1, nav:s.nav+1};
  });
  prev=()=>{ if(this.state.stepIndex>0) this.setState(s=>({stepIndex:s.stepIndex-1,dir:-1,nav:s.nav+1})); else this.back(); };
  jumpStep=(i)=>this.setState(s=>({stepIndex:i,dir:i<s.stepIndex?-1:1,nav:s.nav+1}));
  restart=()=>this.setState(s=>{ const k=this.pkey(this.curKey()); const p={...s.progress}; delete p[k]; const q=Object.fromEntries(Object.entries(s.quiz).filter(([x])=>!x.startsWith(k+'#'))); return {quiz:q,progress:p,stepIndex:0,dir:-1,nav:s.nav+1}; });

  fireConfetti(){
    if(matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const wrap=document.createElement('div');
    wrap.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:50;overflow:hidden';
    const cols=[this.theme().accent,'#1E9E5A','#2D7FF9','#C77800','#B30015'];
    for(let i=0;i<70;i++){ const p=document.createElement('i');
      p.style.cssText='position:absolute;top:-12px;width:9px;height:14px;border-radius:2px;animation:melFall linear forwards';
      p.style.left=Math.random()*100+'%'; p.style.background=cols[i%cols.length];
      p.style.animationDuration=(2+Math.random()*1.8)+'s'; p.style.animationDelay=(Math.random()*.4)+'s';
      p.style.transform='translateY(0) rotate('+(Math.random()*360)+'deg)'; wrap.appendChild(p); }
    document.body.appendChild(wrap); setTimeout(()=>wrap.remove(),4200);
  }

