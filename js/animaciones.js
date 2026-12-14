// Tarjetas y paneles entran cada vez que aparecen en pantalla
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const vistos = new WeakSet();
  const observador = new IntersectionObserver(entradas => {
    entradas.filter(e => e.isIntersecting).forEach((e, i) => {
      observador.unobserve(e.target);
      e.target.animate(
        [{ opacity: 0, transform: 'translateY(80px) scale(.8)' },
         { opacity: 1, transform: 'none' }],
        { duration: 800, delay: i * 180, easing: 'cubic-bezier(.2,1.4,.4,1)', fill: 'backwards' }
      );
    });
  });
  const buscar = () => document.querySelectorAll('.tarjeta, .panel').forEach(el => {
    if (!vistos.has(el)) { vistos.add(el); observador.observe(el); }
  });
  buscar();
  new MutationObserver(buscar).observe(document.body, { childList: true, subtree: true });
}
