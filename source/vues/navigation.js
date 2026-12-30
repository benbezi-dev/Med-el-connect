  // ---------- helpers ----------
  H(html, tag='span'){ return React.createElement(tag,{dangerouslySetInnerHTML:{__html:html}}); }
  // window.__medel : accès au composant pour les contrôles automatiques (sans effet pour l'utilisateur).
  setMainRef = (el)=>{ this._main = el; window.__medel = this; };

  componentDidUpdate(prevProps, prevState){
    // Le runtime n'appelle pas toujours ce hook avec prevState : on garde le
    // compteur de navigation de notre côté, sinon l'animation d'entrée ne part
    // jamais et chaque mise à jour lève une erreur.
    const navPrec = prevState ? prevState.nav : this._navPrec;
    this._navPrec = this.state.nav;
    if(navPrec !== this.state.nav){ window.scrollTo(0,0); this.animateMain(); }
    prevState = prevState || this.state;
    const doneNow=this.isDoneNow();
    if(doneNow && !this._wasDone) this.fireConfetti();
    this._wasDone=doneNow;
    this.enregistrerProgression();
  }
  animateMain(){
    const el=this._main; if(!el) return;
    if(matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    // apple.com-style reveal: vertical fade-up, signature ease, light stagger
    const ease='cubic-bezier(.28,.11,.32,1)';
    // <main> contient la vue 3D puis l'écran : on anime les blocs de l'écran,
    // et la vue comme un bloc à part entière.
    const blocs=[...el.children];
    const ecran=blocs[blocs.length-1];
    const kids=[...blocs.slice(0,-1), ...(ecran && ecran.children.length ? [...ecran.children] : [ecran||el])];
    kids.forEach((k,i)=>{
      k.animate(
        [{opacity:0,transform:'translate3d(0,14px,0)'},{opacity:1,transform:'none'}],
        {duration:420,delay:Math.min(i*45,180),easing:ease,fill:'backwards'}
      );
    });
  }

  // ---------- navigation ----------
  go=(key,memo)=>this.setState(s=>({...(memo||{}),stack:[...s.stack,key],stepIndex:0,dir:1,nav:s.nav+1,helpOpen:false,carteZone:null}));
  back=()=>this.setState(s=> s.stack.length>1?{stack:s.stack.slice(0,-1),stepIndex:0,dir:-1,nav:s.nav+1,helpOpen:false}:s);
  home=()=>this.setState(s=>({stack:['home'],stepIndex:0,dir:-1,nav:s.nav+1,helpOpen:false,profil:null,appareil:null}));
  jumpTrail=(i)=>this.setState(s=>({stack:s.stack.slice(0,i+1),stepIndex:0,dir:-1,nav:s.nav+1,helpOpen:false}));
  setPlatform=(p)=>this.setState(s=>({platform:p,stepIndex:0,dir:1,nav:s.nav+1}));
  toggleHelp=()=>this.setState(s=>({helpOpen:!s.helpOpen}));
  toggleInstall=()=>this.setState(s=>({installOpen:!s.installOpen}));
  closeInstall=()=>this.setState(s=>({installOpen:false}));
  _ensureBip(){ if(this._bipInit) return; if(typeof window==='undefined') return; this._bipInit=true; this._bip=this._bip||null;
    try{ window.addEventListener('beforeinstallprompt',(e)=>{ e.preventDefault(); this._bip=e; try{ this.setState(s=>({installOpen:s.installOpen})); }catch(_){} }); }catch(_){}
  }
  platformInfo(){
    var ua=(typeof navigator!=='undefined'?navigator.userAgent:'')||'';
    var isIOS=/iphone|ipad|ipod/i.test(ua)||(/Macintosh/i.test(ua)&&typeof navigator!=='undefined'&&navigator.maxTouchPoints>1);
    var isMac=/Macintosh/i.test(ua)&&!(typeof navigator!=='undefined'&&navigator.maxTouchPoints>1);
    var isAndroid=/android/i.test(ua);
    if(isIOS)return{os:'ios'}; if(isAndroid)return{os:'android'}; if(isMac)return{os:'mac'}; return{os:'desktop'};
  }
  doNativeInstall=()=>{ var e=this._bip; if(e){ e.prompt(); e.userChoice&&e.userChoice.then(()=>{ this._bip=null; this.closeInstall(); }); } };
  _installVM(){ var os=this.platformInfo().os;
    // Le gabarit affiche st.tEl (texte en HTML) : la clé t seule restait vide à l'écran.
    var mk=(n,t)=>({n:n, tEl:this.H(t)});
    return {
      isIOS:os==='ios', isAndroid:os==='android', isMac:os==='mac', isDesktop:os==='desktop',
      stepsIOS:[mk('1','Touchez le bouton <b>Partager</b> en bas de Safari (carré + flèche vers le haut).'),mk('2','Faites défiler puis touchez <b>« Sur l’écran d’accueil »</b>.'),mk('3','Touchez <b>Ajouter</b> en haut à droite. L’icône apparaît.')],
      stepsAndroid:[mk('1','Touchez le menu <b>⋮</b> (trois points) en haut à droite de Chrome.'),mk('2','Touchez <b>« Ajouter à l’écran d’accueil »</b> (ou « Installer l’application »).'),mk('3','Confirmez avec <b>Ajouter</b>. L’icône apparaît.')],
      stepsMac:[mk('1','Dans la barre de menus Safari, ouvrez <b>Fichier</b>.'),mk('2','Choisissez <b>« Ajouter au Dock »</b> (Safari 17 et plus).'),mk('3','L’application s’ouvre depuis le Dock, dans sa propre fenêtre.')],
      stepsDesktop:[mk('1','Cliquez sur le menu <b>⋮</b> (Chrome) ou <b>···</b> (Edge) en haut à droite.'),mk('2','Choisissez <b>« Installer cette page comme application »</b>.'),mk('3','Validez avec <b>Installer</b>. Un raccourci est créé.')]
    };
  }

