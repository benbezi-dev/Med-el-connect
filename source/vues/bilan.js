  bilanVM(node){
    const N={
      critical:{l:'Urgence',          bg:'#FDECEE',          fg:'#B30015', bd:'#F4C9CE'},
      warning: {l:'\u00c0 surveiller', bg:'var(--warn-soft)', fg:'#9A5E00', bd:'#F0DCB4'},
      success: {l:'R\u00e9solu',       bg:'var(--ok-soft)',   fg:'#15724A', bd:'#BFE5D0'},
      info:    {l:'Information',      bg:'#EDF3FE',          fg:'#1B5FC1', bd:'#CFE0FA'},
    };
    const v = N[node.severite] || N.info;
    const actions = (node.actions||[]).map((t,i)=>({n:String(i+1), texte:t}));
    // Le bloc « PRO » ne dit que ce que le n\u0153ud contient : rien n'est d\u00e9duit.
    let pro='';
    if(this.estPro()){
      const z=(node.zones||[]).map(x=>x.replace(/_/g,' ')).join(', ');
      pro = 'Criticit\u00e9 <b>'+(node.severite||'info')+'</b>' + (z ? ' \u00b7 Zone concern\u00e9e : <b>'+z+'</b>' : '');
    }
    const pieces=this.piecesConclusion(this.curKey());
    return { bilan:{ badgeLabel:v.l,
        badgeStyle:{ display:'inline-flex', alignItems:'center', gap:'7px', fontSize:'12px',
          fontWeight:800, letterSpacing:'.08em', textTransform:'uppercase',
          color:v.fg, background:v.bg, border:'1px solid '+v.bd, borderRadius:'99px', padding:'6px 13px' },
        title:node.title, resume:node.resume,
        hasActions:actions.length>0, actions, pro:!!pro, proEl:pro?this.H(pro):null,
        hasGarantie:!!this.garantieEl(this.curKey()), garantieEl:this.garantieEl(this.curKey()) },
      hasVoyant:!!(node.voyant && (this.appareil()||{}).voyant), voyantEl:node.voyant?this.voyantEl():null,
      hasPieces:pieces.length>0, piecesEl:this.piecesEl(pieces),
      contactEl:this.contactEl() };
  }

