const API = 'https://api.github.com';

// Orden: "demo" de proyectos.js, el campo Website del repo y por último GitHub Pages
function urlDespliegue(repo, p) {
  const url = p.demo || repo.homepage ||
    (repo.has_pages ? `https://${USUARIO}.github.io/${repo.name}/` : '');
  return /^https?:\/\//.test(url) ? url : '';
}

function verDespliegue(url, titulo) {
  const el = id => document.getElementById(id);
  el('despliegue-titulo').textContent = titulo;
  el('despliegue-enlace').href = url;
  el('marco').src = url;
  el('despliegue').addEventListener('hidden.bs.modal', () => el('marco').src = 'about:blank', { once: true });
  bootstrap.Modal.getOrCreateInstance(el('despliegue')).show();
}

async function cargarProyectos() {
  const lista = document.getElementById('repos');
  try {
    const res = await fetch(`${API}/users/${USUARIO}/repos?per_page=100`);
    if (!res.ok) throw new Error(res.status);
    const repos = await res.json();
    lista.textContent = '';
    MIS_PROYECTOS.forEach(p => {
      const repo = repos.find(r => r.name.toLowerCase() === p.repo.toLowerCase());
      if (!repo) return console.warn('No encontré el repositorio', p.repo);
      const col = document.createElement('div');
      col.className = 'col aparece';
      col.style.animationDelay = `${lista.children.length * 120}ms`;
      col.innerHTML = `<article class="card tarjeta h-100"><div class="card-body d-flex flex-column">
        <h3 class="card-title h5"></h3><p class="card-text small flex-grow-1"></p>
        <div class="d-flex flex-wrap gap-2">
          <button class="btn btn-sm btn-info despliegue">Ver despliegue</button>
          <a class="btn btn-sm btn-outline-info repo" target="_blank" rel="noopener">Repositorio</a>
          <button class="btn btn-sm btn-link mas">Ver más</button>
        </div></div></article>`;
      col.querySelector('h3').textContent = p.titulo;
      col.querySelector('p').textContent = p.descripcion;
      col.querySelector('.mas').onclick = () => verProyecto(repo, p);
      col.querySelector('.repo').href = repo.html_url;
      const url = urlDespliegue(repo, p);
      const boton = col.querySelector('.despliegue');
      if (url) boton.onclick = () => verDespliegue(url, p.titulo);
      else { boton.disabled = true; boton.textContent = 'Sin despliegue'; }
      lista.append(col);
    });
    if (!lista.children.length) lista.textContent = 'Revisa los nombres en js/proyectos.js';
  } catch (error) {
    lista.textContent = 'No se pudieron cargar. Revisa tu usuario en js/proyectos.js o intenta más tarde.';
  }
}

async function verProyecto(repo, p) {
  const el = id => document.getElementById(id);
  el('titulo').textContent = p.titulo;
  el('codigo').hidden = false;
  el('codigo').href = repo.html_url;
  el('readme').hidden = false;
  el('info').textContent = `${p.descripcion} (${repo.language || 'varios'})`;
  const url = urlDespliegue(repo, p);
  el('demo').hidden = !url;
  el('demo').onclick = e => {
    e.preventDefault();
    el('detalle').addEventListener('hidden.bs.modal', () => verDespliegue(url, p.titulo), { once: true });
    bootstrap.Modal.getOrCreateInstance(el('detalle')).hide();
  };
  if (url) el('demo').href = url;
  el('readme').textContent = 'Cargando…';
  bootstrap.Modal.getOrCreateInstance(el('detalle')).show();
  let texto = 'Este proyecto todavía no tiene README.';
  try {
    const res = await fetch(`${API}/repos/${repo.full_name}/readme`, {
      headers: { Accept: 'application/vnd.github.raw+json' }
    });
    if (res.ok) texto = await res.text();
  } catch (error) {
    texto = 'No se pudo cargar el README.';
  }
  if (el('titulo').textContent === p.titulo) el('readme').textContent = texto;
}

cargarProyectos();
