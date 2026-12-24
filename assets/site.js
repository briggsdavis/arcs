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

/* home page photos: each step's bar fills, then the next photo fades in. No automatic change for people who prefer less motion. */
const hero = document.querySelector('[data-hero]')
let open = () => {}
if (hero) {
  const slides = $$('.slide', hero), steps = $$('[data-slide]', hero), words = $$('.chain span', hero)
  let wanted = 0
  const load = (n) => {
    const im = slides[n].querySelector('img')
    if (im.dataset.src) { im.sizes ||= '100vw'; im.srcset = im.dataset.srcset; im.src = im.dataset.src; delete im.dataset.src }
    return im.complete ? Promise.resolve() : new Promise((done) => { im.onload = im.onerror = done })
  }
  const show = async (n) => {
    wanted = n
    await load(n) // the current photo stays until the next one is ready
    if (wanted !== n) return
    slides.forEach((s, i) => { s.classList.toggle('now', i === n); s.toggleAttribute('aria-hidden', false); if (i !== n) s.setAttribute('aria-hidden', 'true') })
    words.forEach((w, i) => w.classList.toggle('now', i === n))
    steps.forEach((b, i) => { b.classList.toggle('done', i < n); if (i === n) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current') })
    load((n + 1) % slides.length)
  }
  steps.forEach((b, i) => {
    b.addEventListener('click', () => { hero.classList.add('held'); show(i) })
    b.firstElementChild.addEventListener('animationend', () => show((i + 1) % slides.length))
  })
  // opening sequence (see "home page opening" in site.css); the photos start changing once it has finished
  const root = document.documentElement, wait = (ms) => new Promise((done) => setTimeout(done, ms))
  open = async () => {
    await Promise.race([load(0).then(() => slides[0].querySelector('img').decode()).catch(() => {}), wait(3000)])
    root.classList.add('opened')
    if (!calm) await wait(2800)
    root.classList.remove('intro')
    load(1)
    if (!calm) hero.classList.add('run')
  }
}

/* everything tied to scroll position runs once per frame */
const parallax = calm ? [] : $$('[data-parallax]'), strength = parallax.map((el) => (el.closest('.hero') ? 0.285 : 0.19)) // heroes move 50% more
const growing = calm ? [] : $$('[data-grow]').map((el) => [el, el.parentElement]) // measured on the wrapper, which does not scale
const expand = calm ? null : document.querySelector('[data-expand]'), cardEl = document.querySelector('.expand-card')
const main = document.querySelector('main'), footer = document.querySelector('.site-footer')
let lastY = scrollY, queued = false
function frame() {
  queued = false
  const y = scrollY, vh = innerHeight
  header.classList.toggle('top', y < 24)
  if (Math.abs(y - lastY) > 5) { header.classList.toggle('away', y > lastY && y > 140 && !header.classList.contains('open')); lastY = y }
  const boxes = parallax.map((el) => el.getBoundingClientRect())
  const fillBox = letters.length && fill.getBoundingClientRect(), expandBox = expand?.getBoundingClientRect()
  const growBoxes = growing.map(([, box]) => box.getBoundingClientRect())
  const footTop = footer.getBoundingClientRect().top
  boxes.forEach((b, i) => {
    if (b.bottom < -100 || b.top > vh + 100) return
    const p = clamp((vh - b.top) / (vh + b.height)) // 0 entering, 1 leaving
    parallax[i].style.setProperty('--shift', ((p - 0.5) * strength[i] * b.height).toFixed(1) + 'px')
  })
  if (!calm) { // the footer slides over the page: the page slows down, the footer's own content settles into place
    const p = clamp((vh - footTop) / Math.min(footer.offsetHeight, vh))
    main.style.setProperty('--under', p ? (p * 110).toFixed(1) + 'px' : '0')
    footer.style.setProperty('--rise', ((p - 1) * 80).toFixed(1) + 'px')
  }
  growBoxes.forEach((b, i) => { // 20% larger by the time the logo reaches the middle of the screen
    if (b.height && b.bottom > -100 && b.top < vh + 100) growing[i][0].style.setProperty('--grow', (1 + 0.2 * clamp((vh - (b.top + b.height / 2)) / (vh / 2))).toFixed(4))
  })
  if (fillBox) {
    const start = vh * 0.86, end = vh * 0.5 - fillBox.height * 0.5, n = Math.round(clamp((start - fillBox.top) / (start - end)) * letters.length)
    letters.forEach((l, i) => l.classList.toggle('on', i < n))
  }
  if (expandBox) {
    const run = expandBox.height - vh, p = -expandBox.top / run
    const card = clamp((p - 0.5) / 0.22)
    expand.style.setProperty('--grow', clamp((p + 0.45) / 0.9).toFixed(4))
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
  const tick = (now) => { const p = clamp((now - begin) / 2570); el.textContent = Math.round(end * (1 - (1 - p) ** 3)).toLocaleString('en-US'); if (p < 1) requestAnimationFrame(tick) }
  requestAnimationFrame(tick)
}
if (!calm) $$('[data-count]').forEach((el) => { el.textContent = '0' })
const seen = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
  if (!isIntersecting) return
  seen.unobserve(target); target.classList.add('in')
  if (!calm) $$('[data-count]', target).forEach(count)
}), { rootMargin: '0px 0px -8% 0px' })
const revealed = []
$$('[data-reveal]').forEach((el) => {
  const i = [...el.parentElement.children].filter((c) => c.hasAttribute('data-reveal')).indexOf(el)
  if (el.matches('.card, .post, .stats > div, .contact-grid > div, .footer-grid > *, .member')) el.style.setProperty('--delay', (i % 3) * 0.1 + 's')
  revealed.push(el)
})
const startReveals = () => { open(); revealed.forEach((el) => seen.observe(el)) }

