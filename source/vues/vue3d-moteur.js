  // ---------- vue 3D ----------
  // Rendu maison sur canvas 2D : des facettes sont projetées puis peintes de
  // l'arrière vers l'avant. Ni WebGL ni bibliothèque : l'application reste un
  // seul fichier et continue de fonctionner hors ligne.

  // Facettes d'un solide de révolution. `profil` est une suite de [rayon, y]
  // parcourue de bas en haut ; `seg` est le nombre de secteurs.
  revolution(profil, seg, couleur, opts){
    const F=[], o=opts||{};
    for(let i=0;i<profil.length-1;i++){
      const [r1,y1]=profil[i], [r2,y2]=profil[i+1];
      for(let j=0;j<seg;j++){
        const a=j/seg*Math.PI*2, b=(j+1)/seg*Math.PI*2;
        const p=[
          [r1*Math.cos(a), y1, r1*Math.sin(a)],
          [r2*Math.cos(a), y2, r2*Math.sin(a)],
          [r2*Math.cos(b), y2, r2*Math.sin(b)],
          [r1*Math.cos(b), y1, r1*Math.sin(b)],
        ].filter((pt,k)=>!(r1===0&&k===3)&&!(r2===0&&k===2));
        if(p.length>=3) F.push({p, c:couleur, lisse:o.lisse!==false, nom:o.nom});
      }
    }
    return F;
  }

  // Facettes d'un tube suivant une ligne de points, de rayon variable.
  tube(ligne, rayons, seg, couleur, opts){
    const F=[], o=opts||{};
    const anneau=(c,prec,suiv,r)=>{
      const d=[suiv[0]-prec[0],suiv[1]-prec[1],suiv[2]-prec[2]];
      const n=Math.hypot(d[0],d[1],d[2])||1; const t=[d[0]/n,d[1]/n,d[2]/n];
      let u=Math.abs(t[1])>0.9?[1,0,0]:[0,1,0];
      const x=[t[1]*u[2]-t[2]*u[1], t[2]*u[0]-t[0]*u[2], t[0]*u[1]-t[1]*u[0]];
      const xn=Math.hypot(x[0],x[1],x[2])||1; const e1=[x[0]/xn,x[1]/xn,x[2]/xn];
      const e2=[t[1]*e1[2]-t[2]*e1[1], t[2]*e1[0]-t[0]*e1[2], t[0]*e1[1]-t[1]*e1[0]];
      const pts=[];
      for(let j=0;j<seg;j++){
        const a=j/seg*Math.PI*2, ca=Math.cos(a)*r, sa=Math.sin(a)*r;
        pts.push([c[0]+e1[0]*ca+e2[0]*sa, c[1]+e1[1]*ca+e2[1]*sa, c[2]+e1[2]*ca+e2[2]*sa]);
      }
      return pts;
    };
    const anneaux=ligne.map((c,i)=>anneau(c, ligne[Math.max(0,i-1)], ligne[Math.min(ligne.length-1,i+1)], rayons[i]));
    for(let i=0;i<anneaux.length-1;i++)
      for(let j=0;j<seg;j++){
        const k=(j+1)%seg;
        F.push({p:[anneaux[i][j], anneaux[i+1][j], anneaux[i+1][k], anneaux[i][k]], c:couleur, lisse:true, nom:o.nom});
      }
    return F;
  }

  deplacer(F, dx, dy, dz){
    return F.map(f=>({...f, p:f.p.map(([x,y,z])=>[x+dx, y+dy, z+dz])}));
  }

