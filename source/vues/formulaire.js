  // ---------- form ----------
  // Le formulaire s'ouvre avec le processeur choisi ; le texte déjà saisi est gardé.
  ecrireAuSav=()=>{ const a=this.appareil(); this.setState(s=>({form:{...s.form,modele:s.form.modele||(a?a.nom:''),err:''}})); this.go('help'); };
  // Questions, réponses et conclusion du diagnostic suivi, relues dans le parcours.
  resumeDiagnostic(){ return Logique.resumeDiagnostic(this.DATA, this.state.stack); }
  setF=(k)=>(e)=>{ const v=e.target.value; this.setState(s=>({form:{...s.form,[k]:v}})); };
  setUrg=(u)=>this.setState(s=>({form:{...s.form,urgency:u}}));
  gather(){ const f=this.state.form; return {nom:f.nom.trim(),mail:f.mail.trim(),tel:f.tel.trim(),modele:f.modele,desc:f.desc.trim()}; }
  validate(d){ if(!d.desc&&!this.resumeDiagnostic().length) return 'Merci de décrire votre besoin.'; if(!d.mail&&!d.tel) return 'Indiquez au moins un mail ou un téléphone de rappel.'; return ''; }
  bodyText(d){ const L=['Demande d\u2019aide \u2014 MED-EL Connect','']; if(d.nom)L.push('Nom : '+d.nom); if(d.mail)L.push('Mail de rappel : '+d.mail); if(d.tel)L.push('Téléphone de rappel : '+d.tel); if(d.modele)L.push('Matériel : '+d.modele); if(this.texteOreilles())L.push('Oreille : '+this.texteOreilles()); L.push('Urgence : '+(this.state.form.urgency||'non précisée')); if(d.desc)L.push('','Besoin :',d.desc); const diag=this.resumeDiagnostic(); if(diag.length)L.push('','Auto-diagnostic :',...diag); return L.join('\n'); }
  sendMail=()=>{ const d=this.gather(),e=this.validate(d); if(e){this.setState(s=>({form:{...s.form,err:e}}));return;} this.setState(s=>({form:{...s.form,err:''}})); const subj=encodeURIComponent('Demande d\u2019aide \u2014 '+(d.modele||'MED-EL')+(this.state.form.urgency==='forte'?' [URGENT]':'')); window.location.href='mailto:'+this.CONTACT.email+'?subject='+subj+'&body='+encodeURIComponent(this.bodyText(d)); };
  sendSms=()=>{ const d=this.gather(),e=this.validate(d); if(e){this.setState(s=>({form:{...s.form,err:e}}));return;} this.setState(s=>({form:{...s.form,err:''}})); const sep=/iphone|ipad|mac/i.test(navigator.userAgent)?'&':'?'; window.location.href='sms:'+this.CONTACT.mobile+sep+'body='+encodeURIComponent(this.bodyText(d)); };
  formVM(node){
    const f=this.state.form;
    const inputStyle={ fontFamily:'inherit', fontSize:'16px', color:'var(--ink)', background:'var(--card-bg)', border:'1px solid var(--line)', borderRadius:'13px', padding:'13px 14px', width:'100%', transition:'.18s' };
    const urg=[['faible','Faible'],['moyenne','Moyenne'],['forte','Forte']];
    const urgBtns=urg.map(u=>({ label:u[1], onClick:()=>this.setUrg(u[0]),
      style:{ flex:1, fontFamily:'inherit', fontWeight:700, fontSize:'14px', borderRadius:'12px', padding:'12px', cursor:'pointer',
        background: f.urgency===u[0]?'var(--accent)':'var(--card-bg)', color: f.urgency===u[0]?'#fff':'var(--ink-soft)',
        border:'1px solid '+(f.urgency===u[0]?'var(--accent)':'var(--line)') } }));
    return { form:{ titleEl:this.H(node.title), lede:node.lede, nom:f.nom, mail:f.mail, tel:f.tel, modele:f.modele, desc:f.desc, err:f.err, urgBtns,
        diag:this.resumeDiagnostic().map(t=>({t})), hasDiag:this.resumeDiagnostic().length>0 },
      contact:this.CONTACT, inputStyle, textareaStyle:{...inputStyle, resize:'vertical', minHeight:'96px', lineHeight:1.5},
      onFnom:this.setF('nom'), onFmail:this.setF('mail'), onFtel:this.setF('tel'), onFmodele:this.setF('modele'), onFdesc:this.setF('desc'),
      onSendMail:this.sendMail, onSendSms:this.sendSms };
  }

