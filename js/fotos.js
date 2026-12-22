// Si existe img/fotos/<nombre>.(jpg|jpeg|png|webp), reemplaza el recuadro con la X.
function ponerFotos() {
  document.querySelectorAll('.hueco[data-foto]:not([data-revisado])').forEach((caja) => {
    caja.dataset.revisado = 'si'
    const probar = ([ext, ...resto]) => {
      if (!ext) return
      const url = `img/fotos/${caja.dataset.foto}.${ext}`
      const img = new Image()
      img.onload = () => {
        caja.style.backgroundImage = `url("${url}")`
        caja.classList.add('con-foto')
      }
      img.onerror = () => probar(resto)
      img.src = url
    }
    probar(['jpg', 'jpeg', 'png', 'webp'])
  })
}
ponerFotos()
new MutationObserver(ponerFotos).observe(document.body, { childList: true, subtree: true })
