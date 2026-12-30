  // ---------- SAV : « Où est le problème ? » ----------
  // Bulles posées à l'œil sur les pièces visibles des photos (sans flèches ni numéros) ;
  // les autres pièces sont proposées en boutons sous l'image.
  // `pannes` : repère -> symptômes de départ de l'arbre (clé du nœud ; « * » = pro seul).
  CARTES = DONNEES.cartes;
  carteCle(){ const k=this.state.appareil; return k==='s1'||k==='s2' ? 'sonnet12' : k; }
  carteEl(){
    const E=React.createElement, a=this.appareil(), carte=this.CARTES[this.carteCle()], racine=this.DATA[this.racineDiag()];
    if(!a || !carte || !racine) return E('p',null,'Pas de carte pour ce processeur.');
    const opts=Object.fromEntries((typeof racine.options==='function'?racine.options(this.state,this):racine.options).map(o=>[o.to,o]));
    const noms=Object.fromEntries((a.reperes||[]).map(r=>[r.n,r.nom]));
    // Le voyant n'est pas au même endroit d'un modèle à l'autre : `pointsPar` le précise.
    const points={...carte.points, ...((carte.pointsPar||{})[this.state.appareil]||{})};
    const choix=this.state.carteZone, rond=n=>String.fromCharCode(0x2460+n-1);
    const pannesDe=n=>(carte.pannes[n]||[]).map(k=>k[0]==='*' ? (this.estPro()?k.slice(1):null) : k).filter(k=>k&&opts[k]);
    const bulles=Object.entries(points).map(([n,[x,y]])=>{ n=+n; const actif=choix===n, utile=pannesDe(n).length>0;
      return E('button',{key:n, className:utile&&!actif?'mel-pulse':undefined, 'aria-label':'Repère '+n+' : '+(noms[n]||''), onClick:()=>this.setState({carteZone:n}),
        // Anneau transparent autour de la pastille du schéma : le numéro reste lisible.
        style:{position:'absolute', left:x+'%', top:y+'%', transform:'translate(-50%,-50%)'+(actif?' scale(1.15)':''), width:'28px', height:'28px', borderRadius:'50%',
          border:'2.5px solid '+(actif?'#fff':(utile?'var(--accent)':'rgba(0,0,0,.25)')), background: actif?'var(--accent)':'rgba(255,255,255,.92)',
          boxShadow: actif?'0 0 0 4px rgba(226,0,26,.35)':'none', cursor:'pointer', padding:0, transition:'transform .2s',
          color:actif?'#fff':'var(--accent)', fontWeight:800, fontSize:'13px'}}, String(n)); });
    const pan=choix ? pannesDe(choix) : [];
    const bouton=(to,titre,sous,accent)=>E('button',{key:to+titre, onClick:()=>this.go(to),
      style:{display:'flex',alignItems:'center',gap:'12px',width:'100%',textAlign:'left',fontFamily:'inherit',fontSize:'15.5px',fontWeight:700,
        padding:'14px 16px',borderRadius:'14px',cursor:'pointer',border:'1px solid '+(accent?'#F4C9CE':'var(--line)'),
        background:accent?'var(--accent-soft)':'var(--card-bg)',color:'var(--ink)',boxShadow:'var(--shadow)'}},
      E('span',{style:{flex:1}}, titre, sous?E('span',{style:{display:'block',fontWeight:500,fontSize:'13px',color:'var(--ink-soft)',marginTop:'2px'}},sous):null),
      E('span',{style:{color:'var(--accent)',fontSize:'20px'}},'›'));
    const fiche = !choix
      ? E('div',{style:{fontSize:'15px',color:'var(--ink-soft)',lineHeight:1.5}}, E('b',{style:{color:'var(--accent)'}},'Touchez une bulle'),' sur la pièce qui vous pose problème. Les bulles qui clignotent ont des solutions dans l’assistant.')
      : E('div',null,
          E('div',{style:{display:'flex',alignItems:'center',gap:'10px',marginBottom:'10px'}},
            E('span',{style:{fontSize:'26px',color:'var(--accent)',lineHeight:1}},rond(choix)),
            E('b',{style:{fontSize:'18px'}}, noms[choix]||('Repère '+choix))),
          noms[choix]==='Voyant du processeur' ? this.voyantEl() : null,
          pan.length
            ? E('div',{style:{display:'flex',flexDirection:'column',gap:'9px'}}, E('div',{style:{fontSize:'14px',color:'var(--ink-soft)'}},'Que se passe-t-il ?'), ...pan.map(k=>bouton(k,opts[k].title)))
            : E('div',{style:{fontSize:'14.5px',color:'var(--ink-soft)',lineHeight:1.5}},'L’assistant n’a pas encore de diagnostic pour cette pièce. Voyez la liste complète ou demandez l’aide d’un technicien.'));
    return E('div',null,
      E('div',{style:{fontSize:'12px',fontWeight:700,letterSpacing:'.14em',textTransform:'uppercase',color:'var(--accent)',marginBottom:'11px'}},'Auto-diagnostic · '+a.nom),
      E('h1',{style:{fontFamily:'var(--title-font)',fontWeight:'var(--h1-weight)',fontSize:'calc(var(--h1) - 6px)',lineHeight:1.05,margin:'0 0 10px'}},'Où est le ',E('em',{style:{fontStyle:'italic',color:'var(--accent)'}},'problème'),' ?'),
      E('p',{style:{color:'var(--ink-soft)',fontSize:'15.5px',margin:'0 0 16px',lineHeight:1.5}},'Montrez-nous la pièce : on vous guide ensuite pas à pas.'),
      E('div',{style:{position:'relative',background:'#fff',border:'1px solid var(--line)',borderRadius:'var(--radius)',boxShadow:'var(--shadow)',padding:'10px',marginBottom:'14px'}},
        E('div',{style:{position:'relative'}}, E('img',{src:this.image(a.img), alt:'Photo du '+a.nom, style:{width:'100%',display:'block'}}), ...bulles),
        // Pièces absentes de la photo (dessous, intérieur, accessoires) : touchables ici.
        (()=>{ const hors=Object.keys(carte.pannes).map(Number).filter(n=>!points[n] && pannesDe(n).length);
          return hors.length ? E('div',{style:{display:'flex',flexWrap:'wrap',gap:'7px',marginTop:'10px'}},
            ...hors.map(n=>E('button',{key:'h'+n,onClick:()=>this.setState({carteZone:n}),style:{fontFamily:'inherit',fontSize:'13px',fontWeight:700,padding:'7px 11px',borderRadius:'99px',cursor:'pointer',
              border:'1.5px solid '+(choix===n?'var(--accent)':'var(--line)'),background:choix===n?'var(--accent)':'var(--card-bg)',color:choix===n?'#fff':'var(--ink)'}}, rond(n)+' '+(noms[n]||'')))) : null; })()),
      E('div',{style:{background:'var(--card-bg)',border:'1px solid var(--line)',borderRadius:'var(--radius)',padding:'16px',marginBottom:'14px',minHeight:'70px',animation:'melRise .35s ease'}, key:'f'+(choix||0)}, fiche),
      choix ? this.piecesEl(this.piecesRepere(choix)) : null,
      E('div',{style:{display:'flex',flexDirection:'column',gap:'9px'}},
        opts['q_ak_1'] ? bouton('q_ak_1','Le problème vient du téléphone','L’application AudioKey ne trouve pas le processeur') : null,
        bouton(this.racineDiag(),'Je ne sais pas où c’est','Voir tous les problèmes connus', true)));
  }
  // Encart technique r\u00e9serv\u00e9 au profil professionnel.
  noteTech(html){ return this.estPro() ? html : ''; }

