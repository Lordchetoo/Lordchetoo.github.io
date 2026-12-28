// Copo, el narrador de LC Studio (propuesta). Tres estilos con la misma forma.
// Uso: copoSVG('arcilla'|'linea'|'voxel', {mood:'feliz'|'habla'})
(function(){
  const ARMS=[0,60,120,180,240,300];
  function armPath(len){ // brazo con dos pares de ramas
    const b=[[len*.55,len*.28],[len*.8,len*.18]];
    let d=`M0 0L0 ${-len}`;
    for(const [p,l] of b){ d+=`M0 ${-p}l${-l*.7} ${-l*.7}M0 ${-p}l${l*.7} ${-l*.7}`; }
    return d;
  }
  function face(c,mood){
    const eye=(x)=>`<ellipse cx="${x}" cy="-4" rx="4.6" ry="6.2" fill="${c.eye}"/><circle cx="${x+1.6}" cy="-6.4" r="1.7" fill="#fff"/>`;
    const mouth=mood==='habla'
      ?`<path d="M-6 9q6 8 12 0z" fill="${c.eye}"/>`
      :`<path d="M-6 8q6 6 12 0" fill="none" stroke="${c.eye}" stroke-width="2.4" stroke-linecap="round"/>`;
    return eye(-10)+eye(10)+mouth+`<ellipse cx="-18" cy="7" rx="4.5" ry="2.6" fill="${c.blush}" opacity=".7"/><ellipse cx="18" cy="7" rx="4.5" ry="2.6" fill="${c.blush}" opacity=".7"/>`;
  }
  function hex(r){ return ARMS.map((a,i)=>{const t=(a+30)*Math.PI/180;return `${i?'L':'M'}${(r*Math.sin(t)).toFixed(1)} ${(-r*Math.cos(t)).toFixed(1)}`}).join('')+'Z'; }

  function arcilla(mood){
    const id='c'+Math.random().toString(36).slice(2,7);
    const a=armPath(78);
    const arms=(w,col,dx,dy)=>ARMS.map(g=>`<path d="${a}" transform="translate(${dx} ${dy}) rotate(${g})" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
    return `<svg viewBox="-110 -110 220 230" role="img" aria-label="Copo, narrador en estilo maqueta de arcilla">
<defs><radialGradient id="${id}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#eef0f4"/><stop offset="1" stop-color="#c9cfda"/></radialGradient>
<filter id="${id}s" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter></defs>
<ellipse cx="0" cy="104" rx="62" ry="8" fill="#000" opacity=".22" filter="url(#${id}s)"/>
${arms(17,'#aab3c3',2,4)}${arms(15,'#e9ecf1',0,0)}${arms(5,'#ffffff',-1.5,-1.5)}
<path d="${hex(40)}" fill="#aab3c3" transform="translate(2 4)" stroke="#aab3c3" stroke-width="10" stroke-linejoin="round"/>
<path d="${hex(40)}" fill="url(#${id})" stroke="#f3f5f8" stroke-width="10" stroke-linejoin="round"/>
<g>${face({eye:'#1b2236',blush:'#9DB8E0'},mood)}</g></svg>`;
  }
  function linea(mood){
    const a=armPath(80);
    const arms=ARMS.map(g=>`<path d="${a}" transform="rotate(${g})"/>`).join('');
    const ends=ARMS.map(g=>`<circle cx="0" cy="-84" r="3.2" transform="rotate(${g})"/>`).join('');
    const m=mood==='habla'?`<path d="M-6 9q6 7 12 0z"/>`:`<path d="M-6 8q6 6 12 0"/>`;
    return `<svg viewBox="-110 -110 220 230" role="img" aria-label="Copo, narrador en estilo línea fina">
<g fill="none" stroke="#9DB8E0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${arms}${ends}
<path d="${hex(40)}" fill="#0F1423" stroke="#F3F1EC"/><path d="${hex(34)}" stroke-width="1"/>
<g stroke="#F3F1EC" stroke-width="2.4"><path d="M-14 -6q4 -5 8 0M6 -6q4 -5 8 0"/>${m}</g></g>
<path d="M0 100l0 -6M-60 100h120" stroke="#9DB8E0" stroke-width="1" opacity=".5"/></svg>`;
  }
  function voxel(mood){
    // patrón 15x15: 1 cuerpo/brazo, 2 ojo, 3 boca
    const P=[
'........1........',
'......1.1.1......',
'.......111.......',
'.1......1......1.',
'..1.....1.....1..',
'...1..11111..1...',
'....111111111....',
'.....1211121.....',
'.....1111111.....',
'.....1311131.....',
'....111333111....',
'...1..11111..1...',
'..1.....1.....1..',
'.1......1......1.',
'.......111.......',
'......1.1.1......',
'........1........'];
    if(mood==='habla'){P[9]='.....1133311.....';P[10]='....111333111....';}
    const s=11,o=-94,d=4; let out='';
    const col={1:['#ffffff','#d6dce6','#b4bdcc'],2:['#1b2236','#121827','#0b0f1a'],3:['#1b2236','#121827','#0b0f1a']};
    for(let y=0;y<17;y++)for(let x=0;x<17;x++){const v=P[y][x];if(v==='.')continue;const [f,t,r]=col[v];const X=o+x*s,Y=o+y*s;
      out+=`<path d="M${X} ${Y}l${d} ${-d}h${s}l${-d} ${d}z" fill="${t}"/><path d="M${X+s} ${Y}l${d} ${-d}v${s}l${-d} ${d}z" fill="${r}"/><rect x="${X}" y="${Y}" width="${s}" height="${s}" fill="${f}" stroke="#c7cedb" stroke-width=".4"/>`;}
    return `<svg viewBox="-110 -110 220 230" role="img" aria-label="Copo, narrador en estilo voxel">${out}<rect x="-90" y="102" width="180" height="6" fill="#000" opacity=".15"/></svg>`;
  }
  window.copoSVG=(estilo,op={})=>({arcilla,linea,voxel}[estilo]||arcilla)(op.mood||'feliz');
})();
