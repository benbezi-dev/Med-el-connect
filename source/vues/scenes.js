  // ---------- scenes ----------
  scene(kind){
    const t=this.theme(); const C={red:t.accent,ink:t.inkSoft,soft:'#CFC8C9',blue:'#2D7FF9',ok:'#1E9E5A',paper:'#fff',line:t.line};
    const stage={height:'186px',margin:'-6px -6px 18px',borderRadius:'14px',background:'linear-gradient(160deg,#FBF8F8,#F1ECEC)',border:'1px solid '+t.line,display:'flex',alignItems:'center',justifyContent:'center',position:'relative',overflow:'hidden'};
    const P=(s)=>{const g=s==='on'?'<circle cx="60" cy="55" r="9" fill="'+C.red+'"><animate attributeName="opacity" values="1;.3;1" dur="1.4s" repeatCount="indefinite"/></circle>':'<circle cx="60" cy="55" r="9" fill="'+C.soft+'"/>';return '<g><ellipse cx="60" cy="118" rx="40" ry="7" fill="rgba(0,0,0,.05)"/><rect x="34" y="30" width="52" height="60" rx="14" fill="#fff" stroke="'+C.line+'" stroke-width="2"/>'+g+'<circle cx="60" cy="55" r="15" fill="none" stroke="'+C.line+'" stroke-width="2"/><rect x="52" y="78" width="16" height="6" rx="3" fill="'+C.soft+'"/><text x="60" y="108" text-anchor="middle" font-family="Manrope" font-size="11" font-weight="700" fill="'+C.ink+'">Processeur '+(s==='on'?'allumé':'éteint')+'</text></g>';};
    const AL=(bt)=>{const led='<circle cx="60" cy="34" r="6" fill="'+C.soft+'"/>';const keys=bt?'<circle cx="46" cy="62" r="7" fill="'+C.blue+'"><animate attributeName="opacity" values="1;.2;1" dur="0.6s" repeatCount="indefinite"/></circle><circle cx="74" cy="62" r="7" fill="'+C.blue+'"><animate attributeName="opacity" values="1;.2;1" dur="0.6s" repeatCount="indefinite"/></circle>':'<circle cx="46" cy="62" r="7" fill="#fff" stroke="'+C.line+'" stroke-width="2"/><circle cx="74" cy="62" r="7" fill="#fff" stroke="'+C.line+'" stroke-width="2"/>';return '<g><ellipse cx="60" cy="118" rx="42" ry="7" fill="rgba(0,0,0,.05)"/><rect x="30" y="22" width="60" height="78" rx="16" fill="#fff" stroke="'+C.line+'" stroke-width="2"/>'+led+keys+'<circle cx="46" cy="82" r="7" fill="#fff" stroke="'+C.line+'" stroke-width="2"/><circle cx="74" cy="82" r="7" fill="#fff" stroke="'+C.line+'" stroke-width="2"/><text x="60" y="112" text-anchor="middle" font-family="Manrope" font-size="10" font-weight="700" fill="'+C.ink+'">AudioLink</text></g>';};
    const DK=(blink)=>{const led=blink?'<rect x="42" y="20" width="36" height="6" rx="3" fill="'+C.red+'"><animate attributeName="opacity" values="1;.2;1" dur="0.7s" repeatCount="indefinite"/></rect>':'';return '<g><ellipse cx="60" cy="118" rx="44" ry="7" fill="rgba(0,0,0,.05)"/><rect x="26" y="60" width="68" height="44" rx="14" fill="#fff" stroke="'+C.line+'" stroke-width="2"/>'+led+'<rect x="44" y="26" width="32" height="42" rx="11" fill="'+C.red+'" opacity=".92"/><circle cx="60" cy="46" r="8" fill="#fff" opacity=".85"/><path d="M60 26 L60 14" stroke="'+C.ink+'" stroke-width="2" stroke-linecap="round"/><circle cx="60" cy="12" r="4" fill="none" stroke="'+C.ink+'" stroke-width="2"/><text x="60" y="98" text-anchor="middle" font-family="Manrope" font-size="10" font-weight="700" fill="'+C.ink+'">Antenne posée</text></g>';};
    const RM=(valid)=>{const sc=valid?'<path d="M50 44 L57 51 L72 36" fill="none" stroke="'+C.ok+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><animate attributeName="stroke-dasharray" values="0 40;40 40" dur="0.5s" fill="freeze"/></path>':'<circle cx="60" cy="44" r="3" fill="'+C.soft+'"/><circle cx="60" cy="44" r="11" fill="none" stroke="'+C.soft+'" stroke-width="2" stroke-dasharray="3 4"><animateTransform attributeName="transform" type="rotate" from="0 60 44" to="360 60 44" dur="2s" repeatCount="indefinite"/></circle>';return '<g><ellipse cx="60" cy="118" rx="34" ry="6" fill="rgba(0,0,0,.05)"/><rect x="38" y="14" width="44" height="92" rx="13" fill="#fff" stroke="'+C.line+'" stroke-width="2"/><rect x="46" y="24" width="28" height="34" rx="6" fill="#EEF6FF" stroke="'+C.line+'"/>'+sc+'<circle cx="50" cy="72" r="5" fill="'+C.soft+'"/><circle cx="70" cy="72" r="5" fill="'+C.soft+'"/><circle cx="50" cy="90" r="5" fill="'+C.soft+'"/><circle cx="70" cy="90" r="5" fill="'+C.soft+'"/></g>';};
    const PH=(mode)=>{const inner=mode==='app'?'<rect x="40" y="30" width="40" height="8" rx="4" fill="'+C.red+'"/><rect x="40" y="46" width="40" height="6" rx="3" fill="'+C.line+'"/><rect x="40" y="58" width="28" height="6" rx="3" fill="'+C.line+'"/><rect x="40" y="78" width="40" height="13" rx="6" fill="'+C.red+'"/>':'<g><path d="M60 40 v26 M60 40 l9 7 l-9 7 M60 66 l9 -7" fill="none" stroke="'+C.blue+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="60" cy="53" r="20" fill="none" stroke="'+C.blue+'" stroke-width="2" opacity=".5"><animate attributeName="r" values="14;26;14" dur="1.8s" repeatCount="indefinite"/><animate attributeName="opacity" values=".5;0;.5" dur="1.8s" repeatCount="indefinite"/></circle></g>';return '<g><rect x="34" y="12" width="52" height="96" rx="13" fill="#fff" stroke="'+C.line+'" stroke-width="2"/><rect x="50" y="16" width="20" height="4" rx="2" fill="'+C.line+'"/>'+inner+'<text x="60" y="104" text-anchor="middle" font-family="Manrope" font-size="9" font-weight="700" fill="'+C.ink+'">'+(mode==='app'?'AudioKey':'Bluetooth')+'</text></g>';};
    const SU=()=>'<g><circle cx="60" cy="56" r="34" fill="'+C.ok+'" opacity=".12"/><circle cx="60" cy="56" r="24" fill="'+C.ok+'"/><path d="M49 56 l7 7 l16 -16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><animate attributeName="stroke-dasharray" values="0 50;50 50" dur="0.5s" fill="freeze"/></path></g>';
    // Scènes animées des parcours AudioStream / AudioLink : boucles SMIL de 3 s,
    // chaque geste du tutoriel MED-EL rejoué en accéléré.
    const T=(x,y,s)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="Manrope" font-size="'+(s||10)+'" font-weight="700" fill="'+C.ink+'">';
    const loop=(vals,kt,attr)=>'<animate attributeName="'+(attr||'opacity')+'" values="'+vals+'" keyTimes="'+kt+'" dur="3s" repeatCount="indefinite"/>';
    const COV=()=>'<g><ellipse cx="60" cy="120" rx="34" ry="6" fill="rgba(0,0,0,.05)"/>'
      +'<path d="M54 22 C54 8 76 6 78 22" fill="none" stroke="'+C.soft+'" stroke-width="5" stroke-linecap="round"/>'
      +'<rect x="46" y="20" width="36" height="46" rx="13" fill="#fff" stroke="'+C.line+'" stroke-width="2"/>'
      +'<circle cx="64" cy="34" r="4" fill="'+C.ok+'" opacity="0">'+loop('0;0;1;.25;1','0;.55;.65;.8;1')+'</circle>'
      +'<rect x="50" y="62" width="28" height="30" rx="6" fill="'+C.paper+'" stroke="'+C.line+'" stroke-width="2" stroke-dasharray="3 3"/>'
      +'<g><animateTransform attributeName="transform" type="translate" values="0 38;0 38;0 0;0 0" keyTimes="0;.2;.55;1" dur="3s" repeatCount="indefinite"/>'
      +'<rect x="46" y="60" width="36" height="40" rx="11" fill="'+C.red+'"/><path d="M56 74 l8 6 l-8 6" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'+'</g>'
      +T(60,128)+'Glisser jusqu’au bout</text></g>';
    const ADP=()=>'<g><ellipse cx="56" cy="118" rx="38" ry="6" fill="rgba(0,0,0,.05)"/>'
      +'<circle cx="52" cy="62" r="34" fill="#fff" stroke="'+C.line+'" stroke-width="2"/><circle cx="52" cy="62" r="20" fill="none" stroke="'+C.soft+'" stroke-width="2"/>'
      +'<rect x="82" y="56" width="8" height="12" rx="2" fill="'+C.soft+'"/>'
      +'<circle cx="52" cy="40" r="3.5" fill="'+C.ok+'" opacity="0">'+loop('0;0;1;.25;1','0;.55;.65;.8;1')+'</circle>'
      +'<g><animateTransform attributeName="transform" type="translate" values="26 0;26 0;0 0;0 0" keyTimes="0;.2;.55;1" dur="3s" repeatCount="indefinite"/>'
      +'<rect x="86" y="52" width="24" height="20" rx="6" fill="'+C.red+'"/><rect x="80" y="58" width="8" height="8" rx="1.5" fill="'+C.red+'"/></g>'
      +T(60,126)+'Brancher l’adaptateur</text></g>';
    const PAIR=()=>{ let w='';
      [0,1,2].forEach(i=>{ w+='<path d="M'+(46+i*8)+' 50 q4 10 0 20" fill="none" stroke="'+C.blue+'" stroke-width="3" stroke-linecap="round" opacity="0">'
        +'<animate attributeName="opacity" values="0;1;0" dur="1.2s" begin="'+(i*0.3)+'s" repeatCount="indefinite"/></path>'; });
      return '<g><ellipse cx="60" cy="118" rx="46" ry="6" fill="rgba(0,0,0,.05)"/>'
        +'<rect x="14" y="44" width="26" height="34" rx="10" fill="#fff" stroke="'+C.line+'" stroke-width="2"/><circle cx="27" cy="54" r="3.5" fill="'+C.red+'">'+loop('1;.2;1','0;.5;1')+'</circle>'
        +w+'<rect x="72" y="18" width="38" height="78" rx="10" fill="#fff" stroke="'+C.line+'" stroke-width="2"/><rect x="84" y="22" width="14" height="3" rx="1.5" fill="'+C.line+'"/>'
        +'<path d="M91 44 v20 M91 44 l7 5 l-7 5 M91 64 l7 -5" fill="none" stroke="'+C.blue+'" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'
        +'<rect x="78" y="74" width="26" height="10" rx="5" fill="'+C.ok+'" opacity="0">'+loop('0;0;1;1','0;.6;.7;1')+'</rect>'
        +'<path d="M86 79 l3.5 3.5 l7 -7" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity="0">'+loop('0;0;1;1','0;.6;.7;1')+'</path>'
        +T(60,126)+'Jumelage</text></g>'; };
    const NOM=()=>{ let l=''; 'MAMIE'.split('').forEach((c,i)=>{ const k=(0.1+i*0.12).toFixed(2); l+='<tspan opacity="0">'+c+loop('0;0;1;1',('0;'+k+';'+(+k+0.02).toFixed(2)+';1'))+'</tspan>'; });
      return '<g><rect x="30" y="10" width="60" height="100" rx="13" fill="#fff" stroke="'+C.line+'" stroke-width="2"/><rect x="50" y="14" width="20" height="4" rx="2" fill="'+C.line+'"/>'
        +T(60,38,8)+'Nom (7 lettres max)</text><rect x="38" y="46" width="44" height="18" rx="5" fill="'+C.paper+'" stroke="'+C.blue+'" stroke-width="2"/>'
        +'<text x="42" y="59" font-family="Manrope" font-size="11" font-weight="800" fill="'+C.ink+'" letter-spacing="1">'+l+'</text>'
        +'<rect x="38" y="76" width="44" height="13" rx="6" fill="'+C.red+'"/>'+T(60,85,7).replace(C.ink,'#fff')+'Save</text>'
        +'<circle cx="60" cy="82" r="10" fill="none" stroke="'+C.red+'" stroke-width="2" opacity="0">'+loop('0;0;.8;0','0;.75;.85;1')+'</circle>'
        +T(60,126)+'5 lettres : accepté !</text></g>'; };
    const WAV=(x,y,dir)=>{ let w=''; [0,1,2].forEach(i=>{ const r=6+i*6; w+='<path d="M'+x+' '+(y-r)+' a'+r+' '+r+' 0 0 '+(dir>0?1:0)+' 0 '+(2*r)+'" fill="none" stroke="'+C.red+'" stroke-width="2.4" stroke-linecap="round" opacity="0"><animate attributeName="opacity" values="0;.9;0" dur="1.5s" begin="'+(dir>0?i:2-i)*0.25+'s" repeatCount="indefinite"/></path>'; }); return w; };
    const TV=()=>'<g><ellipse cx="60" cy="120" rx="48" ry="6" fill="rgba(0,0,0,.05)"/>'
      +'<rect x="8" y="16" width="62" height="42" rx="5" fill="'+C.ink+'"/><rect x="12" y="20" width="54" height="34" rx="3" fill="#3B4A63"><animate attributeName="fill" values="#3B4A63;#5B6F94;#3B4A63" dur="3s" repeatCount="indefinite"/></rect><rect x="34" y="58" width="10" height="8" fill="'+C.ink+'"/>'
      +'<path d="M40 66 C40 92 60 94 66 98" fill="none" stroke="'+C.soft+'" stroke-width="3" stroke-dasharray="5 4"><animate attributeName="stroke-dashoffset" values="18;0" dur="0.8s" repeatCount="indefinite"/></path>'
      +'<rect x="66" y="88" width="40" height="20" rx="7" fill="#fff" stroke="'+C.line+'" stroke-width="2"/><rect x="76" y="66" width="20" height="26" rx="6" fill="'+C.red+'" opacity=".92"/>'
      +WAV(96,52,1)+T(60,128)+'TV → station</text></g>';
    const MIC=()=>'<g><ellipse cx="60" cy="120" rx="44" ry="6" fill="rgba(0,0,0,.05)"/>'
      +'<circle cx="20" cy="40" r="9" fill="'+C.soft+'"/><path d="M6 78 q14 -26 28 0" fill="'+C.soft+'"/>'
      +WAV(40,48,1)+'<rect x="66" y="24" width="40" height="62" rx="12" fill="#fff" stroke="'+C.line+'" stroke-width="2"/>'
      +'<circle cx="86" cy="62" r="8" fill="'+C.red+'">'+loop('1;.45;1','0;.5;1')+'</circle><path d="M86 57 v6 M83 61 a3 3 0 0 0 6 0" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>'
      +T(60,128)+'Micro à distance</text></g>';
    const APL=()=>'<g><ellipse cx="60" cy="120" rx="34" ry="6" fill="rgba(0,0,0,.05)"/>'
      +'<g><animateTransform attributeName="transform" type="rotate" values="0 60 60;-7 60 60;7 60 60;-7 60 60;0 60 60;0 60 60" keyTimes="0;.08;.16;.24;.32;1" dur="3s" repeatCount="indefinite"/>'
      +'<rect x="40" y="18" width="40" height="80" rx="11" fill="#fff" stroke="'+C.line+'" stroke-width="2"/><circle cx="60" cy="48" r="11" fill="'+C.ok+'"/>'
      +'<path d="M55 44 q0 9 9 9 l2 -3 l-3 -2 l-1.6 1.4 q-3 -1.6 -4.4 -4.4 l1.4 -1.6 l-2 -3 z" fill="#fff"/><rect x="48" y="74" width="24" height="10" rx="5" fill="'+C.ok+'"/></g>'
      +WAV(86,56,1)+T(60,128)+'Le son arrive !</text></g>';
    const M={off:()=>P('off'),on:()=>P('on'),audiolink:()=>AL(false),'audiolink-bt':()=>AL(true),dock:()=>DK(false),'dock-blink':()=>DK(true),remote:()=>RM(false),'remote-ok':()=>RM(true),'phone-bt':()=>PH('bt'),'phone-app':()=>PH('app'),success:SU,'as-cover':COV,'as-adapter':ADP,pair:PAIR,nom:NOM,tv:TV,micro:MIC,appel:APL};
    const g = M[kind] ? M[kind]() : '';
    if(!g) return null;
    return React.createElement('div',{style:stage},
      React.createElement('svg',{viewBox:'0 0 120 130',style:{width:'auto',height:'150px',overflow:'visible',animation:'melScene .5s cubic-bezier(.2,.8,.2,1)'},dangerouslySetInnerHTML:{__html:g}}));
  }

  icon(name){ return this.H(this.I[name]); }

