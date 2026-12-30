  // ---------- bloc de contact (fin de l'auto-diagnostic) ----------
  // Quatre canaux au choix, une oreille à toucher, un message rempli en direct.
  // Rien n'est envoyé d'ici : on ouvre l'application mail, SMS, WhatsApp ou téléphone.
  CANAUX = [['mail','Mail'],['sms','SMS'],['visio','Visio'],['appel','Appel']];
  majContact(p){ try{ navigator.vibrate&&navigator.vibrate(12); }catch(_){}
    this.setState(s=>({contact:{canal:'mail',oreilles:[],...(s.contact||{}),fait:'',...p,sur:this.curKey()}})); }
  toucherOreille(c){ const o=(this.state.contact||{}).oreilles||[];
    this.majContact({oreilles:o.includes(c)?o.filter(x=>x!==c):[...o,c]}); }
  texteOreilles(){ const o=(this.state.contact||{}).oreilles||[];
    return o.length===2?'les deux':o[0]==='g'?'gauche':o[0]==='d'?'droite':''; }

  messageContact(){
    const a=this.appareil(), o=this.texteOreilles(), diag=this.resumeDiagnostic();
    return ['Bonjour,','','Mon '+(a?a.nom:'processeur')+' est en panne'+(o?' (oreille'+(o==='les deux'?'s : ':' ')+o+')':'')+'.',
      ...((this.state.contact||{}).canal==='visio'?['','Pouvons-nous faire une visio pour que je vous montre la panne ?']:[]),
      '','Auto-diagnostic :',...diag,'','Mon nom : '].join('\n');
  }
  ouvrirContact(canal){
    const C=this.CONTACT, a=this.appareil(), t=encodeURIComponent(this.messageContact());
    this.majContact({fait:canal});
    if(canal==='mail') window.location.href='mailto:'+C.email+'?subject='+encodeURIComponent('Demande d’aide — '+(a?a.nom:'MED-EL'))+'&body='+t;
    // Un lien WhatsApp ouvre une discussion : il ne peut pas lancer l'appel vidéo lui-même.
    else if(canal==='visio') window.location.href='https://wa.me/'+C.mobile.replace(/\D/g,'')+'?text='+t;
    else window.location.href='sms:'+C.mobile+(/iphone|ipad|mac/i.test(navigator.userAgent)?'&':'?')+'body='+t;
  }
  copierContact=()=>{ const ok=()=>this.majContact({fait:'copie'}), ko=()=>this.majContact({fait:'copie-ko'});
    try{ navigator.clipboard.writeText(this.messageContact()).then(ok,ko); }catch(_){ ko(); } };

  iconeCanal(c,actif){
    const E=React.createElement, t={fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'};
    const an=x=>actif?{animation:x,transformBox:'fill-box',transformOrigin:'center'}:{};
    return E('svg',{viewBox:'0 0 40 40',width:38,height:38,style:{flex:'none'},'aria-hidden':true,...t},
      c==='mail' ? [E('rect',{key:1,x:5,y:11,width:30,height:21,rx:4}), E('path',{key:2,d:'m6 14 14 10 14-10',style:an('melRabat .7s ease')})]
      : c==='sms' ? [E('path',{key:1,d:'M34 19a13 11 0 0 1-19 9.800L7 31l2.5-6A13 11 0 1 1 34 19z'}),
          ...[15,21,27].map((x,i)=>E('circle',{key:'p'+i,cx:x,cy:19,r:1.6,fill:'currentColor',stroke:'none',style:an('melPoint .6s '+i*.14+'s ease 2')}))]
      : c==='visio' ? [E('rect',{key:1,x:4,y:11,width:22,height:18,rx:5}), E('path',{key:2,d:'m26 18 9-5v14l-9-5z',style:an('melPoint .6s ease 2')})]
      : E('g',{style:an('melSonne .8s ease')}, E('path',{d:'M33 27.500v3.700a3 3 0 0 1-3.3 3A25 25 0 0 1 6 10.3 3 3 0 0 1 9 7h3.800a3 3 0 0 1 3 2.500c.2 1.4.6 2.7 1 3.900a3 3 0 0 1-.7 3.100l-1.5 1.500a20 20 0 0 0 7.5 7.500l1.5-1.500a3 3 0 0 1 3.1-.7c1.2.4 2.5.8 3.9 1a3 3 0 0 1 2.4 3.200z'})));
  }

  // Tête vue de dos : la gauche du dessin est la gauche du porteur.
  teteEl(){
    const E=React.createElement, sel=(this.state.contact||{}).oreilles||[], a=this.appareil(), rondo=!!a&&a.fam==='Rondo';
    const cote=c=>{ const on=sel.includes(c), k=on?'var(--accent)':'#3A3335';
      return E('g',{key:c,transform:c==='d'?'translate(320 0) scale(-1 1)':undefined,onClick:()=>this.toucherOreille(c),style:{cursor:'pointer'}},
        E('rect',{x:20,y:20,width:135,height:165,fill:'transparent'}),
        E('path',{d:'M108 88c-15-9-25 2-22 17 2 13 9 24 21 23z',fill:'#D9A98C'}),
        E('path',{d:'M104 97c-7-3-11 2-10 9 1 6 4 11 9 11',fill:'none',stroke:'#B98468',strokeWidth:3,strokeLinecap:'round'}),
        rondo ? [E('circle',{key:1,cx:127,cy:76,r:16,fill:k,stroke:'#fff',strokeWidth:3}),E('circle',{key:2,cx:127,cy:76,r:5,fill:'#fff',opacity:.55})]
          : [E('path',{key:1,d:'M113 80c4-14 9-19 16-19',fill:'none',stroke:'#fff',strokeWidth:6}),E('path',{key:2,d:'M113 80c4-14 9-19 16-19',fill:'none',stroke:k,strokeWidth:3}),
             E('circle',{key:3,cx:135,cy:58,r:12,fill:k,stroke:'#fff',strokeWidth:3}),
             E('path',{key:4,d:'M108 78c8 0 11 6 10 15l-2 25c-1 8-12 8-12 0l-1-27c0-8 0-13 5-13z',fill:k,stroke:'#fff',strokeWidth:3})],
        on ? [0,1,2].map(i=>E('path',{key:'o'+i,d:'M'+(74-i*14)+' '+(86-i*7)+'q'+(-9-i*3)+' '+(21+i*7)+' 0 '+(42+i*14),fill:'none',stroke:'var(--accent)',strokeWidth:5,strokeLinecap:'round',
              style:{animation:'melSignal 1.200s '+i*.15+'s ease 3 both'}}))
          : E('circle',{cx:98,cy:106,r:27,fill:'none',stroke:'var(--accent)',strokeWidth:2.5,strokeDasharray:'5 6'})); };
    return E('svg',{viewBox:'0 0 320 190',width:'100%','aria-hidden':true,style:{display:'block',maxWidth:'360px',margin:'0 auto'}},
      E('path',{d:'M42 190c4-31 34-37 66-43 16-3 20-9 20-24h64c0 15 4 21 20 24 32 6 62 12 66 43z',fill:'var(--accent-dark)'}),
      E('path',{d:'M130 118h60v24c0 17-60 17-60 0z',fill:'#D9A98C'}),
      E('path',{d:'M160 16c-39 0-55 27-53 60 2 34 19 59 53 59s51-25 53-59c2-33-14-60-53-60z',fill:'#6B4A3A'}),
      E('path',{d:'M126 40c9-12 21-16 36-16M142 128c-9-8-14-17-17-28M178 128c9-8 14-17 17-28',fill:'none',stroke:'#87614D',strokeWidth:4,strokeLinecap:'round'}),
      cote('g'), cote('d'));
  }

  contactEl(){
    const E=React.createElement, C=this.CONTACT, k={canal:'mail',oreilles:[],fait:'',...(this.state.contact||{})}, a=this.appareil(), o=this.texteOreilles();
    const diag=this.resumeDiagnostic(), bilan=(diag[diag.length-1]||'').replace('Conclusion : ','');
    const gros={width:'100%',minHeight:'62px',fontFamily:'inherit',fontSize:'18px',fontWeight:800,color:'#fff',background:'var(--accent)',border:0,borderRadius:'16px',padding:'14px',cursor:'pointer',boxShadow:'0 5px 0 var(--accent-dark)'};
    const lien={fontFamily:'inherit',fontSize:'14.5px',fontWeight:700,color:'var(--ink)',background:'none',border:0,textDecoration:'underline',textUnderlineOffset:'3px',padding:'12px 2px',cursor:'pointer',minHeight:'44px'};
    const ligne=(n,v,cle)=>E('div',{key:n,style:{display:'flex',gap:'12px',padding:'9px 0',borderTop:'1px solid var(--line)',fontSize:'15.5px',lineHeight:1.4}},
      E('span',{style:{flex:'0 0 82px',color:'var(--ink-soft)'}},n),
      v ? E('strong',{key:cle||v,style:{fontWeight:700,animation:'melPose .35s ease'}},v) : E('span',{style:{color:'var(--accent-dark)',fontWeight:700}},'touchez le dessin'));
    const boutonOreille=(c,l)=>{ const on=k.oreilles.includes(c); return E('button',{key:c,type:'button','aria-pressed':on,onClick:()=>this.toucherOreille(c),
      style:{flex:1,minHeight:'52px',fontFamily:'inherit',fontSize:'16.5px',fontWeight:800,borderRadius:'14px',cursor:'pointer',border:'2px solid '+(on?'var(--accent)':'var(--ink)'),background:on?'var(--accent)':'#fff',color:on?'#fff':'var(--ink)'}},(on?'✓ ':'')+l); };
    const sav=Logique.etatStandard(C.plages);
    const faits={mail:'Votre application mail s’ouvre. Relisez le message, puis touchez Envoyer.',visio:'WhatsApp s’ouvre. Envoyez le message, puis attendez notre réponse dans la discussion.',sms:'Votre application SMS s’ouvre. Relisez le message, puis touchez Envoyer.',
      copie:'Message copié. Collez-le où vous voulez.','copie-ko':'La copie n’a pas marché sur cet appareil.'};
    const numero=(num,aff,nom)=>E('a',{key:num,href:'tel:'+num,style:{...gros,display:'flex',alignItems:'center',justifyContent:'space-between',gap:'10px',padding:'12px 14px',textDecoration:'none'}},E('span',{style:{fontSize:'15px',fontWeight:700}},nom),E('span',{style:{fontSize:'19px',whiteSpace:'nowrap'}},aff));
    return E('section',{'aria-label':'Contacter le SAV',style:{background:'var(--card-bg)',borderRadius:'24px',overflow:'hidden',border:'1px solid var(--line)',boxShadow:'var(--shadow)',margin:'10px 0 6px'}},
      E('div',{style:{padding:'22px 18px 18px'}},
        E('h2',{style:{fontFamily:'var(--title-font)',fontWeight:'var(--h1-weight)',fontSize:'32px',lineHeight:1.05,margin:'0 0 7px'}},'Toujours en panne ?'),
        E('p',{style:{margin:'0 0 16px',fontSize:'16px',lineHeight:1.5,color:'var(--ink-soft)'}},'On prend le relais. Comment préférez-vous nous joindre ?'),
        E('div',{role:'group','aria-label':'Moyen de contact',style:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'10px'}}, this.CANAUX.map(([c,l])=>{ const on=k.canal===c;
          return E('button',{key:c,type:'button','aria-pressed':on,onClick:()=>this.majContact({canal:c}),style:{minWidth:0,minHeight:'70px',display:'flex',alignItems:'center',justifyContent:'flex-start',gap:'9px',padding:'10px 12px',textAlign:'left',
            fontFamily:'inherit',fontSize:'17px',fontWeight:800,borderRadius:'18px',cursor:'pointer',transition:'transform .18s, background .18s',transform:on?'translateY(-3px)':'none',
            border:'2px solid '+(on?'var(--accent)':'var(--line)'),background:on?'var(--accent)':'var(--card-bg)',color:on?'#fff':'var(--ink)'}},this.iconeCanal(c,on),E('span',{style:{lineHeight:1.15}},l,c==='visio'?E('span',{style:{display:'block',fontSize:'13px',fontWeight:700}},'WhatsApp'):null)); }))),
      E('div',{style:{background:'var(--accent-soft)',padding:'16px 18px 18px'}},
        E('p',{style:{margin:'0 0 4px',textAlign:'center',fontSize:'17px',fontWeight:800}},'Quelle oreille est en panne ?'),
        E('p',{style:{margin:'0 0 8px',textAlign:'center',fontSize:'14px',color:'var(--ink-soft)'}},'Touchez-la sur le dessin, vu de dos.'),
        this.teteEl(),
        E('div',{style:{display:'flex',gap:'10px',marginTop:'12px'}},boutonOreille('g','Gauche'),boutonOreille('d','Droite'))),
      E('div',{style:{padding:'18px'}},
        E('strong',{style:{display:'block',fontSize:'17px',marginBottom:'9px'}},k.canal==='appel'?'À dire au téléphone':'Votre message est déjà rempli'),
        ligne('Appareil',a?a.nom:'Processeur'), ligne('Oreille',o&&o[0].toUpperCase()+o.slice(1)), ligne('Résultat',bilan),
        E('div',{key:k.canal,style:{marginTop:'14px',display:'flex',flexDirection:'column',gap:'14px',animation:'melPose .3s ease'}},
          k.canal==='appel' ? [
            E('div',{key:'h',style:{display:'flex',alignItems:'center',gap:'10px',fontSize:'15.5px',fontWeight:700}},E('span',{style:{width:'13px',height:'13px',borderRadius:'50%',flex:'none',background:sav.ouvert?'var(--ok)':'#C77800'}}),'Standard : '+sav.texte),
            numero(C.tel,C.telAffiche,'Standard'),
            E('p',{key:'n',style:{margin:0,fontSize:'14px',lineHeight:1.5,color:'var(--ink-soft)'}},'Horaires habituels du standard : '+C.horaires+'. Le téléphone n’est pas pratique ? Choisissez Mail, SMS ou Visio.')]
          : [k.canal==='visio' ? E('ol',{key:'v',style:{margin:0,padding:0,listStyle:'none',display:'flex',flexDirection:'column',gap:'9px'}},
              ['Envoyez le message déjà écrit.','Convenez d’un moment avec nous dans la discussion.','Pour l’appel vidéo, touchez la caméra en haut de WhatsApp.'].map((x,i)=>
                E('li',{key:i,style:{display:'flex',gap:'11px',alignItems:'center',fontSize:'15.5px',lineHeight:1.4}},E('span',{style:{flex:'none',width:'30px',height:'30px',borderRadius:'50%',background:'var(--ink)',color:'#fff',fontWeight:800,display:'flex',alignItems:'center',justifyContent:'center'}},i+1),x))) : null,
            E('button',{key:'b',type:'button',style:gros,onClick:()=>this.ouvrirContact(k.canal)},{mail:'Ouvrir mon mail',sms:'Ouvrir mon SMS',visio:'Ouvrir WhatsApp'}[k.canal]),
            E('p',{key:'d',style:{margin:0,textAlign:'center',fontSize:'14.5px',color:'var(--ink-soft)',overflowWrap:'anywhere'}},'Pour '+(k.canal==='mail'?C.email:C.mobileAffiche)+'. Rien ne part sans vous.')]),
        E('div',{role:'status'}, k.sur===this.curKey()&&faits[k.fait] ? E('p',{key:k.fait,style:{margin:'12px 0 0',padding:'12px 14px',borderRadius:'13px',background:'var(--ok-soft)',color:'#0B6135',fontSize:'15px',fontWeight:700,lineHeight:1.45,animation:'melPose .35s ease'}},faits[k.fait]) : null),
        k.canal==='appel' ? null : E('div',{style:{display:'flex',flexWrap:'wrap',justifyContent:'center',columnGap:'14px',marginTop:'6px'}},
          E('button',{type:'button',style:lien,onClick:this.copierContact},'Copier le message'), E('button',{type:'button',style:lien,onClick:this.ecrireAuSav},'Ajouter des détails'))));
  }
  // ---------- fin du bloc de contact ----------

