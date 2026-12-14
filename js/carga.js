// PANTALLA DE CARGA
const carga = document.createElement('div');
carga.className = 'carga';
carga.innerHTML = `
  <img src="img/logo.png" alt="" onerror="this.remove()">
  <div class="carga-barra"><span></span></div>
  <p>Cargando perfil…</p>`;
document.body.prepend(carga);
setTimeout(() => carga.classList.add('fuera'), 2500);
setTimeout(() => carga.remove(), 3000);
