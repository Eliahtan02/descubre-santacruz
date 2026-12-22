// Enlaces a Google Maps. Para fijar un lugar exacto, añade su enlace en "exactos".
const exactos = {
  // 'Ibis': 'https://maps.app.goo.gl/...',
}
const busquedas = {
  'La Recova, paseo artesanal': 'Paseo Artesanal La Recova',
  'Ibis': 'Hotel ibis',
  'Hotel Cortez': 'Hotel Cortez',
  'Parque Amboró': 'Parque Nacional Amboró',
}
const enMaps = (nombre) => {
  // El Amboró está fuera de la ciudad
  const zona = nombre === 'Parque Amboró' ? ', Santa Cruz, Bolivia' : ', Santa Cruz de la Sierra, Bolivia'
  const url = exactos[nombre] || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent((busquedas[nombre] || nombre) + zona)
  return `<a class="lugar" href="${url}" target="_blank" rel="noopener" title="Ver en Google Maps">${nombre}</a>`
}
