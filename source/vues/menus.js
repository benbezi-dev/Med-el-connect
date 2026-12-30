  menuVM(node){
    const t=this.theme();
    const cardBase = { position:'relative', fontFamily:'inherit', color:'var(--ink)', background:'var(--card-bg)', border:'1px solid var(--line)',
      borderRadius:'var(--radius)', padding:'20px', cursor:'pointer', display:'flex', alignItems:'center',
      gap:'16px', width:'100%', boxShadow:'var(--shadow)', transition:'transform .2s cubic-bezier(.2,.8,.2,1),border-color .2s,box-shadow .2s', overflow:'hidden' };
    const options = node.options.map(o=>{
      const ds=this.state.progress[o.to+'__'+this.state.platform]||this.state.progress[o.to+'__Android']||this.state.progress[o.to+'__Apple'];
      const badge = ds&&ds.length>0 ? 'Repris ✓' : '';
      const url = this.image(o.img);
      const lead = url
        ? React.createElement('span',{style:{width:'62px',height:'62px',borderRadius:'14px',background:'#fff',border:'1px solid var(--line)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,overflow:'hidden'}},
            React.createElement('img',{src:url, alt:'', loading:'lazy', style:{width:'100%',height:'100%',objectFit:'contain',padding:'4px'}}))
        : o.n
        ? React.createElement('span',{style:{fontFamily:'var(--num-font)',fontWeight:'var(--num-weight)',fontSize:'26px',color:'var(--accent)',width:'48px',height:'48px',borderRadius:'13px',background:'var(--accent-soft)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}},o.n)
        : React.createElement('span',{style:{width:'48px',height:'48px',borderRadius:'13px',background:o.accent?'var(--accent)':'var(--accent-soft)',color:o.accent?'#fff':'var(--accent)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0},dangerouslySetInnerHTML:{__html:this.I[o.icon]}});
      return { title:o.title, sub:o.sub, badge, leadEl:lead, onClick:()=> o.href ? window.open(o.href,'_blank','noopener') : this.go(o.to,o.memo),
        cardStyle: o.accent ? {...cardBase, background:'linear-gradient(160deg,#FFF,#FFF6F7)', borderColor:'#F4C9CE'} : cardBase };
    });
    const help = node.help || null;
    return { menu:{ eyebrow:node.eyebrow||'', titleEl:this.H(node.title), lede:node.lede||'', options,
        hasHelp:!!help, helpItems: help? help.items : [] },
      onToggleHelp:this.toggleHelp, helpOpen:this.state.helpOpen,
      helpToggleLabel: help? help.label : '',
      helpBtnStyle:{ width:'100%', display:'flex', alignItems:'center', gap:'10px', fontFamily:'inherit',
        fontSize:'14.5px', fontWeight:700, color:'var(--ink)', background:'var(--card-bg)',
        border:'1px dashed var(--line)', borderRadius:'14px', padding:'13px 15px', cursor:'pointer' },
      helpChevStyle:{ display:'flex', color:'var(--ink-soft)', transition:'transform .2s', transform:this.state.helpOpen?'rotate(180deg)':'none' } };
  }

  stepsVM(key,node){
    const s=this.state, steps=this.activeSteps(node), total=steps.length;
    const platform=node.platform;
    const segOn={flex:1,border:0,fontFamily:'inherit',fontWeight:700,fontSize:'14px',padding:'11px',borderRadius:'10px',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:'8px',background:'var(--accent)',color:'#fff',boxShadow:'0 4px 12px rgba(226,0,26,.22)'};
    const segOff={flex:1,border:0,fontFamily:'inherit',fontWeight:700,fontSize:'14px',padding:'11px',borderRadius:'10px',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:'8px',background:'transparent',color:'var(--ink-soft)'};
    const base={ steps:{ title:node.title, platform:!!platform, showNotice:!!node.notice, noticeEl: node.notice?this.H(node.notice):null },
      onAndroid:()=>this.setPlatform('Android'), onApple:()=>this.setPlatform('Apple'),
      segAndroidStyle: s.platform==='Android'?segOn:segOff, segAppleStyle: s.platform==='Apple'?segOn:segOff };

    if(s.stepIndex>=total){
      const d=node.done;
      return { ...base, isSteps:false, isDone:true, done:{ showTitle:!!platform, h:d.h, p:d.p },
        onRestart:this.restart, onHome:this.home };
    }

    const st=steps[s.stepIndex];
    const ds=new Set(this.doneArr(key));
    const checked=ds.has(s.stepIndex);
    const pct=Math.round((s.stepIndex+1)/total*100);
    const dots=steps.map((_,i)=>({ aria:'Étape '+(i+1), onClick:()=>this.jumpStep(i),
      style:{ width:i===s.stepIndex?'30px':'22px', height:'7px', borderRadius:'99px', border:0, cursor:'pointer', padding:0,
        transition:'.25s', background: i===s.stepIndex?'var(--accent)':((i<s.stepIndex||ds.has(i))?'var(--ok)':'var(--line)') } }));

    return { ...base, isDone:false,
      fillStyle:{ height:'100%', background:'linear-gradient(90deg,var(--accent),var(--accent-dark))', borderRadius:'99px', width:pct+'%', transition:'width .5s cubic-bezier(.2,.8,.2,1)' },
      stepLabel:'Étape '+(s.stepIndex+1)+' sur '+total, pct, dots,
      step:{ sceneEl: st.tel ? this.gesteTelEl(st.tel,st.action,st.parMarque) : st.geste && this.GESTES[st.geste] ? this.gesteEl(st.geste) : this.scene(st.scene), num:s.stepIndex+1, total, h:st.h,
        pEl:this.H(st.p), hasP2:!!st.p2, p2El: st.p2?this.H(st.p2):null,
        hasEcrans:!!(st.ecrans&&st.ecrans.length), ecransEl: st.ecrans&&st.ecrans.length ? this.ecransEl(st.ecrans) : null,
        branches:(st.branches||[]).map(b=>({label:b.label, htmlEl:this.H(b.html)})),
        showFbOk:!!(st.fb&&st.fb.ok), fbOk: st.fb&&st.fb.ok?this.H(st.fb.ok):null,
        showFbRetry:!!(st.fb&&st.fb.retry), fbRetry: st.fb&&st.fb.retry?this.H(st.fb.retry):null,
        showVideo:!!st.video, videoUrl: st.video?st.video.url:'', videoLabel: st.video?st.video.label:'',
        showTip:!!st.tip, tipIconEl: st.tip?this.icon(st.tip.ic):null, tipT: st.tip?st.tip.t:'', tipS: st.tip?st.tip.s:'',
        showPro: !!st.pro && this.estPro(), proEl: st.pro?this.H(st.pro):null,
        ...this.quizVM(key,st) },
      onToggleConfirm:this.toggleConfirm,
      confirmLabel: checked?'Étape effectuée':'Marquer cette étape comme faite',
      confirmStyle:{ marginTop:'16px', display:'flex', alignItems:'center', gap:'12px', padding:'13px 15px',
        border:'1px solid '+(checked?'#BCE6CD':'var(--line)'), borderRadius:'13px', background:checked?'var(--ok-soft)':'var(--page-bg)', cursor:'pointer', userSelect:'none', transition:'.2s' },
      confirmBoxStyle:{ width:'24px', height:'24px', borderRadius:'8px', border:'2px solid '+(checked?'var(--ok)':'var(--ink-soft)'),
        background:checked?'var(--ok)':'transparent', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, transition:'.2s' },
      onPrev:this.prev, prevLabel: s.stepIndex===0?'Retour':'Précédent',
      onNext: s.stepIndex===total-1?this.next:this.next, nextLabel: s.stepIndex===total-1?'Terminer':'Suivant' };
  }

  // Petit test d'une étape : `q:{t, oui, non, ok, ko}`. Répondre « oui » coche l'étape.
  quizVM(key,st){
    if(!st.q) return {showQ:false};
    const qk=this.pkey(key)+'#'+this.state.stepIndex, rep=this.state.quiz[qk];
    const repondre=(v)=>this.setState(s=>{
      const out={quiz:{...s.quiz,[qk]:v}};
      if(v==='oui'){ const k=this.pkey(key); const a=new Set(s.progress[k]||[]); a.add(s.stepIndex); out.progress={...s.progress,[k]:[...a]}; }
      return out;
    });
    const btn=(v,label)=>({label, onClick:()=>repondre(v), style:{flex:'1 1 120px',fontFamily:'inherit',fontWeight:700,fontSize:'15px',padding:'12px 14px',borderRadius:'12px',cursor:'pointer',
      border:'2px solid '+(rep===v?(v==='oui'?'var(--ok)':'var(--accent)'):'var(--line)'),
      background: rep===v?(v==='oui'?'var(--ok-soft)':'var(--accent-soft)'):'var(--page-bg)', color:'var(--ink)', transition:'.18s'}});
    return { showQ:true, qT:st.q.t, qBtns:[btn('oui',st.q.oui||'Oui'), btn('non',st.q.non||'Non')],
      qShowRep:!!rep, qRepEl: rep?this.H(rep==='oui'?st.q.ok:st.q.ko):null,
      qRepStyle:{marginTop:'11px',padding:'12px 14px',borderRadius:'12px',fontSize:'15px',lineHeight:1.5,animation:'melScene .4s cubic-bezier(.2,.8,.2,1)',
        background: rep==='oui'?'var(--ok-soft)':'var(--accent-soft)', color: rep==='oui'?'#0B6135':'var(--accent-dark)'} };
  }

