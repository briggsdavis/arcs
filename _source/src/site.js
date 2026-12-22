const $$ = (s, r = document) => [...r.querySelectorAll(s)]
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const clamp = (n) => Math.min(1, Math.max(0, n))

/* header: clear over the hero, hides on the way down, returns on the way up */
const header = document.querySelector('.site-header'), menu = document.querySelector('.menu')
const setMenu = (open) => { header.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); document.body.style.overflow = open ? 'hidden' : '' }
menu.addEventListener('click', () => setMenu(!header.classList.contains('open')))
addEventListener('keydown', (e) => { if (e.key === 'Escape' && header.classList.contains('open')) { setMenu(false); menu.focus() } })
matchMedia('(min-width: 1141px)').addEventListener('change', () => setMenu(false))
header.addEventListener('focusin', () => header.classList.remove('away'))

/* paragraph that fills in, one character at a time */
const fill = document.querySelector('[data-fill]')
let letters = []
if (fill && !calm) {
  const text = fill.textContent
  const spoken = Object.assign(document.createElement('span'), { className: 'sr', textContent: text }), shown = document.createElement('span')
  shown.setAttribute('aria-hidden', 'true')
  shown.append(...[...text].map((c) => Object.assign(document.createElement('i'), { textContent: c })))
  fill.replaceChildren(spoken, shown)
  letters = $$('i', shown)
}

/* everything tied to scroll position runs once per frame */
const parallax = calm ? [] : $$('[data-parallax]'), expand = calm ? null : document.querySelector('[data-expand]'), cardEl = document.querySelector('.expand-card')
let lastY = scrollY, queued = false
function frame() {
  queued = false
  const y = scrollY, vh = innerHeight
  header.classList.toggle('top', y < 24)
  if (Math.abs(y - lastY) > 5) { header.classList.toggle('away', y > lastY && y > 140 && !header.classList.contains('open')); lastY = y }
  const boxes = parallax.map((el) => el.getBoundingClientRect())
  const fillBox = letters.length && fill.getBoundingClientRect(), expandBox = expand?.getBoundingClientRect()
  boxes.forEach((b, i) => {
    if (b.bottom < -100 || b.top > vh + 100) return
    const p = clamp((vh - b.top) / (vh + b.height)) // 0 entering, 1 leaving
    parallax[i].style.setProperty('--shift', ((p - 0.5) * 0.19 * b.height).toFixed(1) + 'px')
  })
  if (fillBox) {
    const start = vh * 0.86, end = vh * 0.5 - fillBox.height * 0.5, n = Math.round(clamp((start - fillBox.top) / (start - end)) * letters.length)
    letters.forEach((l, i) => l.classList.toggle('on', i < n))
  }
  if (expandBox) {
    const run = expandBox.height - vh, p = -expandBox.top / run
    const card = clamp((p - 0.5) / 0.22)
    expand.style.setProperty('--grow', clamp((p + 0.3) / 0.75).toFixed(4))
    expand.style.setProperty('--card', card.toFixed(3))
    cardEl.classList.toggle('off', card === 0)
  }
}
const queue = () => { if (!queued) { queued = true; requestAnimationFrame(frame) } }
addEventListener('scroll', queue, { passive: true }); addEventListener('resize', queue)
frame()

/* fade in on scroll, with neighbours slightly staggered */
const count = (el) => {
  const end = +el.dataset.count, begin = performance.now()
  const tick = (now) => { const p = clamp((now - begin) / 1800); el.textContent = Math.round(end * (1 - (1 - p) ** 3)).toLocaleString('en-US'); if (p < 1) requestAnimationFrame(tick) }
  requestAnimationFrame(tick)
}
if (!calm) $$('[data-count]').forEach((el) => { el.textContent = '0' })
const seen = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
  if (!isIntersecting) return
  seen.unobserve(target); target.classList.add('in')
  if (!calm) $$('[data-count]', target).forEach(count)
}), { rootMargin: '0px 0px -8% 0px' })
$$('[data-reveal]').forEach((el) => {
  const i = [...el.parentElement.children].filter((c) => c.hasAttribute('data-reveal')).indexOf(el)
  if (el.matches('.card, .partner, .stats > div, .contact-grid > div, .footer-grid > *')) el.style.setProperty('--delay', (i % 3) * 0.1 + 's')
  seen.observe(el)
})

/* list or gallery layout, remembered between visits */
const entries = document.querySelector('[data-entries]')
if (entries) {
  const buttons = $$('[data-view]')
  const show = (view) => { entries.classList.toggle('grid', view === 'grid'); buttons.forEach((b) => b.setAttribute('aria-pressed', b.dataset.view === view)); queue() }
  buttons.forEach((b) => b.addEventListener('click', () => { show(b.dataset.view); try { localStorage.setItem('arcs-view', b.dataset.view) } catch {} }))
  try { show(localStorage.getItem('arcs-view') || 'list') } catch {}
}
