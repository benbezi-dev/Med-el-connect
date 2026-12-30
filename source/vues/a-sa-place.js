  // ---------- la pièce à sa place ----------
  // SONNET 2 et 3 : l'appareil dessiné, la pièce concernée entourée là où elle se monte.
  // `quoi` : zone de l'arbre de diagnostic ou pièce de source/donnees/pieces.json.
  ZONES_PLACE = { battery:'alimentation', coil:'antenne-dl', coil_magnet:'antenne-dl', antenna_zone:'antenne-dl', mic_cover:'micros', microphones:'micros', body:'processeur' };
  NOMS_PLACE = { alimentation:'les piles ou la batterie, sous le couvercle', 'antenne-dl':'l’antenne', micros:'les microphones et leur protection, sur le dessus', processeur:'le processeur' };
  aPlace(){ return ['s2','s3'].includes(this.state.appareil); }
  dessinPlace(quoi){
    const s3=this.state.appareil==='s3', ouvert=['alimentation','adaptateur-pile','batterie-pro','adaptateur-batterie'].includes(quoi);
    const px=s3?29:22, py=s3?158:140, ax=132, ay=262, r=48;
    const rouge='fill="#E2001A" fill-opacity=".16" stroke="#E2001A" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
    const alim='<rect x="-34" y="'+(quoi==='adaptateur-batterie'?186:204)+'" width="68" height="'+(quoi==='adaptateur-batterie'?28:114)+'" rx="'+(quoi==='adaptateur-batterie'?9:28)+'" '+rouge+'/>';
    const cercle='<circle cx="'+ax+'" cy="'+ay+'" r="'+(r+5)+'" '+rouge+'/>';
    const corps=(m)=>s3?this.dessinSonnet3(m):this.dessinSonnet2(m);
    const batterie='<path d="M-26 214Q-26 206-18 206H18Q26 206 26 214V286A26 26 0 0 1-26 286Z" fill="#1F1B1D" stroke="#6B6467" stroke-width="2"/><path d="M3 232L-11 254H-1L-5 274L13 248H2Z" fill="#FFD25E"/>';
    const marque={
      'couvre-boitier':'<rect x="-36" y="'+(s3?143:160)+'" width="72" height="'+(s3?174:157)+'" rx="33" '+rouge+'/>',
      'adaptateur-pile':alim, 'batterie-pro':alim, 'adaptateur-batterie':alim, alimentation:alim,
      'antenne-dl':cercle, 'cache-antenne':cercle,
      'cable-antenne':'<path d="M'+(px+4)+' '+py+'L'+(px+22)+' '+(py+40)+'C'+(px+30)+' '+(py+72)+' '+(ax-46)+' '+(py+66)+' '+(ax-38)+' '+(py+38)+'C'+(ax-30)+' '+(py+8)+' '+ax+' '+(py+10)+' '+ax+' '+(ay-r-10)+'" fill="none" stroke="#E2001A" stroke-width="18" stroke-opacity=".32" stroke-linecap="round"/>',
      micros:'<path d="M-90 110C-66 92-24 94 6 113" fill="none" stroke="#E2001A" stroke-width="24" stroke-opacity=".32" stroke-linecap="round"/>',
      processeur:'<path d="M-98 126C-80 96-44 92-12 100C22 110 38 146 37 200H-37C-38 172-46 156-62 155L-84 160Z" '+rouge+'/>' }[quoi];
    return '<svg viewBox="-140 84 336 242" role="img" aria-label="L’appareil, la pièce concernée entourée en rouge" style="width:100%;height:100%;display:block">'
      +(this.antenneSonnet(px,py,ax,ay,r)+corps({manchon:ouvert?null:'plein',piles:quoi!=='batterie-pro'})+(quoi==='batterie-pro'||quoi==='adaptateur-batterie'?batterie:'')).replace(/<g data-g="led">.*?<\/g>/,'')
      +'<g style="animation:melVoyant 1.8s ease-in-out infinite">'+(marque||'')+'</g></svg>';
  }
  placeEl(quoi,h){ return React.createElement('div',{style:{width:'100%',height:h},dangerouslySetInnerHTML:{__html:this.dessinPlace(quoi)}}); }
  placeZone(node){ const z=(node&&node.zones)||[]; return this.aPlace() && !node.objet3d ? this.ZONES_PLACE[z[0]]||null : null; }
