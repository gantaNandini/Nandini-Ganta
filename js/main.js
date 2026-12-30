const toggle = document.querySelector('button')
function theme(dark) {
  document.body.classList.toggle('dark', dark)
  toggle.setAttribute('aria-pressed', String(dark))
}
toggle.onclick = () => {
  theme(!document.body.classList.contains('dark'))
  localStorage.setItem('appearance', toggle.getAttribute('aria-pressed'))
}
theme(localStorage.getItem('appearance') === 'true')
