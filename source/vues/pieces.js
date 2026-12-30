  // ---------- pièces à remplacer ----------
  // Liste, conditions d'achat et liens : source/donnees/pieces.json. Le processeur
  // et l'aimant n'y sont pas : ils passent par le SAV ou le centre.
  PIECES = DONNEES.pieces;
  // Schémas maison, d'après les pièces montrées par le SAV.
  DESSINS_PIECES = (()=>{ const N='fill="#1F1B1D" stroke="#6B6467" stroke-width="2"', B='fill="#fff" stroke="#A79FA1" stroke-width="2.5"',
    dents=(y)=>'<path d="M44 '+y+'h12l-3 7h-6z" fill="#1F1B1D" stroke="#6B6467" stroke-width="1.5"/>'; return {
    'batterie-pro':dents(9)+'<path d="M29 24Q29 16 37 16H63Q71 16 71 24V70A21 21 0 0 1 29 70Z" '+N+'/><path d="M29 24Q29 16 37 16H42V31H29Z" fill="#fff" stroke="#A79FA1" stroke-width="1.5"/><path d="M52 40L42 55H50L47 68L59 51H51Z" fill="#FFD25E"/><path d="M43 85H57" stroke="#D9A83A" stroke-width="3" stroke-linecap="round"/>',
    'adaptateur-pile':dents(5)+'<path d="M29 20Q29 12 37 12H63Q71 12 71 20V72A21 21 0 0 1 29 72Z" '+N+'/>'+[38,71].map(y=>'<circle cx="50" cy="'+y+'" r="16" fill="#0F0D0E" stroke="#8C8386" stroke-width="2"/><path d="M41 '+(y-5)+'Q43 '+(y+6)+' 56 '+(y+5)+'" fill="none" stroke="#D9A83A" stroke-width="4.500" stroke-linecap="round"/>').join('')+'<path d="M38 17H62" stroke="#6B6467" stroke-width="2"/>',
    'adaptateur-batterie':dents(25)+'<path d="M27 38Q27 32 33 32H67Q73 32 73 38V68H66V60H34V68H27Z" '+N+'/><path d="M27 38Q27 32 33 32H40V48H27Z" fill="#fff" stroke="#A79FA1" stroke-width="1.5"/><path d="M50 40V54M58 40V54" stroke="#D9A83A" stroke-width="3.500" stroke-linecap="round"/>',
    'antenne-dl':'<path d="M43 8H57V20H43Z" fill="#E9F1F4" stroke="#8FA9B5" stroke-width="2"/><circle cx="50" cy="55" r="37" '+N+'/><path d="M41 18H59V34H41Z" fill="#2B2628" stroke="#6B6467" stroke-width="1.5"/><circle cx="50" cy="56" r="18" fill="#0F0D0E" stroke="#8C8386" stroke-width="2.5"/>',
    'cache-antenne':'<path d="M41 19V8M59 19V8" stroke="#A79FA1" stroke-width="8" stroke-linecap="round"/><path d="M41 19V8M59 19V8" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="54" r="38" '+B+'/><circle cx="50" cy="54" r="32" fill="#F4F0EE" stroke="#D3CCCD" stroke-width="2"/><path d="M38 24V58A12 12 0 0 0 62 58V24" fill="#fff" stroke="#D3CCCD" stroke-width="2"/>',
    'couvre-boitier':'<rect x="30" y="6" width="40" height="88" rx="20" '+B+'/><path d="M61 24V74" stroke="#E6E0DF" stroke-width="4" stroke-linecap="round"/><path d="M30 66q-5 1-5 6v8q0 5 6 6" fill="#EDE8E6" stroke="#A79FA1" stroke-width="2"/>',
    'cable-antenne':'<g fill="none" stroke-linecap="round"><path d="M28 24C74 14 88 44 68 74" stroke="#A79FA1" stroke-width="7"/><path d="M28 24C74 14 88 44 68 74" stroke="#fff" stroke-width="3.800"/><path d="M75 60L66 77" stroke="#A79FA1" stroke-width="11"/><path d="M75 60L66 77" stroke="#fff" stroke-width="7.500" stroke-dasharray="3 1.500"/></g><path d="M14 20L34 16V31L16 33Z" '+B+'/><path d="M7 21H15V32H7Z" '+N+'/><path d="M60 73L73 79L63 91L54 86Z" '+B+'/><path d="M52 85L62 91L58 98L48 92Z" '+N+'/>',
  }; })();
  dessinPiece(k,taille){ return React.createElement('svg',{viewBox:'0 0 100 100','aria-hidden':true,style:{width:taille,height:taille,flexShrink:0,display:'block'},dangerouslySetInnerHTML:{__html:this.DESSINS_PIECES[k]}}); }
  piecesDe(cles){ return cles.filter(k=>this.PIECES.pieces[k].modeles.includes(this.state.appareil)); }
  piecesConclusion(ecran){ return this.piecesDe(Object.keys(this.PIECES.pieces).filter(k=>this.PIECES.pieces[k].conclusions.includes(ecran))); }
  piecesRepere(n){ return this.piecesDe((this.PIECES.reperes[this.state.appareil]||{})[n]||[]); }
  // L'achat ne s'ouvre qu'une fois le constat confirmé ; sinon, le SAV.
  piecesEl(cles){
    if(!cles.length) return null;
    const E=React.createElement, a=this.appareil(), etat=this.state.piece||{}, k=cles.includes(etat.k)?etat.k:(cles.length===1?cles[0]:null), p=k&&this.PIECES.pieces[k], rep=etat.k===k?etat.rep:null;
    const c=this.CONTACT, doux={fontSize:'15px',lineHeight:1.5,color:'var(--ink-soft)'};
    const mail='mailto:'+c.email+'?subject='+encodeURIComponent('Pièce à remplacer : '+(p?p.nom:'')+' ('+a.nom+')');
    const lien=(href,texte,plein)=>E('a',{key:texte,href,...(href.startsWith('http')?{target:'_blank',rel:'noopener'}:{}),
      style:{display:'flex',alignItems:'center',justifyContent:'center',textAlign:'center',minHeight:'52px',padding:'10px 14px',borderRadius:'14px',fontSize:'16px',fontWeight:800,textDecoration:'none',
        background:plein?'var(--accent)':'var(--card-bg)',color:plein?'#fff':'var(--ink)',border:'2px solid '+(plein?'var(--accent)':'var(--line)')}},texte);
    const choix=(v,t)=>E('button',{key:v,'aria-pressed':rep===v,onClick:()=>this.setState({piece:{k,rep:v}}),
      style:{flex:1,minHeight:'52px',fontFamily:'inherit',fontSize:'16px',fontWeight:800,borderRadius:'14px',cursor:'pointer',color:'var(--ink)',border:'2px solid '+(rep===v?'var(--accent)':'var(--line)'),background:rep===v?'var(--accent-soft)':'var(--card-bg)'}},t);
    return E('div',{style:{background:'var(--card-bg)',border:'1px solid var(--line)',borderRadius:'var(--radius)',padding:'18px',margin:'14px 0',boxShadow:'var(--shadow)'}},
      E('b',{style:{display:'block',fontSize:'18px'}},'Une pièce à remplacer ?'),
      cles.length>1 ? E('p',{style:{...doux,margin:'4px 0 12px'}},'Touchez la pièce qui vous pose problème.') : null,
      cles.length>1 ? E('div',{style:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'10px'}}, ...cles.map(x=>E('button',{key:x,'aria-pressed':x===k,onClick:()=>this.setState({piece:{k:x,rep:null}}),
        style:{fontFamily:'inherit',fontSize:'14.5px',fontWeight:700,lineHeight:1.25,color:'var(--ink)',cursor:'pointer',padding:'12px 8px',borderRadius:'16px',display:'flex',flexDirection:'column',alignItems:'center',gap:'8px',
          border:'2px solid '+(x===k?'var(--accent)':'var(--line)'),background:x===k?'var(--accent-soft)':'var(--page-bg)',transition:'.18s'}}, this.dessinPiece(x,'78px'), this.PIECES.pieces[x].nom))) : null,
      p ? E('div',{key:k,style:{marginTop:'14px',animation:'melRise .35s ease'}},
        E('div',{style:{display:'flex',gap:'14px',alignItems:'center'}}, cles.length===1?this.dessinPiece(k,'92px'):null,
          E('div',null,E('b',{style:{fontSize:'17px'}},p.nom),E('div',{style:{...doux,marginTop:'2px'}},p.role))),
        // Place de l'adaptateur de batterie : pas encore confirmée par le SAV, donc pas montrée.
        k==='adaptateur-batterie' ? null : E('div',{style:{margin:'14px 0 0',background:'#fff',border:'1px solid var(--line)',borderRadius:'14px',padding:'10px'}}, this.placeEl(k,'170px'),
          E('div',{style:{fontSize:'14px',fontWeight:700,textAlign:'center',color:'var(--ink-soft)',marginTop:'4px'}},'Sa place sur le '+a.nom)),
        E('div',{style:{margin:'14px 0 10px',fontSize:'16px',lineHeight:1.45}},E('b',null,'Est-ce votre cas ? '),p.si),
        E('div',{style:{display:'flex',gap:'10px'}},choix('oui','Oui'),choix('non','Pas sûr')),
        rep==='oui' ? E('div',{key:'o',style:{marginTop:'14px',display:'flex',flexDirection:'column',gap:'10px',animation:'melRise .35s ease'}},
          p.avis ? E('div',{style:{background:'var(--warn-soft)',borderRadius:'12px',padding:'12px 14px',fontSize:'15px',lineHeight:1.45}},p.avis) : null,
          E('div',{style:doux},E('b',{style:{color:'var(--ink)'}},'1. Vérifiez la garantie. '),'Une pièce de moins de '+this.GARANTIE.ansAccessoire+' ans peut être garantie. Demandez au SAV avant d’acheter.'),
          lien(mail,'Demander au SAV',false),
          E('div',{style:doux},E('b',{style:{color:'var(--ink)'}},'2. Sinon, commandez-la. '),'Connectez-vous avec votre compte myMED-EL, puis cherchez « '+p.nom+' ».'),
          lien(p.lien||this.PIECES.boutique,'Acheter sur myMED-EL',true)) : null,
        rep==='non' ? E('div',{key:'n',style:{marginTop:'14px',display:'flex',flexDirection:'column',gap:'10px',animation:'melRise .35s ease'}},
          E('div',{style:doux},'N’achetez rien pour l’instant. Le SAV vous aide à trouver la bonne pièce.'),
          lien(mail,'Écrire au SAV',true), lien('tel:'+c.tel,'Appeler le '+c.telAffiche,false)) : null) : null);
  }
