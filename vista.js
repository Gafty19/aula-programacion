/* Pinta agenda + fichas (+ guion y soluciones si PROFE). Datos en clase.js (de confianza, escritos por el profesor). */
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function pintar(PROFE, PRIV){
  const $in = document.getElementById('inicio'), $out = document.getElementById('out');
  const draw = () => {
    const A = agenda($in.value || INICIO_DEF);
    const h = Math.floor(A.total/60), m = A.total%60;
    document.getElementById('resumen').textContent = `${A.total} min en total (${h} h ${m} min con descansos) · acaba a las ${A.fin}`;
    let html = `<h2>Agenda</h2><table><thead><tr><th>Hora</th><th>Bloque</th><th>Teoría / práctica</th></tr></thead><tbody>`;
    A.filas.forEach(f => {
      if (f.tipo === 'desc') html += `<tr class="desc"><td class="h">${f.de}–${f.a}</td><td colspan="2">Descanso (${f.min} min)</td></tr>`;
      else html += `<tr><td class="h">${f.de}–${f.a}</td><td><a href="#b-${f.b.id}"><b>${f.n}. ${esc(f.b.t)}</b></a><br><span class="mute">${esc(f.b.obj)}</span></td><td class="h">${f.b.teo} + ${f.b.pra} min</td></tr>`;
    });
    html += `</tbody></table>`;
    A.filas.filter(f => f.tipo === 'bloque').forEach(f => {
      const b = f.b;
      html += `<section id="b-${b.id}"><h2 style="margin:30px 0 4px">${f.n}. ${esc(b.t)} <span class="mute">· ${f.de}–${f.a}</span></h2><p class="mute">${esc(b.obj)} Repaso en el aula: «${esc(b.aula)}».</p>`;
      const P = PROFE && PRIV[b.id];
      if (P) {
        html += `<div class="card"><b>Guion</b><ol>${P.guion.map(g => `<li>${g}</li>`).join('')}</ol><div class="trampa"><b>Trampa:</b> ${P.trampa}</div><b>Comprobar</b><ul>${P.check.map(c => `<li>${esc(c[0])}<br><span class="mute">→ ${esc(c[1])}</span></li>`).join('')}</ul></div>`;
      }
      html += `<h3 style="margin:14px 0 4px">Fichas de ejercicios</h3>`;
      b.fichas.forEach((x, i) => {
        html += `<div class="card"><div class="row"><b class="sp">${f.n}.${i+1} ${esc(x.t)}</b><span class="tag n${x.n}">${NIV[x.n]}</span></div><div class="enun">${esc(x.e)}</div>`;
        if (P && P.sol[i]) html += `<details class="sol"><summary>Solución</summary><pre>${esc(P.sol[i])}</pre></details>`;
        html += `</div>`;
      });
      html += `</section>`;
    });
    $out.innerHTML = html;
  };
  $in.value = INICIO_DEF; $in.oninput = draw; draw();
}
