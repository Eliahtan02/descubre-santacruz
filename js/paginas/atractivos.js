const opciones = [['museos', 'Museos'], ['aventura', 'Aventura'], ['area', 'Área pública'], ['gastronomia', 'Gastronomía']]
const pedida = new URLSearchParams(location.search).get('categoria')
filtros(opciones, opciones.some(([c]) => c === pedida) ? pedida : 'todos', (clave) => {
  document.querySelector('#lista').innerHTML = atractivos
    .filter(([, c]) => clave === 'todos' || c === clave).map(turistica).join('')
})

// Al llegar desde "No te lo puedes perder", baja hasta la tarjeta indicada
const tarjeta = location.hash && document.getElementById(location.hash.slice(1))
if (tarjeta) addEventListener('load', () => tarjeta.scrollIntoView())
