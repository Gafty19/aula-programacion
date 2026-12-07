/* Motor de diapositivas: pinta SP (deck-*.js) en un escenario fijo de 1920x1080. */
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const md = s => esc(s).replace(/\{\{(.+?)\}\}/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
const BMAP = ['..p.p.p.p..','.ccccccccc.','pcccccccccp','.cwkcccwkc.','pcwkcccwkcp','.ccccccccc.','pcccmmmcccp','.ccccccccc.','..l.....l..','..ll....ll.'];
const BCOL = {c:'#d97757',p:'#9a9a92',w:'#fff',k:'#1f1e1d',m:'#7a3a24',l:'#3b3a36'};
const bitty = w => { let r = ''; BMAP.forEach((row, y) => [...row].forEach((ch, x) => { if (BCOL[ch]) r += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${BCOL[ch]}"/>`; })); return `<svg width="${w}" viewBox="0 0 11 10" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`; };
const NIVN = {1:'Padawan', 2:'Jedi', 3:'Maestro Jedi'};

const KW = 'public|class|static|void|int|double|boolean|char|if|else|for|while|do|switch|case|break|default|return|new|private|protected|extends|super|this|try|catch|finally|throw|throws|import|enum|final|continue|true|false|null';
const RE = new RegExp('(\\/\\/.*)|("(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\')|\\b(\\d+(?:\\.\\d+)?)\\b|\\b(' + KW + ')\\b|\\b([A-Z]\\w*)\\b|(@\\w+)', 'g');
function hlj(code){
  return code.split('\n').map(l => { let o = '', i = 0, m; RE.lastIndex = 0;
    while ((m = RE.exec(l))) { o += esc(l.slice(i, m.index)); i = RE.lastIndex;
      o += `<span class="${m[1]?'c':m[2]?'s':m[3]?'n':m[4]?'k':m[5]?'t':'a'}">${esc(m[0])}</span>`; }
    return o + esc(l.slice(i)); });
}
function win(code, o = {}){
  const L = hlj(code), n = L.length, fs = n > 10 ? 28 : n > 7 ? 32 : 36;
  return `<div class="win ${o.cls || ''}"><div class="wbar"><i></i><i></i><i></i><span>${o.name || 'Main.java'}</span></div><pre class="code" style="font-size:${fs}px">${L.map((l, i) => `<span class="ln${(o.hl || []).includes(i + 1) ? ' hl' : ''}" data-l="${i + 1}">${l || ' '}</span>`).join('')}</pre></div>`;
}
const term = (out, bad) => `<div class="win term ${bad ? 'bad' : ''}"><div class="wbar"><i></i><i></i><i></i><span>${bad ? 'Error' : 'Terminal'}</span></div><pre class="out">${bad ? '' : '<span class="pr">$ java Main</span>\n'}${esc(out)}</pre></div>`;
const bub = (t, tit, tone) => `<div class="bub f ${tone || ''}"><span class="bt">${bitty(76)}</span><div>${tit ? `<small>${tit}</small>` : ''}<p>${md(t)}</p></div></div>`;

/* ---------- visuales ---------- */
const V = {
  vars: v => `<div class="vars">${v.items.map(x => `<div class="var f"><small>${x[0]}</small><b>${x[1]}</b><span>${esc(x[2])}</span></div>`).join('')}</div>`,
  cells: v => `<div class="cellrow">${v.etq ? `<div class="etq">${esc(v.etq)}</div>` : ''}<div class="cells">${v.vals.map((x, i) => `<div class="cell"><span>${esc(x)}</span><i>${i}</i></div>`).join('')}</div></div>`,
  flow: v => `<div class="flow">${v.steps.map((s, i) => `${i ? '<span class="arr">→</span>' : ''}<div class="node f ${s[2] || ''}"><b>${esc(s[0])}</b><small>${esc(s[1] || '')}</small></div>`).join('')}</div>`,
  buf: v => `<div class="bufs">${v.rows.map(r => `<div class="bufrow f"><div class="etq2">${esc(r[0])}</div><div class="buf ${r[2] || ''}">${esc(r[1] || '(vacío)')}</div></div>`).join('')}</div>`,
  grid: v => `<div class="grid2">${v.rows.map((r, y) => `<div class="mrow"><i>${y}</i>${r.map(c => `<span>${esc(c)}</span>`).join('')}</div>`).join('')}<div class="mrow"><i></i>${v.rows[0].map((_, x) => `<em>${x}</em>`).join('')}</div></div>`,
  ladder: v => `<div class="ladder">${v.rows.map(r => `<div class="f"><b>${esc(r[0])}</b><span>${esc(r[1])}</span></div>`).join('')}</div>`,
  tree: v => `<div class="arbol"><div class="padre">${v.padre[0]}<small>${v.padre[1]}</small></div><div class="hijos">${v.hijos.map(h => `<div class="hijo f">${h[0]}<small>${h[1]}</small></div>`).join('')}</div></div>`,
  mold: v => `<div class="moldes"><div class="clase"><h3>class ${v.clase[0]}</h3>${v.clase.slice(1).map(x => `<p>${x}</p>`).join('')}<small>el molde</small></div><span class="arr">→</span>${v.objs.map(o => `<div class="obj f"><b>${o[0]}</b>${o.slice(1).map(x => `<span>${esc(x)}</span>`).join('')}</div>`).join('')}</div>`,
  refs: v => `<div class="refs"><div class="nm2">${v.a}</div><span class="arr">↘</span><div class="obj f"><b>${v.obj[0]}</b><span>${esc(v.obj[1])}</span></div><span class="arr">↖</span><div class="nm2">${v.b}</div></div>`
};

/* ---------- plantillas por tipo ---------- */
const T = {
  portada: s => s.b < 0
    ? `<div class="hero"><div class="mas">${bitty(300)}</div><h1>${md(s.t)}</h1><p class="lead">${md(s.obj)}</p><span class="chip">${esc(s.foot)}</span></div>`
    : `<div class="sec"><div class="num">${s.b}</div><div><h1>${md(s.t)}</h1><p class="lead">${md(s.obj)}</p><span class="chip">${s.min} min</span><div class="sab"><b>Al terminar sabrás:</b><ul>${s.sabras.map(x => `<li class="f">${md(x)}</li>`).join('')}</ul></div></div><div class="mas2">${bitty(260)}</div></div>`,
  idea: s => {
    const left = `<div class="card def"><small>QUÉ ES</small><p>${md(s.def)}</p></div>` + (s.ana ? `<div class="card ana f"><small>PIÉNSALO ASÍ</small><p>${md(s.ana)}</p></div>` : '') + (s.ojo ? `<div class="card ojo f"><small>OJO</small><p>${md(s.ojo)}</p></div>` : '');
    let right = '';
    if (s.vis) right += `<div class="visbox">${V[s.vis.k](s.vis)}</div>`;
    if (s.code) right += win(s.code, {hl: s.hl}) + (s.out != null ? term(s.out) : '');
    return `<h2>${md(s.t)}</h2><div class="two ${right ? '' : 'one'}"><div class="stack">${left}</div>${right ? `<div class="stack">${right}</div>` : ''}</div>${s.nota ? bub(s.nota) : ''}`;
  },
  codigo: s => `<h2>${md(s.t)}</h2><div class="two code2"><div class="stack">${win(s.code, {hl: s.hl})}${s.out != null ? term(s.out) : ''}</div><div class="stack notas">${(s.notas || []).map(n => `<div class="nt f" data-l="${n[0]}"><b>Línea ${n[0]}</b><p>${md(n[1])}</p></div>`).join('')}${s.tip ? bub(s.tip, s.tiptit, s.tone) : ''}</div></div>`,
  pregunta: s => `<h2>${md(s.t)}</h2><div class="two"><div class="stack">${win(s.code)}</div><div class="stack"><div class="quiz"><span class="tagq">PIÉNSALO 20 SEGUNDOS</span><p>${md(s.q)}</p><div class="bigq">?</div></div></div></div>`,
  resp: s => `<h2>${md(s.t)}</h2><div class="two"><div class="stack">${win(s.code, {hl: s.hl})}${term(s.out)}</div><div class="stack"><ol class="pasos">${s.pasos.map((p, i) => `<li class="f"><i>${i + 1}</i><span>${md(p)}</span></li>`).join('')}</ol>${bub(s.regla, 'REGLA')}</div></div>`,
  error: s => `<h2>${md(s.t)}</h2><div class="two eq"><div class="stack"><span class="lab mal">✗ MAL</span>${win(s.mal, {hl: s.hlm, cls: 'mal'})}${term(s.err, 1)}</div><div class="stack f"><span class="lab bien">✓ BIEN</span>${win(s.bien, {hl: s.hlb, cls: 'bien'})}</div></div>${bub(s.expl, 'POR QUÉ PASA')}`,
  lista: s => `<h2>${md(s.t)}</h2>${s.sub ? `<p class="sub">${md(s.sub)}</p>` : ''}<div class="cards${s.items.length === 3 ? ' c3' : ''}">${s.items.map((x, i) => `<div class="card it f"><span class="no">${i + 1}</span><b>${md(x.h)}</b><p>${md(x.t)}</p></div>`).join('')}</div>${s.nota ? bub(s.nota, s.notatit) : ''}`,
  tabla: s => `<h2>${md(s.t)}</h2><table class="tb" style="font-size:${s.sz || 30}px"><thead><tr>${s.head.map((h, i) => `<th style="width:${(s.w || [])[i] || 'auto'}px">${md(h)}</th>`).join('')}</tr></thead><tbody>${s.rows.map(r => `<tr class="f" style="height:${s.rh || 76}px">${r.map((c, i) => `<td${(i === 0 && s.mono !== 0) || s.mono === 1 ? ' class="m"' : ''}>${md(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>${s.nota ? bub(s.nota, s.notatit) : ''}`,
  ej: s => `<h2>${md(s.t)}</h2><p class="sub">Resuelve estos ejercicios en tu editor. Si te atascas, pregunta a tu pareja primero.</p><div class="fichas">${s.items.map(x => `<div class="fch f"><span class="tag n${x.n}">${NIVN[x.n]}</span><div><b>${md(x.t)}</b><p>${md(x.e)}</p></div></div>`).join('')}</div>`,
  cierre: s => `<div class="hero"><div class="mas">${bitty(300)}</div><h1>${md(s.t)}</h1><p class="lead">${md(s.obj)}</p><ul class="sig">${s.sig.map(x => `<li class="f">${md(x)}</li>`).join('')}</ul></div>`
};
