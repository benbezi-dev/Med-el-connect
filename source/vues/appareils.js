  // ---------- processeurs ----------
  // `connecte` liste les parcours de connectivité ouverts pour ce processeur.
  // Ces compatibilités viennent du contenu déjà écrit dans l'assistant ; celles
  // qui n'y figuraient pas ne sont PAS devinées : voir APPAREILS.r2 et la note
  // `aucuneConnectivite`.
  APPAREILS = DONNEES.appareils;

  // Rep\u00e8res des pi\u00e8ces d\u00e9tach\u00e9es, m\u00eame format que APPAREILS.reperes, index\u00e9s par
  // cl\u00e9 d'image. Aucun \u00e9cran n'affiche encore ces visuels : la table attend
  // qu'un n\u0153ud les montre. Source : page officielle « SONNET Mini Battery Pack ».
  REPERES_PIECES = DONNEES['reperes-pieces'];

  appareil(){ return this.APPAREILS[this.state.appareil] || null; }
  // L'arbre d'auto-diagnostic ne couvre que le Rondo 3 et la gamme Sonnet.
  racineDiag(){
    const a=this.appareil(); if(!a) return 'sans_diag';
    if(this.state.appareil==='r2') return 'sans_diag';
    const base = a.fam==='Rondo' ? 'rondo3_root' : 'sonnet_root';
    return (this.estPro()?'pro_':'patient_')+base;
  }
  estPro(){ return this.state.profil==='pro'; }