/* list or gallery layout, remembered between visits, and search by title */
const entries = document.querySelector('[data-entries]')
if (entries) {
  const buttons = $$('[data-view]'), items = $$('.entry', entries)
  const show = (view) => { entries.classList.toggle('grid', view === 'grid'); buttons.forEach((b) => b.setAttribute('aria-pressed', b.dataset.view === view)); frame() }
  const parts = items.flatMap((el, i) => [[$$('.media', el)[0], 'image' + i], [$$('.entry-text', el)[0], 'text' + i], [$$('.go', el)[0], 'arrow' + i]])
  const settle = () => items.forEach((el) => { seen.unobserve(el); el.style.transition = 'none'; el.classList.add('in') })
  const name = (on) => parts.forEach(([el, n]) => { el.style.viewTransitionName = on ? n : '' })
  let moves = 0, land = () => {}
  buttons.forEach((b) => b.addEventListener('click', () => {
    if (b.getAttribute('aria-pressed') === 'true') return
    try { localStorage.setItem('arcs-view', b.dataset.view) } catch {}
    land(); settle()
    if (calm || !document.startViewTransition) return show(b.dataset.view)
    const id = ++moves
    name(true)
    document.startViewTransition(() => show(b.dataset.view)).finished.finally(() => { if (id === moves) name(false) })
  }))
  try { show(localStorage.getItem('arcs-view') || 'list') } catch {}

  const plain = (s) => s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N}\s]/gu, '').toLowerCase()
  const titles = items.map((el) => plain(el.querySelector('h2').textContent)), status = document.querySelector('[data-search-status]')
  /* results change in one movement: stories that no longer match fade where they are, the others glide to their new place, and the page below follows.
     Typing again part-way carries on from wherever everything is at that moment. */
  const time = 600, ease = 'cubic-bezier(.22,1,.36,1)', running = new Map(), leaving = new Set()
  let shown = new Set(items), until = 0, typing
  const stop = (el) => { running.get(el)?.cancel(); running.delete(el) }
  const play = (el, frames, options, done) => {
    stop(el)
    const move = el.animate(frames, { duration: time, easing: ease, fill: 'backwards', ...options })
    running.set(el, move)
    move.onfinish = () => { done?.(); if (running.get(el) === move) stop(el) }
  }
  const back = (el) => { leaving.delete(el); el.classList.remove('gliding'); el.inert = false; el.style.cssText = 'transition:none' }
  const gone = (el) => { back(el); el.hidden = true }
  land = () => { [...running.keys()].forEach(stop); items.forEach((el) => el.classList.remove('gliding')); [...leaving].forEach(gone); entries.style.overflow = '' }
  const follow = () => { frame(); if (performance.now() < until) requestAnimationFrame(follow) } // keeps the photos' parallax in step
  const say = (words, n) => {
    status.classList.toggle('sr', n > 0); status.classList.toggle('empty', !n)
    status.textContent = !words.length ? '' : n ? n + (n === 1 ? ' result' : ' results') : 'No titles match your search.'
    entries.style.borderColor = n ? '' : 'transparent'
  }
  const filter = (value) => {
    const words = plain(value).split(/\s+/).filter(Boolean), next = new Set(items.filter((el, i) => words.every((w) => titles[i].includes(w))))
    if (next.size === shown.size && [...next].every((el) => shown.has(el))) return say(words, next.size)
    if (calm) { settle(); items.forEach((el) => { el.hidden = !next.has(el) }); shown = next; say(words, next.size); return frame() }

    const box = entries.getBoundingClientRect(), wasEmpty = !shown.size, noteHeight = wasEmpty ? status.offsetHeight : 0
    const before = new Map(items.filter((el) => !el.hidden).map((el) => { const r = el.getBoundingClientRect(); return [el, { x: r.left - box.left, y: r.top - box.top, w: r.width, h: r.height, o: getComputedStyle(el).opacity }] }))
    settle()
    stop(entries); stop(status)
    items.forEach((el) => {
      if (next.has(el)) { stop(el); back(el); el.hidden = false; return }
      if (!shown.has(el)) return // already hidden or on its way out
      const { x, y, w, h, o } = before.get(el)
      leaving.add(el); el.inert = true
      Object.assign(el.style, { position: 'absolute', left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' })
      play(el, [{ opacity: o, transform: 'none' }, { opacity: 0, transform: 'scale(.97)' }], { duration: 260, easing: 'ease', fill: 'both' }, () => gone(el))
    })
    shown = next
    say(words, next.size)

    const now = entries.getBoundingClientRect(), after = [...next].map((el) => [el, el.getBoundingClientRect()])
    after.forEach(([el, r]) => {
      const from = before.get(el)
      el.classList.toggle('gliding', !!from) // passes in front of the stories that are fading out
      if (from) play(el, [{ opacity: from.o, transform: `translate(${from.x - r.left + now.left}px,${from.y - r.top + now.top}px)` }, { opacity: 1, transform: 'none' }], {}, () => el.classList.remove('gliding'))
      else play(el, [{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'none' }], { delay: 120 })
    })
    entries.style.overflow = 'clip'
    play(entries, [{ height: box.height + noteHeight + 'px' }, { height: now.height + 'px' }], {}, () => { entries.style.overflow = '' })
    if (!next.size) play(status, [{ height: 0, paddingBlock: 0, opacity: 0, overflow: 'clip' }, { height: status.offsetHeight + 'px', opacity: 1, overflow: 'clip' }])
    const idle = performance.now() >= until
    until = performance.now() + time + 200
    if (idle) follow()
  }
  document.querySelector('[data-search]').addEventListener('input', (e) => { clearTimeout(typing); typing = setTimeout(filter, 130, e.target.value) }) // waits for a short pause between letters
}

/* contact page: choose a person, also reachable by address: /contact/#malawi */
const people = document.querySelector('[data-people]')
if (people) {
  const tabs = $$('[role=tab]', people), panels = tabs.map((b) => document.getElementById(b.getAttribute('aria-controls'))), faces = $$('[data-face]')
  const pick = (n) => {
    tabs.forEach((b, i) => { b.setAttribute('aria-selected', i === n); b.tabIndex = i === n ? 0 : -1; panels[i].hidden = i !== n; faces[i].hidden = i !== n })
    frame()
  }
  const choose = (n) => { pick(n); panels[n].classList.add('swap'); faces[n].classList.add('swap') }
  tabs.forEach((b, i) => {
    b.addEventListener('click', () => choose(i))
    b.addEventListener('keydown', (e) => {
      const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key]
      if (to === undefined) return
      e.preventDefault(); const n = (to + tabs.length) % tabs.length; choose(n); tabs[n].focus()
    })
  })
  pick(Math.max(0, panels.findIndex((p) => '#' + p.id === location.hash)))
}

