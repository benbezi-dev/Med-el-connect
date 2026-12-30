  // ---------- content ----------
  // Visuels de source/images/, embarqués à la construction.
  //@images

  image(cle){ return cle && (this.IMAGES[cle] || this.imageDessinee(cle)) || null; }
  // SONNET 2 dessiné : la photo utilisée avant le montrait avec un capuchon AudioStream (signalé par le SAV).
  imageDessinee(cle){
    if(cle!=='sonnet2-dessin') return null;
    return this._sonnet2 = this._sonnet2 || 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-135 92 330 234" width="990" height="702">'
      +this.antenneSonnet(22,140,132,262,48)+this.dessinSonnet2().replace(/<g data-g="led">.*?<\/g>/,'')+'</svg>');
  }

