function filtros(opciones, inicial, alElegir) {
  const caja = document.querySelector('#filtros')
  const elegir = (clave) => {
    caja.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.clave === clave))
    alElegir(clave)
  }
  caja.innerHTML = opciones
    .map(([clave, nombre]) => `<button class="boton boton--ocre" data-clave="${clave}">${nombre}</button>`).join('')
  caja.onclick = (e) => e.target.dataset.clave && elegir(e.target.getAttribute('aria-pressed') === 'true' ? 'todos' : e.target.dataset.clave)
  elegir(inicial)
}
