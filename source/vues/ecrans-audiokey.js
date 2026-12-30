  // ---------- démo animée des écrans AudioKey ----------
  // Captures réelles de l'appli (source/images/ak-*.jpg), enchaînées en CSS pur :
  // l'écran glisse, un rond rouge touche le bouton à presser, la légende suit.
  // `tap` = [x%, y%] dans la capture recadrée. Mouvement réduit : 1er écran fixe.
  ECRANS = {
    options:        {img:'ak-options', r:651/360},
    audiostream:    {img:'ak-audiostream', r:292/360},
    sonnet3:        {img:'ak-sonnet3', r:221/360},
    audiolinkxt:    {img:'ak-audiolinkxt', r:221/360},
    profil:         {img:'ak-profil', r:647/360},
    type:           {img:'ak-type-connexion', r:484/360},
    bimodalS3:      {img:'ak-bimodal-sonnet3', r:834/360},
    bimodalAS:      {img:'ak-bimodal-audiostream', r:834/360},
    audiolinkAbsent:{img:'ak-audiolink-absent', r:250/360},
  };
  ecransEl(liste){
    // S s par écran, dont T s de fondu croisé : l'écran suivant entre pendant que l'autre sort (plus de blanc entre deux).
    const S=3, T=0.5, E=React.createElement, n=liste.length, dur=S*n, id='ak'+liste.map(e=>e.e+(e.tap||'')).join('').replace(/[^a-z0-9]/gi,'').slice(0,40);
    const anim=nom=>nom+' '+dur+'s cubic-bezier(.4,0,.2,1) infinite';
    // Cadre de 180 px de large, rétréci pour qu'un écran haut tienne en 380 px.
    const rMax=Math.max(...liste.map(e=>this.ECRANS[e.e].r)), larg=Math.min(180, Math.round(368/rMax)+12), haut=Math.round((larg-12)*rMax)+12;  // bordure de 6 px comprise
    let css='';
    liste.forEach((e,i)=>{ const a=i*S, b=a+S, p=s=>(s/dur*100).toFixed(2)+'%';
      const vu='{opacity:1;transform:none}', avant='{opacity:0;transform:translateX(8%)}', apres='{opacity:0;transform:translateX(-8%)}';
      if(n>1) css+='@keyframes '+id+'e'+i+'{'+(i===0
          ? '0%'+vu+p(b-T)+vu+p(b)+apres+p(dur-T)+avant+'100%'+vu
          : '0%'+avant+p(a-T)+avant+p(a)+vu+p(b-T)+vu+(b<dur?p(b)+apres:'')+'100%'+apres)+'}';
      const tr='transform:translate(-50%,-50%) scale(';
      css+='@keyframes '+id+'t'+i+'{0%,'+p(a+0.9)+'{opacity:0;'+tr+'.6)}'+p(a+1.2)+'{opacity:1;'+tr+'1)}'
          +p(a+1.9)+'{opacity:1;'+tr+'1)}'+p(a+2.4)+'{opacity:0;'+tr+'1.8)}100%{opacity:0;'+tr+'1.8)}}';
    });
    css+='@media (prefers-reduced-motion:reduce){.'+id+' *{animation:none!important}}';
    const couche=(e,i)=>{ const ec=this.ECRANS[e.e];
      return E('div',{key:i,style:{position:'absolute',inset:0,opacity:i===0?1:0,willChange:n>1?'opacity,transform':'auto',animation:n>1?anim(id+'e'+i):'none'}},
        E('img',{src:this.image(ec.img),alt:e.legende||'',style:{width:'100%',display:'block'}}),
        e.tap ? E('span',{style:{position:'absolute',left:e.tap[0]+'%',top:(e.tap[1]*ec.r*(larg-12)/(haut-12))+'%',width:'34px',height:'34px',borderRadius:'50%',
          border:'3px solid #E2001A',background:'rgba(226,0,26,.25)',boxShadow:'0 0 0 6px rgba(226,0,26,.12)',opacity:0,transform:'translate(-50%,-50%)',
          animation:anim(id+'t'+i)}}) : null); };
    const leg=(e,i)=>E('div',{key:i,style:{position:n>1?'absolute':'static',inset:0,textAlign:'center',opacity:n>1?(i===0?1:0):1,animation:n>1?anim(id+'e'+i):'none'}},
      E('b',{style:{color:'var(--accent)'}},(i+1)+'/'+n+' '), e.legende||'');
    return E('div',{className:id,style:{display:'flex',flexDirection:'column',alignItems:'center',margin:'16px 0 4px'}},
      E('style',null,css),
      E('div',{style:{position:'relative',width:larg+'px',height:haut+'px',borderRadius:'22px',border:'6px solid #1E1E22',background:'#EEEEEE',overflow:'hidden',boxShadow:'0 10px 26px rgba(0,0,0,.18)'}},
        ...liste.map(couche)),
      E('div',{style:{position:'relative',width:'100%',minHeight:'22px',marginTop:'10px',fontSize:'13.5px',color:'var(--ink-soft)'}}, ...liste.map(leg)));
  }

