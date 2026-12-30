  // ---------- « Où est le voyant ? » ----------
  // Schémas maison, d'après les indications du SAV : vue de dessus pour le SONNET 2,
  // de côté pour le SONNET 3. La place du voyant du SONNET 1 n'est pas renseignée,
  // donc rien ne s'affiche pour lui.
  DESSINS_VOYANT = {
    s2:'<rect x="6" y="46" width="52" height="28" rx="12" fill="#F4F1F0" stroke="#B9B2AC" stroke-width="2"/>'
      +'<path d="M46 34 H262 Q294 36 294 60 Q294 84 262 86 H46 Z" fill="#2B2628"/>'
      +'<g fill="none" stroke="#A79F9B" stroke-width="4" stroke-dasharray="10 7.3"><circle cx="92" cy="60" r="11"/><circle cx="222" cy="60" r="11"/></g>'
      +'<g class="v"><ellipse cx="164" cy="60" rx="30" ry="21" fill="#FFFFFF" opacity=".35"/><rect x="146" y="50" width="36" height="20" rx="10" fill="#FFFFFF" stroke="#fff" stroke-width="2"/></g>'
      +'<g stroke="#6F6663" stroke-width="2"><path d="M92 90 V104 M222 90 V104"/></g>'
      +'<path d="M164 44 V22" stroke="#E2001A" stroke-width="3"/>'
      +'<g font-family="inherit" font-weight="700" font-size="14" text-anchor="middle"><text x="164" y="16" fill="#C10016">Voyant</text><g fill="#5B5350"><text x="92" y="119">Microphone</text><text x="222" y="119">Microphone</text></g></g>',
    s3:'<path d="M150 14 C214 8 262 40 266 124 H206 C204 92 190 74 156 72 Z" fill="#F4F1F0" stroke="#B9B2AC" stroke-width="2.5"/>'
      +'<path d="M150 14 L156 72 C128 74 116 90 112 116 Q104 126 95 116 C92 62 108 20 150 14 Z" fill="#DCEBF2" fill-opacity=".75" stroke="#8FA9B5" stroke-width="2.5"/>'
      +'<g class="v"><circle cx="136" cy="44" r="19" fill="#fff" opacity=".9"/><circle cx="136" cy="44" r="9" fill="#fff" stroke="#E2001A" stroke-width="3.5"/></g>'
      +'<path d="M116 40 L72 28" stroke="#E2001A" stroke-width="3"/>'
      +'<g font-family="inherit" font-weight="700" font-size="14"><text x="66" y="30" text-anchor="end" fill="#C10016">Voyant</text><g fill="#5B5350"><text x="86" y="84" text-anchor="end">Corne</text><text x="86" y="101" text-anchor="end">transparente</text></g></g>',
  };
  voyantEl(){
    const E=React.createElement, a=this.appareil(), dessin=a && this.DESSINS_VOYANT[this.state.appareil];
    if(!a || !a.voyant || !dessin) return null;
    return E('div',{style:{background:'var(--card-bg)',border:'1px solid var(--line)',borderRadius:'16px',padding:'15px',margin:'0 0 14px'}},
      E('b',{style:{display:'block',fontSize:'16px'}},'Où est le voyant du '+a.nom+' ?'),
      E('p',{style:{margin:'4px 0 12px',fontSize:'15px',lineHeight:1.5,color:'var(--ink-soft)'}}, a.voyant+'.'),
      E('svg',{viewBox:this.state.appareil==="s3"?"-14 0 300 128":"0 0 300 128", role:'img', 'aria-label':'Schéma : '+a.voyant, style:{width:'100%',maxWidth:'380px',display:'block',margin:'0 auto'},
        dangerouslySetInnerHTML:{__html:dessin.replace(/class="v"/g,'style="animation:melVoyant 1.6s ease-in-out infinite"')}}));
  }
