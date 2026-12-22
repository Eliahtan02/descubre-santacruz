filtros(Object.entries(eventos).map(([c, [nombre]]) => [c, nombre]), 'todos', (clave) => {
  document.querySelector('#lista').innerHTML = Object.entries(eventos)
    .filter(([c]) => clave === 'todos' || c === clave)
    .map(([c, [nombre, n]]) => `<h2 class="ancho">${nombre}</h2>` + Array.from({ length: n }, (_, i) => evento(`evento-${c}-${i + 1}`)).join('')).join('')
})
