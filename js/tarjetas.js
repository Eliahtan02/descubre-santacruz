const P = '00:00 a 00:00'
const hueco = '<div class="hueco">Imagen pendiente</div>'
const tonos = ['ocre', 'oliva', 'bosque', 'terracota']
const icono = (n) => `<img class="icono" src="img/iconos/${n}.png" alt="">`
const categorias = { museos: ['ocre', 'gris'], aventura: ['bosque', 'oliva'], area: ['oliva', 'verde'], gastronomia: ['terracota', 'gris'] }
const slug = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const foto = (nombre) => hueco.replace('class="hueco"', `class="hueco" data-foto="${nombre}"`)
const turistica = ([nombre, categoria]) => {
  const [t, c] = categorias[categoria]
  return `<article class="tarjeta tono-${t}"><h3>${enMaps(nombre)}</h3>${foto(slug(nombre))}<p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.</p>
  <p class="dato"><b>Horarios</b><br>Lunes a viernes: ${P}<br>Sábado y domingo: ${P}</p>
  <p class="dato fila">${icono('pin-' + c)}Calle pendiente, #000</p><p class="dato fila">${icono('bus-' + c)}Líneas cercanas: 00, 00, 00</p></article>`
}
const evento = (clave) => `<article class="tarjeta evento tono-lima">${foto(clave)}<h3>Inauguración de exposición</h3>
  <p class="dato">${enMaps('Manzana 1 Espacio de Arte')}</p><p class="dato fila">${icono('reloj')}${P}</p>
  <p class="dato fila">${icono('calendario')}00 de mes</p></article>`
const servicio = (nombre) => `<article class="servicio"><h3>${enMaps(nombre)}</h3>${foto(slug(nombre))}
  <p class="horario">Horarios<br>Lunes a viernes: ${P}<br>Sábado y domingo: ${P}</p>
  <div class="precio"><p>Precio inicial<br>00 Bs</p><p>Telf. contacto<br>00000000</p></div></article>`
const transporte = ([nombre, texto]) => `<article><img class="app-logo" src="img/${nombre.toLowerCase()}.png" alt="">
  <h3>${nombre}</h3><p>${texto}</p></article>`
