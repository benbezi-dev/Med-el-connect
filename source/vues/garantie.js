  // ---------- garantie ----------
  // Durées, conclusions concernées et exceptions de casse : source/donnees/garantie.json.
  GARANTIE = DONNEES.garantie;
  garantieEl(key){
    const E=React.createElement, acc=this.GARANTIE.accessoires[key];
    const type=this.GARANTIE.panne.includes(key)?'panne':this.GARANTIE.casse.includes(key)?'casse':acc?'panne':null;
    if(!type) return null;
    const a=this.appareil(), nom=acc ? acc : (a?'le '+a.nom:'votre processeur'), ans=acc?this.GARANTIE.ansAccessoire:this.GARANTIE.ansProcesseur;
    const Nom=nom.charAt(0).toUpperCase()+nom.slice(1), quoi=acc?'cet accessoire':'votre processeur';
    const boite=(fond,bord,enfants)=>E('div',{style:{background:fond,border:'1px solid '+bord,borderRadius:'var(--radius)',padding:'16px 18px',marginBottom:'18px'}},
      E('div',{style:{fontSize:'12px',fontWeight:800,letterSpacing:'.12em',textTransform:'uppercase',color:'var(--ink-soft)',marginBottom:'8px'}},'🛡️ Garantie'), ...enfants);
    if(type==='casse'){
      const exc=(this.GARANTIE.exceptionsCasse[this.state.appareil]||[]);
      return boite('var(--warn-soft)','#F0DCB4',[
        E('div',{key:1,style:{fontSize:'16px',fontWeight:700,marginBottom:'6px'}},'Casse physique : en principe hors garantie'),
        E('div',{key:2,style:{fontSize:'14.5px',color:'var(--ink-soft)',lineHeight:1.5}},
          exc.length ? ['Exceptions pour '+nom+' : ', E('ul',{key:'u',style:{margin:'6px 0 0 18px'}}, exc.map((x,i)=>E('li',{key:i},x)))]
                     : 'La garantie de '+ans+' ans ne couvre pas un appareil cassé. Il existe des exceptions selon le type de casse : votre centre ou MED-EL vous dira si la vôtre en fait partie.')]);
    }
    // La réponse dépend de la date d'acquisition : on la demande (mois + année).
    const cible=acc ? 'acc:'+acc : 'proc:'+this.state.appareil;
    const date=this.dateGarantie(cible), MOIS=this.MOIS_FR, an0=new Date().getFullYear();
    const sel=(val,opts,onCh,label)=>E('select',{key:label,'aria-label':label,value:val,onChange:onCh,style:{flex:'1 1 120px',fontFamily:'inherit',fontSize:'16px',padding:'11px 10px',borderRadius:'12px',border:'1px solid var(--line)',background:'var(--card-bg)',color:'var(--ink)'}},
      E('option',{value:''},label), ...opts.map(([v,l])=>E('option',{key:v,value:v},l)));
    const [y,m]=(date||'-').split('-');
    const maj=(ny,nm)=>this.fixerDateGarantie(cible, ny&&nm ? ny+'-'+nm : (ny||nm ? (ny||'')+'-'+(nm||'') : ''));
    const res=date && /^\d{4}-\d{2}$/.test(date) ? Logique.etatGarantie(date, ans) : null;
    const fin=res ? MOIS[res.finMois-1]+' '+res.finAn : '';
    const reponse = !res ? null
      : res.etat==='sous' ? ['#15724A','Sous garantie jusqu’en '+fin, 'Encore environ '+res.moisRestants+' mois. Si le centre confirme la panne, la réparation ou l’échange est couvert.']
      : res.etat==='limite' ? ['#9A5E00','La garantie se termine ce mois-ci ('+fin+')', 'Contactez votre centre sans attendre avec la date exacte d’achat ou de pose.']
      : ['#B30015','Garantie terminée depuis '+fin, 'La réparation fait l’objet d’un devis.'];
    return boite('#EEF6F1','#BFE5D0',[
      E('div',{key:1,style:{fontSize:'16px',fontWeight:700,marginBottom:'4px'}},Nom+(acc?' : garantie ':' est garanti ')+ans+' ans, sauf casse'),
      E('div',{key:2,style:{fontSize:'14.5px',color:'var(--ink-soft)',marginBottom:'10px'}},'Depuis quand avez-vous '+(acc?'cet accessoire':'votre processeur')+' ? '+(acc?'(date d’achat)':'(date de pose ou de remise)')),
      E('div',{key:3,style:{display:'flex',gap:'8px',flexWrap:'wrap'}},
        sel(m||'', MOIS.map((l,i)=>[String(i+1).padStart(2,'0'),l]), ev=>maj(y,ev.target.value), 'Mois'),
        sel(y||'', Array.from({length:16},(_,i)=>[String(an0-i),String(an0-i)]), ev=>maj(ev.target.value,m), 'Année')),
      reponse ? E('div',{key:4,style:{marginTop:'11px',fontSize:'14.5px',lineHeight:1.5,animation:'melRise .3s ease'}}, E('b',{style:{color:reponse[0]}},reponse[1]+'. '), reponse[2])
              : E('div',{key:5,style:{marginTop:'10px',fontSize:'13px',color:'var(--ink-soft)',lineHeight:1.45}},'Vous ne savez pas ? '+(acc?'La facture ou le numéro de série':'Le numéro de série')+' permet de retrouver la date : demandez à votre centre ou à MED-EL.')]);
  }

  MOIS_FR = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
  // La date saisie est gardée sur ce téléphone pour ne pas la redemander (commodité seulement).
  dateGarantie(cible){ const d=(this.state.garantieDates||{})[cible]; if(d!==undefined) return d;
    try{ return (JSON.parse(localStorage.getItem('medel-garantie')||'{}'))[cible]||''; }catch(_){ return ''; } }
  fixerDateGarantie(cible, val){
    this.setState(s=>{ const g={...(s.garantieDates||{}),[cible]:val};
      try{ const st=JSON.parse(localStorage.getItem('medel-garantie')||'{}'); st[cible]=val; localStorage.setItem('medel-garantie',JSON.stringify(st)); }catch(_){}
      return {garantieDates:g}; });
  }

