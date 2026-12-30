  theme(){
    const accent = this.props.accentColor || '#E2001A';
    const accentDark = `color-mix(in srgb, ${accent} 78%, #000)`;
    const accentSoft = `color-mix(in srgb, ${accent} 11%, #fff)`;
    const net = (this.props.variant || 'clair') === 'net';
    return net ? {
      accent, accentDark, accentSoft, ink:'#13151A', inkSoft:'#5C636E', line:'#E7E8EE',
      pageBg:'#FBFBFD', cardBg:'#FFFFFF', headerBg:'rgba(251,251,253,.82)',
      radius:'22px', h1:'46px', h1w:'800', h1spacing:'-.03em', titleFont:"'Manrope',sans-serif",
      numFont:"'Manrope',sans-serif", numWeight:'800', dx:34, sc:.965, dy:6
    } : {
      accent, accentDark, accentSoft, ink:'#1A1718', inkSoft:'#5A5356', line:'#E7E1E0',
      pageBg:'#F4F1EF', cardBg:'#FFFFFF', headerBg:'rgba(244,241,239,.82)',
      radius:'18px', h1:'42px', h1w:'400', h1spacing:'-.01em', titleFont:"'Instrument Serif',serif",
      numFont:"'Instrument Serif',serif", numWeight:'400', dx:26, sc:.985, dy:4
    };
  }
  rootStyle(){
    const t=this.theme();
    return { '--accent':t.accent,'--accent-dark':t.accentDark,'--accent-soft':t.accentSoft,
      '--ink':t.ink,'--ink-soft':t.inkSoft,'--line':t.line,'--page-bg':t.pageBg,'--card-bg':t.cardBg,
      '--header-bg':t.headerBg,'--radius':t.radius,'--h1':t.h1,'--h1-weight':t.h1w,'--h1-spacing':t.h1spacing,
      '--title-font':t.titleFont,'--num-font':t.numFont,'--num-weight':t.numWeight,
      '--ok':'#1E9E5A','--ok-soft':'#E6F5ED','--warn-soft':'#FBF1DF',
      '--shadow':'0 1px 2px rgba(26,23,24,.04),0 8px 30px rgba(26,23,24,.07)',
      fontFamily:"'Manrope',system-ui,sans-serif", color:'var(--ink)',
      background:t.pageBg, minHeight:'100dvh', lineHeight:1.55 };
  }

