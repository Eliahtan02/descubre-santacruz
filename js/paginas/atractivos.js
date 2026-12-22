const opciones = [['museos', 'Museos'], ['aventura', 'Aventura'], ['area', 'Área pública'], ['gastronomia', 'Gastronomía']]
const pedida = new URLSearchParams(location.search).get('categoria')
filtros(opciones, opciones.some(([c]) => c === pedida) ? pedida : 'todos', (clave) => {
  document.querySelector('#lista').innerHTML = atractivos
    .filter(([, c]) => clave === 'todos' || c === clave).map(turistica).join('')
})
