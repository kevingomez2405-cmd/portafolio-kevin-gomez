const $ = id => document.getElementById(id);

// index.html: futuros proyectos (se editan en proyectos.js)
if ($('futuros')) {
  FUTUROS.forEach(p => {
    const tarjeta = document.createElement('article');
    tarjeta.className = 'proyecto aparece panel p-3 mb-3';
    tarjeta.innerHTML = `<h3 class="h6">${p.nombre}</h3>
      <p class="small mb-2">${p.descripcion}</p>
      <button class="btn btn-sm btn-info">Ver más</button>`;
    tarjeta.querySelector('button').onclick = () => verFuturo(p);
    $('futuros').append(tarjeta);
  });
}

function verFuturo(p) {
  $('titulo').textContent = p.nombre;
  $('info').textContent = p.detalle || p.descripcion;
  $('codigo').hidden = true;
  $('demo').hidden = true;
  $('readme').hidden = false;
  $('readme').textContent = `Estado: en planeación${p.tecnologias ? '\nTecnologías: ' + p.tecnologias : ''}`;
  bootstrap.Modal.getOrCreateInstance($('detalle')).show();
}

// comenta.html: reseñas guardadas solo en este navegador
if ($('publicar')) {
  let resenas = [];
  try { resenas = JSON.parse(localStorage.getItem('resenas')) || []; } catch (e) {}

  const pintar = texto => {
    const item = document.createElement('p');
    item.className = 'panel p-2';
    item.textContent = texto;
    $('lista').prepend(item);
  };
  resenas.forEach(pintar);

  const proyecto = new URLSearchParams(location.search).get('proyecto');
  if (proyecto) $('texto').value = `Sobre ${proyecto}: `;

  $('publicar').onclick = () => {
    const texto = $('texto').value.trim();
    if (!texto) return $('texto').focus();
    const resena = `${$('nombre').value.trim() || 'Anónimo'}: ${texto}`;
    resenas.push(resena);
    try { localStorage.setItem('resenas', JSON.stringify(resenas)); } catch (e) {}
    pintar(resena);
    $('texto').value = '';
  };
}
