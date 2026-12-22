const paginas = [
  ['index.html', 'Inicio'],
  ['atractivos.html', 'Atractivos'],
  ['mapa-y-servicios.html', 'Mapa y servicios'],
  ['eventos.html', 'Eventos'],
  ['sobre-santa-cruz.html', 'Sobre Santa Cruz'],
]
function header() {
  const actual = location.pathname.split('/').pop() || 'index.html'
  const el = document.querySelector('#header')
  el.innerHTML = `<a href="index.html"><img class="header__logo" src="img/logo-color.png" alt="Santa Cruz de la Sierra, ir al inicio"></a>
    <button class="header__menu" aria-label="Menú" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button>
    <nav id="menu" class="nav">${paginas.map(([url, nombre]) =>
      `<a href="${url}" ${url === actual || url === actual + '.html' ? 'aria-current="page"' : ''}>${nombre}</a>`).join('')}</nav>`
  const boton = el.querySelector('button')
  const alternar = (abrir) => {
    boton.setAttribute('aria-expanded', abrir)
    el.querySelector('nav').classList.toggle('nav--abierto', abrir)
  }
  boton.onclick = () => alternar(boton.getAttribute('aria-expanded') !== 'true')
  addEventListener('keydown', (e) => e.key === 'Escape' && alternar(false))
}