/* who we are: one biography open at a time */
const team = document.querySelector('[data-team]')
if (team) {
  const more = $$('.member-more', team)
  more.forEach((b) => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') !== 'true'
    more.forEach((m) => {
      const on = m === b && open
      m.setAttribute('aria-expanded', on); document.getElementById(m.getAttribute('aria-controls')).classList.toggle('open', on)
    })
  }))
}

/* fast travel: appears once the photo at the top is behind you, marks the section being read, and turns each line white while it is over a photo or the footer */
const rail = document.querySelector('[data-rail]')
if (rail) {
  document.body.append(rail) // <main> moves as the footer slides in, which would carry the lines with it
  const links = $$('a', rail), stops = links.map((a) => document.getElementById(a.hash.slice(1))), dark = $$('.closing, .site-footer'), top = document.querySelector('.hero')
  const mark = () => {
    const areas = dark.map((el) => el.getBoundingClientRect()), tops = links.map((a) => { const r = a.getBoundingClientRect(); return r.top + r.height / 2 })
    rail.classList.toggle('on', top.getBoundingClientRect().bottom < tops[0] - 22)
    let now = -1
    stops.forEach((el, i) => { if (el.getBoundingClientRect().top < innerHeight * 0.4) now = i })
    links.forEach((a, i) => {
      a.classList.toggle('light', areas.some((r) => r.top < tops[i] && r.bottom > tops[i]))
      if (i === now) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current')
    })
  }
  addEventListener('scroll', () => requestAnimationFrame(mark), { passive: true }); addEventListener('resize', mark); mark()
}

