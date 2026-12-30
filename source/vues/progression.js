
  // ---------- reprise du parcours ----------
  // Gardé uniquement sur ce téléphone (règles : source/logique/progression.js).
  // Ce fragment vient en dernier : il a besoin de DATA et de APPAREILS.
  CLE_PROGRESSION = 'medel-progression';
  _garde = this.lireProgression();
  _repriseInitiale = this.restaurerAuDemarrage();

  lireProgression(){ try{ return Logique.relire(localStorage.getItem(this.CLE_PROGRESSION), this.DATA, this.APPAREILS); }catch(_){ return null; } }
  ecrireProgression(p){ this._garde=p; try{ p ? localStorage.setItem(this.CLE_PROGRESSION, JSON.stringify(p)) : localStorage.removeItem(this.CLE_PROGRESSION); }catch(_){} }

  // État du composant pour un parcours gardé.
  etatDepuis(p){ return { stack:p.stack, stepIndex:p.stepIndex, platform:p.platform, profil:p.profil, appareil:p.appareil, nombre:p.nombre,
    progress:p.progress, quiz:p.quiz, contact:{canal:'mail',oreilles:p.oreilles,fait:''} }; }
  // Application fermée en plein parcours : on y revient. Quittée depuis l'accueil : on le propose.
  restaurerAuDemarrage(){ const p=this._garde; if(!p||p.accueil) return false;
    this.state={...this.state,...this.etatDepuis(p),repriseNav:this.state.nav}; return true; }

  enregistrerProgression(){
    const s=this.state, p=Logique.photographier(s);
    if(p){ const {date:_,...apres}=p, {date:__,...avant}=this._garde||{}; if(JSON.stringify(apres)!==JSON.stringify(avant)) this.ecrireProgression(p); }
    else if(s.stack.length===1 && this._garde && !this._garde.accueil) this.ecrireProgression({...this._garde,accueil:true});
  }
  reprendre=()=>{ const p=this._garde; if(p) this.setState(s=>({...this.etatDepuis(p),dir:1,nav:s.nav+1,helpOpen:false,repriseNav:null})); };
  recommencer=()=>{ this.ecrireProgression(null); this.setState(s=>({stack:['home'],stepIndex:0,dir:-1,nav:s.nav+1,helpOpen:false,profil:null,appareil:null,progress:{},quiz:{},contact:null,repriseNav:null})); };
  continuer=()=>this.setState({repriseNav:null});

  // 'retour' : bandeau après une reprise automatique ; 'accueil' : carte sur l'accueil ; null : rien.
  modeReprise(){ const s=this.state;
    if(s.stack.length===1) return this._garde?'accueil':null;
    return s.repriseNav!=null && s.repriseNav===s.nav ? 'retour' : null; }

  repriseEl(){
    const mode=this.modeReprise(), p=this._garde; if(!mode||!p) return null;
    const E=React.createElement, a=this.APPAREILS[p.appareil], n=this.DATA[p.stack[p.stack.length-1]]||{};
    const ou=[n.type==='bilan'?n.title:n.crumb,n.title].find(x=>typeof x==='string')||'';
    const jour=x=>new Date(x).toDateString(), quand=jour(p.date)===jour(Date.now())?'aujourd’hui':jour(p.date)===jour(Date.now()-864e5)?'hier'
      :'le '+new Date(p.date).toLocaleDateString('fr-FR',{day:'numeric',month:'long'});
    const bouton=(l,f,fort)=>E('button',{type:'button',onClick:f,style:{flex:fort?'1.4 1 0':'1 1 0',minHeight:'52px',fontFamily:'inherit',fontSize:'16px',fontWeight:800,borderRadius:'14px',cursor:'pointer',padding:'10px',
      border:'2px solid '+(fort?'var(--accent)':'var(--ink)'),background:fort?'var(--accent)':'var(--card-bg)',color:fort?'#fff':'var(--ink)'}},l);
    // Un cran par écran traversé, le dernier est celui où l'on revient.
    const crans=p.stack.slice(2,10);
    return E('section',{'aria-label':'Reprendre mon parcours',style:{background:'var(--card-bg)',border:'1px solid var(--line)',borderRadius:'22px',boxShadow:'var(--shadow)',padding:'18px',marginBottom:'24px',animation:'melPose .4s ease'}},
      E('h2',{style:{fontFamily:'var(--title-font)',fontWeight:'var(--h1-weight)',fontSize:'28px',lineHeight:1.08,margin:'0 0 6px'}},mode==='retour'?'On reprend où vous étiez':'Reprendre où vous étiez ?'),
      E('p',{style:{margin:0,fontSize:'16px',lineHeight:1.45}},E('strong',null,a.nom),' · '+ou),
      E('div',{'aria-hidden':true,style:{display:'flex',alignItems:'center',margin:'14px 0'}},crans.map((k,i)=>{ const fin=i===crans.length-1;
        return E(React.Fragment,{key:i}, i?E('span',{style:{flex:1,height:'4px',background:'var(--accent)'}}):null,
          E('span',{style:{flex:'none',width:fin?'24px':'12px',height:fin?'24px':'12px',borderRadius:'50%',background:fin?'var(--card-bg)':'var(--accent)',border:fin?'7px solid var(--accent)':0,animation:fin?'melPop .6s .25s ease both':undefined}})); })),
      E('div',{style:{display:'flex',gap:'10px'}}, mode==='retour' ? [E(React.Fragment,{key:1},bouton('Recommencer',this.recommencer)),E(React.Fragment,{key:2},bouton('Continuer',this.continuer,true))]
        : [E(React.Fragment,{key:1},bouton('Effacer',this.recommencer)),E(React.Fragment,{key:2},bouton('Reprendre',this.reprendre,true))]),
      E('p',{style:{margin:'12px 0 0',fontSize:'13.5px',lineHeight:1.45,color:'var(--ink-soft)'}},'Dernière étape '+quand+'. Gardé uniquement sur ce téléphone, pendant 30 jours.'));
  }
