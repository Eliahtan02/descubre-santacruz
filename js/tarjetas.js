const P = '00:00 a 00:00'
const hueco = '<div class="hueco">Imagen pendiente</div>'
const tonos = ['ocre', 'oliva', 'bosque', 'terracota']
const icono = (n) => `<img class="icono" src="img/iconos/${n}.png" alt="">`
const categorias = { museos: ['ocre', 'gris'], aventura: ['bosque', 'oliva'], area: ['oliva', 'verde'], gastronomia: ['terracota', 'gris'] }
const slug = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const foto = (nombre) => hueco.replace('class="hueco"', `class="hueco" data-foto="${nombre}"`)
const turistica = ([nombre, categoria, info = {}]) => {
const [t, c] = categorias[categoria]
  return `<article id="${slug(nombre)}" class="tarjeta tono-${t}"><h3>${enMaps(nombre)}</h3>${foto(slug(nombre))}
  <p>${info.texto || 'Descripción pendiente.'}</p>
  <p class="dato"><b>Horarios</b><br>${info.horario || 'Por confirmar'}</p>
  <p class="dato fila">${icono('pin-' + c)}${info.direccion || 'Dirección por confirmar'}</p>
  <p class="dato fila">${icono('bus-' + c)}Líneas cercanas: ${info.lineas || 'por confirmar'}</p></article>`
}
const evento = (clave) => {
  const info = detalleEventos[clave] || {}
  return `<article class="tarjeta evento tono-lima">${foto(clave)}
  <h3>${info.titulo || 'Evento por anunciar'}</h3>
  <p class="dato">${info.lugar ? enMaps(info.lugar) : 'Lugar por confirmar'}</p>
  <p class="dato fila">${icono('reloj')}${info.hora || 'Hora por confirmar'}</p>
  <p class="dato fila">${icono('calendario')}${info.fecha || 'Fecha por confirmar'}</p></article>`
}
const servicio = (item) => {
  const [nombre, info = {}] = [].concat(item)
  return `<article class="servicio"><h3>${enMaps(nombre)}</h3>${foto(slug(nombre))}
  <p class="horario">Horarios<br>${info.horario || 'Por confirmar'}<br>${info.direccion || ''}</p>
  <div class="precio"><p>Precio inicial<br>${info.precio || 'Consultar'}</p>
  <p>Telf. contacto<br>${info.telefono || 'Por confirmar'}</p></div></article>`
}
const transporte = ([nombre, texto]) => `<article><img class="app-logo" src="img/${nombre.toLowerCase()}.png" alt="">
  <h3>${nombre}</h3><p>${texto}</p></article>`

