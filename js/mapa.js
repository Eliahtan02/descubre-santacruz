// Centro aproximado (Plaza 24 de Septiembre). Verificar antes de publicar.
const centro = [-17.7833, -63.1821]
function mapa() {
  const m = L.map('mapa', { scrollWheelZoom: false }).setView(centro, 14)
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap' }).addTo(m)
  L.circleMarker(centro, { color: '#873B0B' }).addTo(m).bindPopup('Centro de la ciudad')
}
