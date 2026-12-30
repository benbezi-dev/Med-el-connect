  // ---------- les cinq processeurs ----------
  // Volumes approchés d'après les formes générales des appareils : un repère
  // pour situer une zone, pas un plan coté.
  modele(cle){
    const BLANC='#F2EFEC', GRIS='#DAD4D0', SOMBRE='#2B2628', METAL='#B9B2AC', ROUGE='#E2001A';
    const F=[]; const zones={};
    const pousser=(f)=>{ for(const x of f) F.push(x); };

    if(cle==='r2' || cle==='r3'){
      const R = cle==='r3' ? 1.55 : 1.62, H = cle==='r3' ? 0.30 : 0.34;
      // Disque principal, bords adoucis.
      pousser(this.revolution([[0,-H],[R*0.72,-H],[R*0.97,-H*0.55],[R,0],[R*0.97,H*0.55],[R*0.72,H],[0,H]], 44, BLANC));
      // Aimant central, en dessous.
      pousser(this.revolution([[0,-H-0.16],[0.5,-H-0.16],[0.56,-H-0.06],[0.56,-H]], 32, METAL));
      zones.magnet=[0,-H-0.18,0]; zones.magnet_thread=[0,-H-0.20,0];
      zones.casing_top=[R*0.45,H+0.04,R*0.45]; zones.casing_side=[0,0,R+0.06];
      if(cle==='r3'){
        // Deux micros sur la tranche supérieure.
        pousser(this.deplacer(this.revolution([[0,0],[0.11,0],[0.11,0.05]],16,SOMBRE), R*0.62, H, R*0.33));
        pousser(this.deplacer(this.revolution([[0,0],[0.11,0],[0.11,0.05]],16,SOMBRE), R*0.62, H, -R*0.33));
        zones.microphones=[R*0.62,H+0.1,0];
        // Témoin lumineux.
        pousser(this.deplacer(this.revolution([[0,0],[0.08,0],[0.08,0.03]],14,ROUGE), 0, H, R*0.62));
        zones.led=[0,H+0.08,R*0.62];
        zones.charging_coil=[0,H+0.06,0]; zones.antenna_zone=[0,H+0.06,0];
      } else {
        // Rondo 2 : couvercle de charge par induction, sans micro apparent sur le dessus.
        pousser(this.deplacer(this.revolution([[0,0],[R*0.55,0],[R*0.55,0.03]],36,GRIS), 0, H, 0));
        zones.charging_coil=[0,H+0.08,0]; zones.antenna_zone=[0,H+0.08,0];
        zones.microphones=[R*0.6,H+0.06,0];
      }
      return {F, zones, echelle:1};
    }

    // Gamme Sonnet : boîtier contour d'oreille, câble, antenne aimantée.
    const crochet=[], rayons=[];
    for(let i=0;i<=16;i++){
      const t=i/16, a=Math.PI*(0.08+t*0.72);
      crochet.push([Math.cos(a)*0.95-0.1, Math.sin(a)*1.25-0.35, 0]);
      rayons.push(0.17+0.09*Math.sin(Math.PI*t));
    }
    pousser(this.tube(crochet, rayons, 18, BLANC));
    // Corps du processeur, le long du crochet.
    pousser(this.deplacer(this.revolution([[0,-0.62],[0.21,-0.66],[0.26,-0.4],[0.26,0.42],[0.21,0.66],[0,0.62]], 26, BLANC), -0.92, 0.1, 0));
    zones.casing_side=[-1.2,0.1,0]; zones.casing_top=[-0.92,0.78,0];
    // Compartiment d'alimentation, en bas.
    const alim = cle==='s3' ? GRIS : SOMBRE;
    pousser(this.deplacer(this.revolution([[0,-0.3],[0.2,-0.33],[0.23,-0.1],[0.23,0.1]], 24, alim), -0.92, -0.72, 0));
    zones.battery=[-0.92,-1.05,0]; zones.power=[-0.92,-1.05,0];
    // Micros sur l'arête supérieure.
    pousser(this.deplacer(this.revolution([[0,0],[0.075,0],[0.075,0.04]],14,SOMBRE), -0.92, 0.72, 0.1));
    if(cle!=='s1') pousser(this.deplacer(this.revolution([[0,0],[0.075,0],[0.075,0.04]],14,SOMBRE), -0.92, 0.72, -0.1));
    zones.microphones=[-0.92,0.84,0]; zones.mic_covers=[-0.92,0.84,0];
    // Câble vers l'antenne.
    const fil=[]; for(let i=0;i<=10;i++){ const t=i/10;
      fil.push([-0.75+t*1.45, 0.62+Math.sin(t*Math.PI)*0.22+t*0.25, 0]); }
    pousser(this.tube(fil, fil.map(()=>0.045), 10, SOMBRE));
    // Antenne aimantée.
    pousser(this.deplacer(this.revolution([[0,-0.1],[0.42,-0.1],[0.46,0],[0.42,0.1],[0,0.1]], 32, BLANC), 0.72, 0.9, 0));
    pousser(this.deplacer(this.revolution([[0,0],[0.26,0],[0.26,0.05]], 24, METAL), 0.72, 1.0, 0));
    zones.magnet=[0.72,1.12,0]; zones.magnet_thread=[0.72,1.14,0];
    zones.antenna_zone=[0.72,1.05,0]; zones.charging_coil=[0.72,1.05,0];
    zones.coil=[0.72,1.05,0]; zones.electrode=[0.72,1.05,0];
    // Voyant du processeur : dans la corne pour le SONNET 3, entre les microphones sinon.
    if(cle==='s3'){
      pousser(this.deplacer(this.revolution([[0,0],[0.07,0],[0.07,0.05]],14,ROUGE), -0.62, 0.86, 0));
      zones.led=[-0.62,0.95,0];
    } else { zones.led=[-0.92,0.84,0]; }
    // La clé AudioStream se loge sous le compartiment d'alimentation.
    zones.audiostream=[-0.92,-1.05,0];
    return {F, zones, echelle:0.95};
  }

  // Monte ou démonte la vue selon l'écran affiché. Appelée par le callback de ref.
  setVue3dRef=(el)=>{
    if(this._vue3d && this._vue3d.hote!==el) this.detruireVue3d();
    if(!el) return;
    if(this._vue3d && this._vue3d.hote===el) return;
    this.monterVue3d(el);
  };

  detruireVue3d(){
    const v=this._vue3d; if(!v) return;
    cancelAnimationFrame(v.raf);
    if(v.glb){ v.mort=true; if(v.ro) v.ro.disconnect(); if(v.ctl) v.ctl.dispose(); if(v.r){ v.r.dispose(); v.r.forceContextLoss(); }
      this._vue3d=null; return; }
    v.hote.removeEventListener('pointerdown', v.onDown);
    window.removeEventListener('pointermove', v.onMove);
    window.removeEventListener('pointerup', v.onUp);
    v.hote.removeEventListener('wheel', v.onWheel);
    if(v.ro) v.ro.disconnect();
    this._vue3d=null;
  }

  monterVue3d(hote){
    const n=this.node(), url=this.urlGlb(n), voulu=this.cleVue(n);
    if(url) return this.monterGlb(hote, url, voulu);
    const cle=this.state.appareil;
    if(!cle || (n && n.objet3d)){ hote.innerHTML='<div style="height:100%;display:flex;align-items:center;justify-content:center;color:var(--ink-soft);font-size:13px;font-weight:600">Modèle 3D en préparation</div>'; this._vue3d={hote, glb:true, mort:false, voulu}; return; }
    const canvas=document.createElement('canvas');
    canvas.style.cssText='width:100%;height:100%;display:block;touch-action:none;cursor:grab';
    hote.innerHTML=''; hote.appendChild(canvas);
    const ctx=canvas.getContext('2d');
    const m=this.modele(cle);

    const v={ hote, canvas, ctx, modele:m, cle, voulu,
      rx:-0.38, ry:0.6, rz:0, crx:-0.38, cry:0.6, crz:0, zoom:1, czoom:1,
      auto:true, glisse:false, lx:0, ly:0, shift:false, t:0, raf:0, zones:[] };
    this._vue3d=v; window.__vue3d=v; window.__app=this;

    const dim=()=>{ const r=hote.getBoundingClientRect(), d=Math.min(devicePixelRatio||1,2);
      canvas.width=Math.max(1,Math.round(r.width*d)); canvas.height=Math.max(1,Math.round(r.height*d));
      ctx.setTransform(d,0,0,d,0,0); v.l=r.width; v.h=r.height; };
    dim();
    if(window.ResizeObserver){ v.ro=new ResizeObserver(dim); v.ro.observe(hote); }

    v.onDown=(e)=>{ v.glisse=true; v.auto=false; v.lx=e.clientX; v.ly=e.clientY;
      v.shift=e.shiftKey; canvas.style.cursor='grabbing'; };
    v.onMove=(e)=>{ if(!v.glisse) return;
      const dx=e.clientX-v.lx, dy=e.clientY-v.ly; v.lx=e.clientX; v.ly=e.clientY;
      if(e.shiftKey||v.shift){ v.rz+=dx*0.012; }
      else { v.ry+=dx*0.011; v.rx=Math.max(-1.45,Math.min(1.45, v.rx+dy*0.011)); } };
    v.onUp=()=>{ v.glisse=false; canvas.style.cursor='grab'; };
    v.onWheel=(e)=>{ e.preventDefault(); v.auto=false;
      v.zoom=Math.max(0.6,Math.min(2.4, v.zoom*(e.deltaY<0?1.1:0.9))); };
    hote.addEventListener('pointerdown', v.onDown);
    window.addEventListener('pointermove', v.onMove);
    window.addEventListener('pointerup', v.onUp);
    hote.addEventListener('wheel', v.onWheel, {passive:false});

    const lent=matchMedia('(prefers-reduced-motion:reduce)').matches;
    // Vitesses par seconde (et non par image) : même mouvement à 30, 60 ou 120 i/s.
    let avant=performance.now();
    const boucle=(now=performance.now())=>{ const dt=Math.min(0.05,(now-avant)/1000); avant=now; v.t+=dt;
      if(v.auto && !lent) v.ry+=0.27*dt;
      const k=lent?1:1-Math.pow(0.88,dt*60);
      v.crx+=(v.rx-v.crx)*k; v.cry+=(v.ry-v.cry)*k;
      v.crz+=(v.rz-v.crz)*k; v.czoom+=(v.zoom-v.czoom)*k;
      try{ this.dessinerVue3d(v); }catch(err){ console.error('vue3d:', err && err.stack || err); }
      v.raf=requestAnimationFrame(boucle); };
    boucle();
  }

  pivoter(p, rx, ry, rz){
    let [x,y,z]=p;
    let c=Math.cos(rz), s=Math.sin(rz); [x,y]=[x*c-y*s, x*s+y*c];
    c=Math.cos(ry); s=Math.sin(ry);   [x,z]=[x*c+z*s, -x*s+z*c];
    c=Math.cos(rx); s=Math.sin(rx);   [y,z]=[y*c-z*s, y*s+z*c];
    return [x,y,z];
  }

  dessinerVue3d(v){
    const {ctx,l,h}=v; if(!l||!h) return;
    const t=this.theme();
    ctx.clearRect(0,0,l,h);

    const ech=Math.min(l,h)*0.30*v.czoom*v.modele.echelle;
    const cx=l/2, cy=h/2, dist=7;
    const proj=(p)=>{ const q=this.pivoter(p, v.crx, v.cry, v.crz);
      const f=dist/(dist-q[2]*0.55);
      return [cx+q[0]*ech*f, cy-q[1]*ech*f, q[2]]; };

    // Ombre portée, pour poser l'objet.
    ctx.save(); ctx.globalAlpha=0.10; ctx.fillStyle='#1A1718';
    ctx.beginPath(); ctx.ellipse(cx, cy+ech*1.45, ech*1.15, ech*0.17, 0, 0, Math.PI*2);
    ctx.fill(); ctx.restore();

    const lum=[0.42,0.72,0.56];
    const faces=[];
    for(const f of v.modele.F){
      const pts=f.p.map(proj);
      const [a,b,c]=f.p.map(p=>this.pivoter(p, v.crx, v.cry, v.crz));
      const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]], w=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];
      let n=[u[1]*w[2]-u[2]*w[1], u[2]*w[0]-u[0]*w[2], u[0]*w[1]-u[1]*w[0]];
      const nn=Math.hypot(n[0],n[1],n[2])||1; n=[n[0]/nn,n[1]/nn,n[2]/nn];
      if(n[2]<0) n=[-n[0],-n[1],-n[2]];
      const i=Math.max(0, n[0]*lum[0]+n[1]*lum[1]+n[2]*lum[2]);
      faces.push({pts, c:f.c, k:0.46+0.62*i, z:pts.reduce((s,p)=>s+p[2],0)/pts.length});
    }
    faces.sort((a,b)=>a.z-b.z);

    for(const f of faces){
      ctx.fillStyle=this.teinter(f.c, f.k);
      ctx.beginPath(); ctx.moveTo(f.pts[0][0], f.pts[0][1]);
      for(let i=1;i<f.pts.length;i++) ctx.lineTo(f.pts[i][0], f.pts[i][1]);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle=ctx.fillStyle; ctx.lineWidth=0.7; ctx.stroke();
    }

    // Repères de zone, par-dessus l'objet.
    const pulse=0.5+0.5*Math.sin(v.t*3);
    for(const nom of (v.zones||[])){
      const p=v.modele.zones[nom]; if(!p) continue;
      const [px,py]=proj(p);
      ctx.save();
      ctx.globalAlpha=0.25+0.35*(1-pulse);
      ctx.beginPath(); ctx.arc(px,py, ech*(0.16+0.1*pulse), 0, Math.PI*2);
      ctx.fillStyle=t.accent; ctx.fill();
      ctx.globalAlpha=1;
      ctx.beginPath(); ctx.arc(px,py, ech*0.075, 0, Math.PI*2);
      ctx.fillStyle=t.accent; ctx.fill();
      ctx.restore();
    }
  }

  teinter(hex, k){
    const n=parseInt(hex.slice(1),16);
    const f=(x)=>Math.max(0,Math.min(255,Math.round(x*k)));
    return 'rgb('+f((n>>16)&255)+','+f((n>>8)&255)+','+f(n&255)+')';
  }