/* partner filters, also reachable by address: /partners/#malawi */
const filters = $$('[data-filter]')
if (filters.length) {
  const rows = $$('.partner'), names = filters.map((b) => b.dataset.filter)
  const apply = (name) => {
    filters.forEach((b) => b.setAttribute('aria-pressed', b.dataset.filter === name))
    rows.forEach((r) => { r.hidden = name !== 'all' && r.dataset.group !== name })
    frame()
  }
  filters.forEach((b) => b.addEventListener('click', () => {
    const name = b.dataset.filter
    rows.forEach((r) => { r.style.transition = 'none'; r.classList.remove('in') })
    apply(name)
    void document.body.offsetHeight
    rows.forEach((r) => { r.style.transition = ''; seen.unobserve(r); seen.observe(r) })
    document.querySelector('[data-filter-status]').textContent = rows.filter((r) => !r.hidden).length + ' partners shown'
    history.replaceState(null, '', name === 'all' ? location.pathname : '#' + name)
  }))
  if (names.includes(location.hash.slice(1))) apply(location.hash.slice(1))
}

/* country maps: the outline draws itself, then the districts light up in turn; hover or tap one for its name */
$$('[data-map]').forEach((map) => {
  const tips = $$('[data-tip]', map)
  const show = (n) => tips.forEach((el, i) => el.classList.toggle('show', i === n))
  $$('[data-district]', map).forEach((el, i) => {
    el.addEventListener('pointerenter', () => show(i))
    el.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') show(-1) })
  })
  document.addEventListener('pointerdown', (e) => { if (!map.contains(e.target.closest('[data-district]'))) show(-1) })
  if (calm) return
  map.classList.add('wait')
  const start = new IntersectionObserver((hits) => {
    if (!hits.some((h) => h.isIntersecting)) return
    start.disconnect()
    map.classList.replace('wait', 'play')
  }, { threshold: 0.45 })
  start.observe(map)
})

