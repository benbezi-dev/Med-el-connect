  // ---------- SONNET 2, SONNET 3 et RONDO 3, dessins maison réutilisables ----------
  // Proportions relevées sur les appareils. SONNET : vus de côté, coude à gauche, axe des piles sur x = 0.
  // Ils occupent x -125 à 35 et y 103 à 316. L'antenne et son câble ne sont pas représentés.
  // manchon : 'plein', 'audiostream' (SONNET 1 et 2 seulement) ou null (ouvert).
  // piles : montre les piles, sinon les logements vides et leur contact doré.
  socleSonnet(piles){
    const logement=(y,r)=>'<circle cx="0" cy="'+y+'" r="'+r+'" fill="#121011" stroke="#6B6467" stroke-width="2"/>'
      +(piles?'<circle cx="0" cy="'+y+'" r="'+(r-4)+'" fill="#CFCBCC" stroke="#F4F1F0" stroke-width="1.600"/><circle cx="0" cy="'+y+'" r="'+(r-9)+'" fill="none" stroke="#A59EA0" stroke-width="1.400"/>'
        :'<path transform="translate(0 '+y+')" d="M-13-9Q-9 3 7 4" fill="none" stroke="#D9A83A" stroke-width="5.500" stroke-linecap="round"/>');
    return '<path d="M-27 184H27V286A27 24 0 0 1-27 286Z" fill="#2B2628" stroke="#5F585B" stroke-width="1.600"/>'+logement(240,22)+logement(286,21);
  }
  etiquetteSonnet(fond,encre){ return '<path d="M-29 190V184Q-24 162 0 161T29 184V190Z" fill="'+fond+'"/><path d="M-19 172H15M-19 180H19" stroke="'+encre+'" stroke-width="2" stroke-dasharray="7 3 12 3"/><path d="M-29 191H29" stroke="#6B6467" stroke-width="2"/>'; }
  temoinSonnet(x,y,halo){ return '<g data-g="led"><circle cx="'+x+'" cy="'+y+'" r="12" fill="'+halo+'" opacity=".4"/><circle cx="'+x+'" cy="'+y+'" r="5.500" fill="'+(halo==='#fff'?'#fff':'#1E9E5A')+'"/></g>'; }

  dessinSonnet2({manchon='plein',piles=true}={}){
    return this.socleSonnet(piles)+this.etiquetteSonnet('#1A1718','#A39B9E')
      +'<path d="M-93 128C-105 142-110 158-107 178Q-105 194-101 204A5.500 5.500 0 0 0-90 202Q-93 188-93 177C-93 166-88 158-78 152Z" fill="#fff" fill-opacity=".78" stroke="#A79FA1" stroke-width="2" stroke-linejoin="round"/><path d="M-98 150Q-102 164-99 184" fill="none" stroke="#C9C2C3" stroke-width="2.500" stroke-linecap="round"/>'
      +'<path d="M29 192V182C29 157 19 133-5 119C-24 110-42 105-58 105C-75 106-87 116-96 129L-79 153C-73 148-66 147-59 148C-42 150-30 160-29 182V192Q-27 164 0 163T29 192Z" fill="#1F1B1D"/>'
      +'<path d="M17 145C8 131-8 121-26 116C-46 110-64 109-76 118" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round" opacity=".28"/><path d="M-89 125L-73 150" stroke="#5F585B" stroke-width="1.600"/>'
      // Sur la tranche du dessus, vus de profil : un microphone, le voyant, l'autre microphone (place montrée par l'auteur, SAV).
      +'<path d="M-80 114L-72 108.500M-20 111.500L-11 115.500" stroke="#8C8386" stroke-width="4" stroke-dasharray="2 1.600"/>'
      +'<g transform="translate(-37 106.500) rotate(11)"><rect x="-8" y="-3" width="16" height="6" rx="3" fill="#6B6467" stroke="#1F1B1D" stroke-width="1.200"/><g data-g="led"><path d="M-16-7L-22-15M0-10V-21M16-7L22-15" stroke="#1E9E5A" stroke-width="3.500" stroke-linecap="round"/><rect x="-8" y="-3.500" width="16" height="7" rx="3.500" fill="#2FD37C" stroke="#fff" stroke-width="1.400"/></g></g>'
      +(manchon?'<g data-g="couv"><rect x="-31" y="163" width="62" height="151" rx="28" '+(manchon==='audiostream'
        ?'fill="#fff" stroke="#A79FA1" stroke-width="2.500"/><path transform="translate(0 238) scale(1.500)" d="'+this.BT+'" fill="none" stroke="#1F5FC4" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>'
        :'fill="#262123" stroke="#6B6467" stroke-width="2"/><path d="M-22 196V188Q-21 175-9 172" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".35"/>')+'</g>':'');
  }

  // Le verrou du manchon : pièce en relief en bas du bord intérieur (confirmé par l'auteur, SAV).
  // Bouton tactile : MED-EL le cite sans texte sur sa place, il n'est donc pas dessiné.
  // Place du voyant du SONNET 3 : supposée, comme dans l'ancien dessin.
  dessinSonnet3({manchon='plein',piles=true}={}){
    return this.socleSonnet(piles)+this.etiquetteSonnet('#F7F4F2','#8C8386')
      +'<path d="M-94 123C-108 138-116 156-120 178L-124 199A9 9 0 1 0-109 203L-104 180C-101 166-95 157-85 152Z" fill="#fff" fill-opacity=".62" stroke="#A79FA1" stroke-width="2" stroke-linejoin="round"/><path d="M-99 140Q-109 156-113 180" fill="none" stroke="#BDB5B7" stroke-width="2.500" stroke-linecap="round"/>'
      +'<path d="M31 192V180C31 148 14 122-8 111C-24 104-40 102-56 104C-73 107-85 114-95 123L-85 153C-79 151-73 151-66 152C-45 154-31 164-31 184V192Q-29 161 0 160T31 192Z" fill="#fff" stroke="#A79FA1" stroke-width="2" stroke-linejoin="round"/>'
      +'<path d="M18 137C5 120-14 113-36 112C-54 111-70 114-84 122" fill="none" stroke="#D8D1D2" stroke-width="2" stroke-linecap="round"/><circle cx="-82" cy="138" r="2.600" fill="#4A4346"/>'
      +this.temoinSonnet(-8,136,'#1E9E5A')
      +(manchon?'<g data-g="couv"><path data-g="verrou" d="M-32 270q-6 2-6 8v10q0 6 7 8" fill="#EDE8E6" stroke="#A79FA1" stroke-width="2"/><rect x="-33" y="146" width="66" height="168" rx="31" fill="#fff" stroke="#A79FA1" stroke-width="2"/><path d="M23 178V276" stroke="#E6E0DF" stroke-width="4" stroke-linecap="round"/></g>':'');
  }

  // Vu de face, centré sur 0 : x -56 à 56, y -72 à 68. Prise en bas (« rubber socket cover » de MED-EL).
  // Couvercle retiré : bouton marche-arrêt au centre (place écrite par MED-EL) ; barre du voyant
  // principal et deux orifices des microphones reconnus d'après la liste MED-EL, place déduite.
  dessinRondo3({couvercle=true}={}){
    const coque='M0-72C35-72 55.500-44 55.500-6C55.500 40 38 68 0 68C-38 68-55.500 40-55.500-6C-55.500-44-35-72 0-72Z', bord='" fill="#1F1B1D" stroke="#6B6467" stroke-width="2"/>';
    if(!couvercle) return '<path d="'+coque+bord+'<path data-g="voyant" d="M-10-62H10" stroke="#D9D3D4" stroke-width="3" stroke-linecap="round"/>'
      +'<path d="M-27-53H27Q31-53 32-49L34-29Q34-24 29-24H-29Q-34-24-34-29L-32-49Q-31-53-27-53Z" fill="#0F0D0E" stroke="#4A4346" stroke-width="1.600"/>'
      +[-16,16].map(x=>'<circle cx="'+x+'" cy="-38" r="8.500" fill="#2B2628" stroke="#8C8386" stroke-width="1.800"/><circle cx="'+x+'" cy="-38" r="2.600" fill="#CFCBCC"/>').join('')
      +'<path data-g="bouton-marche" d="M-14 5H14Q19 5 18.500 10L16.500 29Q16 35 10 35H-10Q-16 35-16.500 29L-18.500 10Q-19 5-14 5Z" fill="#3A3335" stroke="#8C8386" stroke-width="1.800"/><circle cy="18" r="7" fill="none" stroke="#A79FA1" stroke-width="1.800"/>';
    // Points en creux : pleins en haut, de plus en plus rares vers le bas.
    let points='';
    for(let l=0;l<10;l++) for(let c=-9;c<=9;c++){ const x=c*5.4, y=-65+l*5.4;
      if((x/50)**2+((y+4)/64)**2>1||(l>7&&(c*c+l)%3)||(Math.abs(Math.abs(c)-3)<1&&l===5)) continue; points+='M'+x.toFixed(1)+' '+y.toFixed(1)+'h.01'; }
    return '<path d="'+coque+bord+'<path d="'+points+'" stroke="#857C7F" stroke-width="2" stroke-linecap="round"/>'
      +[-16.2,16.2].map(x=>'<path d="M'+(x-2.2)+'-40.200h.01M'+(x+2.2)+'-40.200h.01M'+(x-2.2)+'-35.800h.01M'+(x+2.2)+'-35.800h.01" stroke="#000" stroke-width="3.600" stroke-linecap="square"/>').join('')
      +'<path d="M-46 14C-41 38-26 56-8 60" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round" opacity=".18"/>';
  }
