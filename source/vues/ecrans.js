  // ---------- view model ----------
  renderVals(){
    this._ensureBip();
    const s=this.state, key=this.curKey(), node=this.node(), t=this.theme();
    const showBack = s.stack.length>1;
    const trailLabel=(k)=>{ if(k==='home') return 'Accueil'; const n=this.resoudre(this.DATA[k]); return n.trail||n.crumb||'…'; };
    const showTrail = (this.props.showJourney ?? true) && s.stack.length>1;
    const trail = s.stack.map((k,i)=>{
      const last = i===s.stack.length-1;
      return { label: trailLabel(k), sep: !last,
        onClick: last?(()=>{}):(()=>this.jumpTrail(i)),
        style: { flexShrink:0, whiteSpace:'nowrap', border:0, background:'transparent', cursor:last?'default':'pointer',
          fontFamily:'inherit', fontSize:'12.5px', fontWeight: last?800:600, padding:'3px 7px', borderRadius:'8px',
          color: last?'var(--accent)':'var(--ink-soft)' } };
    });

    const vm = {
      rootStyle:this.rootStyle(), setMainRef:this.setMainRef,
      crumb: node.crumb || 'Assistant de connectivité',
      showBack, onBack:this.back, showHome: key!=='home', onHome:this.home,
      showTrail, trail,
      aReprise: this.modeReprise()!==null, repriseEl: this.repriseEl(),
      headRight: node.platform ? s.platform : '',
      isMenu:node.type==='menu', isCarte:node.type==='carte', isSteps:node.type==='steps', isForm:node.type==='form', isBilan:node.type==='bilan',
      isDone:false,
      onInstall:this.toggleInstall, onCloseInstall:this.closeInstall, installOpen:this.state.installOpen,
      hasNativeInstall:!!this._bip, onNativeInstall:this.doNativeInstall,
      ...this._installVM(),
      ...this.vueVM(key, node),
    };
    if(this._vue3d){ const z=node.zones || []; if(this._vue3d.surligner && String(z)!==String(this._vue3d.zones)) setTimeout(()=>this._vue3d && this._vue3d.surligner && this._vue3d.surligner(z),0); this._vue3d.zones = z; }
    if(this._vue3d && this._vue3d.voulu!==this.cleVue(node)){ const h=this._vue3d.hote; this.detruireVue3d(); setTimeout(()=>{ if(!this._vue3d && h.isConnected) this.monterVue3d(h); },0); }

    if(node.type==='menu') Object.assign(vm, this.menuVM(node));
    else if(node.type==='bilan') Object.assign(vm, this.bilanVM(node));
    else if(node.type==='form') Object.assign(vm, this.formVM(node));
    else if(node.type==='carte') vm.carteEl=this.carteEl();
    else { const r=this.stepsVM(key,node); Object.assign(vm,r); }
    return vm;
  }

  // La photo sert à reconnaître son matériel, le volume à situer une pièce.
  vueVM(key, node){
    const a = this.objet3d(node);
    const visible = !!node.objet3d || (!!this.state.appareil && (key==='aide' || !!node.vue || node.type==='bilan' || !!node.zones));
    const photo = a ? this.image(a.img) : null;
    // Par défaut la photo ; l'onglet reste sur le choix du visiteur.
    // SONNET 2 et 3 : la pièce concernée entourée à sa place. Sinon la vue 3D si elle sait la montrer, sinon la photo.
    const place = this.placeZone(node);
    const d3 = !place && (!!(node.zones && node.zones.length) && !!this.urlGlb(node));
    const montrePhoto = photo && (d3 ? this.state.vue3d === false : this.state.vue3d !== true);
    const onglet = (actif)=>({ flex:1, border:0, fontFamily:'inherit', fontWeight:700, fontSize:'14px',
      padding:'10px', borderRadius:'10px', cursor:'pointer',
      background: actif ? 'var(--accent)' : 'transparent', color: actif ? '#fff' : 'var(--ink-soft)' });
    // La l\u00e9gende donne un nom aux pastilles num\u00e9rot\u00e9es des sch\u00e9mas annot\u00e9s.
    // Les appareils dont la photo n'est pas annot\u00e9e n'ont pas de champ `reperes`.
    const rond = n => String.fromCharCode(0x2460 + n - 1);
    const reperes = (a && a.reperes) ? a.reperes.map(r=>rond(r.n)+'\u00a0'+r.nom).join('\u00a0 \u00b7 ') : '';
    return {
      aVue3d: visible, aPhoto: !!photo,
      aLegende: false, legendeReperes: reperes,
      montrePhoto: !!montrePhoto, montre3d: !montrePhoto,
      photoEl: place ? this.placeEl(place,'100%') : photo ? React.createElement('img',{src:photo, alt:(a?a.nom:''),
        style:{maxWidth:'100%',maxHeight:'100%',objectFit:'contain'}}) : null,
      photoAlt: a ? a.nom : '',
      photoLegende: place ? 'En rouge : '+this.NOMS_PLACE[place]+'.' : a ? (a.legendePhoto || a.nom+' — visuel officiel MED-EL.') : '',
      onMontrerPhoto:this.montrerPhoto, onMontrer3d:this.montrer3d,
      ongletPhotoStyle: onglet(!!montrePhoto), onglet3dStyle: onglet(!montrePhoto),
      setVue3dRef:this.setVue3dRef, onVueInitiale:this.vueInitiale,
      vue3dAide: this.urlGlb(node) ? ((this.MODELES3D[(this.objet3d(node)||{}).cle]||{}).pieces ? 'Touchez une pi\u00e8ce pour la d\u00e9couvrir \u00b7 glissez pour tourner \u00b7 pincez pour zoomer.' : 'Glissez dans tous les sens pour tourner l\u2019appareil \u00b7 pincez ou molette pour zoomer.')
        : 'Glissez pour faire tourner l\u2019appareil \u00b7 Maj + glisser pour le pivoter \u00b7 molette pour zoomer.',
    };
  }