/* approach cards: each one stops under the green title and the next slides over it. Cards taller than the screen stop once their end is in view. */
const stack = document.querySelector('[data-stack]')
if (stack) {
  const cards = $$('.pillar', stack), beam = stack.querySelector('.beam')
  const size = () => {
    stack.style.setProperty('--beam', beam.offsetHeight + 'px')
    cards.forEach((c) => c.style.setProperty('--h', c.offsetHeight + 'px'))
    stack.style.setProperty('--last', cards.at(-1).offsetHeight + 'px')
  }
  new ResizeObserver(size).observe(stack); size()
}

/* approach wheel: the segment being explained lights up; before and after, the whole wheel shows */
const approach = document.querySelector('[data-approach]')
if (approach) {
  const wheel = document.querySelector('.wheel'), steps = $$('[data-step] > div', approach), segments = $$('[data-segment]', wheel), stage = document.querySelector('.approach-stage')
  const light = () => {
    const narrow = getComputedStyle(approach).display === 'block'
    const line = narrow ? (stage.getBoundingClientRect().bottom + innerHeight) / 2 + 60 : innerHeight * 0.62
    let now = -1
    steps.forEach((s, i) => { if (s.getBoundingClientRect().top < line) now = i })
    if (scrollY < 40 || steps.at(-1).getBoundingClientRect().bottom < (narrow ? stage.getBoundingClientRect().bottom : innerHeight * 0.3)) now = -1
    wheel.classList.toggle('focus', now >= 0)
    segments.forEach((g, i) => g.classList.toggle('now', i === now))
  }
  addEventListener('scroll', () => requestAnimationFrame(light), { passive: true }); addEventListener('resize', light); light()
}

/* LinkedIn posts */
const postRow = document.querySelector('[data-posts]')
if (postRow) {
  const steps = $$('[data-post-step]')
  const sync = () => { steps[0].disabled = postRow.scrollLeft < 4; steps[1].disabled = postRow.scrollLeft > postRow.scrollWidth - postRow.clientWidth - 4 }
  steps.forEach((b) => b.addEventListener('click', () => postRow.scrollBy({ left: b.dataset.postStep * (postRow.firstElementChild.offsetWidth + 32), behavior: calm ? 'auto' : 'smooth' })))
  postRow.addEventListener('scroll', sync, { passive: true }); addEventListener('resize', sync); sync()
  $$('[data-post-toggle]').forEach((b) => b.addEventListener('click', () => {
    const open = b.previousElementSibling.classList.toggle('full')
    b.setAttribute('aria-expanded', open); b.textContent = open ? 'Show less' : 'Show full post'
  }))
}

/* page transition: cover this page, load the next one, pause, then wipe up and away */
const page = document.documentElement, WIPE = 700, PAUSE = 500
const idle = () => page.classList.remove('covering', 'covered', 'revealing')
let coveredAt = 0
try { coveredAt = +sessionStorage.getItem('arcs-wipe'); sessionStorage.removeItem('arcs-wipe') } catch {}
if (page.classList.contains('covered')) {
  setTimeout(() => {
    page.classList.add('revealing'); page.classList.remove('covered')
    setTimeout(startReveals, WIPE * 0.45)
    setTimeout(idle, WIPE + 50)
  }, Math.max(0, PAUSE - (Date.now() - coveredAt)))
} else startReveals()
document.addEventListener('click', (e) => {
  const a = e.target.closest('a')
  if (!a || calm || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return
  const url = new URL(a.href)
  if (url.origin !== location.origin || url.pathname === location.pathname) return
  e.preventDefault()
  if (page.classList.contains('covering')) return
  idle(); void page.offsetHeight
  page.classList.add('covering')
  setTimeout(() => { try { sessionStorage.setItem('arcs-wipe', Date.now()) } catch {} location.href = a.href }, WIPE)
})
// Coming back with the browser's back button restores the page as it was left, so clear the curtain.
addEventListener('pageshow', (e) => { if (e.persisted) { idle(); setMenu(false); try { sessionStorage.removeItem('arcs-wipe') } catch {} } })
