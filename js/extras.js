const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const leer = (almacen, clave) => { try { return window[almacen].getItem(clave); } catch (e) { return null; } };
const guardar = (almacen, clave, valor) => { try { window[almacen].setItem(clave, valor); } catch (e) {} };

// Para volver a ver los logros: abre index.html?reiniciar
if (location.search === '?reiniciar') {
  try { Object.keys(localStorage).filter(k => k.startsWith('logro-') || k === 'visitadas').forEach(k => localStorage.removeItem(k)); } catch (e) {}
}

// Texto tipo máquina de escribir
const profesion = document.getElementById('profesion');
if (profesion && !quieto) {
  const frases = ['Analista y desarrollador de software en formación', 'Aprendiz SENA', 'Desarrollador web'];
  let frase = 0, letra = 0, paso = 1;
  (function escribir() {
    letra += paso;
    profesion.textContent = frases[frase].slice(0, letra);
    let espera = paso > 0 ? 70 : 30;
    if (letra === frases[frase].length) { paso = -1; espera = 1800; }
    else if (letra === 0) { paso = 1; frase = (frase + 1) % frases.length; }
    setTimeout(escribir, espera);
  })();
}

// Logros
function logro(id, nombre) {
  if (leer('localStorage', 'logro-' + id)) return;
  guardar('localStorage', 'logro-' + id, '1');
  const aviso = document.createElement('div');
  aviso.className = 'logro';
  aviso.setAttribute('role', 'status');
  aviso.innerHTML = `<span>🏆</span><div><small>Logro desbloqueado</small><br><b>${nombre}</b></div>`;
  let pila = document.querySelector('.pila');
  if (!pila) { pila = document.createElement('div'); pila.className = 'pila'; document.body.append(pila); }
  pila.append(aviso);
  setTimeout(() => aviso.classList.add('sale'), 4500);
  setTimeout(() => aviso.remove(), 5100);
}

setTimeout(() => logro('bienvenida', 'Primera visita'), 2800);

const paginas = ['index', 'estudios', 'habilidades', 'comenta', 'bocetos'];
const actual = location.pathname.split('/').pop().replace('.html', '') || 'index';
const visitadas = new Set((leer('localStorage', 'visitadas') || '').split(',').filter(Boolean));
visitadas.add(actual);
guardar('localStorage', 'visitadas', [...visitadas].join(','));
if (paginas.every(p => visitadas.has(p))) setTimeout(() => logro('explorador', 'Explorador total'), 3200);

document.getElementById('detalle')?.addEventListener('shown.bs.modal', () => logro('curioso', 'Curioso de proyectos'));
document.getElementById('publicar')?.addEventListener('click', () => {
  if (document.getElementById('lista').children.length) logro('critico', 'Primera reseña');
});
