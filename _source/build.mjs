// Builds the static site into the repository root, which hPanel serves. Run: npm run build
import { readFileSync as read, writeFileSync, mkdirSync, cpSync, rmSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { createHash } from 'node:crypto'
import { site, stats, partners, partnerFilters, linkedinPosts, externalPublications, featuredPublications, featuredUpdates, faqs, contacts, people, operations, approach, principles, heroSlides, woredas, malawiDistricts, practice, groups, team, closings, closingPhotos } from './src/data.mjs'

const root = import.meta.dirname, out = join(root, '..'), src = join(root, 'src')
// Only generated folders are cleared; everything else in the repository is left alone.
for (const d of ['assets', 'arcs-approach', 'arcs-information', 'contact', 'faq', 'partners', 'publications', 'updates', 'who-we-are']) rmSync(join(out, d), { recursive: true, force: true })
cpSync(join(src, 'static'), join(out, 'assets'), { recursive: true })
for (const f of ['site.css', 'site.js']) cpSync(join(src, f), join(out, 'assets', f))
const v = createHash('md5').update(read(join(src, 'site.css'))).update(read(join(src, 'site.js'))).digest('hex').slice(0, 8)

/* ---------- helpers ---------- */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const smart = (s) => s.replace(/(^|[\s([])"/g, '$1“').replace(/"/g, '”').replace(/'/g, '’')
const t = (s) => esc(smart(s))
const inline = (s) => t(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, a, u) => `<a href="${u}"${/^http/.test(u) ? ' target="_blank" rel="noopener"' : ''}>${a}</a>`)
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const dims = (name) => { // width and height from the webp header, so pages never jump while loading
  const b = read(join(out, 'public/images/photos', name + '.webp'))
  return b.toString('latin1', 12, 16) === 'VP8 ' ? [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff] : [1600, 1067]
}
const arrow = '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5"/></svg>'
const diag = '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 15 15 5M7 5h8v8"/></svg>'
const back = '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M17 10H4M9 5l-5 5 5 5"/></svg>'

function img(name, alt, { sizes = '100vw', eager = false, parallax = true, cls = '' } = {}) {
  const [w, h] = dims(name), [sw] = dims(name + '-sm')
  return `<div class="media ${cls}"${parallax ? ' data-parallax' : ''}><img src="/public/images/photos/${name}.webp" srcset="/public/images/photos/${name}-sm.webp ${sw}w, /public/images/photos/${name}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${t(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></div>`
}

function markdown(md) {
  return md.trim().split(/\n{2,}/).map((b) => {
    let m
    if ((m = b.match(/^## (.+)/))) return `<h2 id="${slugify(m[1])}" data-reveal>${t(m[1])}</h2>`
    if (b.startsWith('> ')) return `<blockquote data-reveal><p>“${t(b.slice(2))}”</p></blockquote>`
    if ((m = b.match(/^!\[(.*)\]\(([\w-]+)\)$/s))) {
      const [w, h] = dims(m[2]), chart = m[2].startsWith('figure-')
      return `<figure data-reveal${h > w ? ' class="portrait"' : ''}>${img(m[2], m[1].split(' ©')[0], { sizes: '(min-width: 900px) 800px, 100vw', parallax: !chart, cls: chart ? 'chart' : '' })}<figcaption>${t(m[1])}</figcaption></figure>`
    }
    if (b.startsWith('- ')) return `<ul data-reveal>${b.split('\n').map((l) => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`
    return `<p data-reveal>${inline(b)}</p>`
  }).join('\n')
}

function load(kind) {
  return readdirSync(join(src, 'content', kind)).filter((f) => f.endsWith('.md')).map((f) => {
    const [, head, body] = read(join(src, 'content', kind, f), 'utf8').match(/^---\n([\s\S]+?)\n---\n([\s\S]+)$/)
    const meta = Object.fromEntries(head.split('\n').map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()]))
    return { ...meta, order: +meta.order, body, kind, url: `/${kind}/${f.slice(0, -3)}/` }
  })
}
const byOrder = (a, b) => a.order - b.order
const updates = load('updates').sort(byOrder)
const publications = [...load('publications'), ...externalPublications.map((p) => ({ ...p, external: true }))].sort(byOrder)

/* ---------- shared pieces ---------- */
const nav = [['Home', '/'], ['ARCS Approach', '/arcs-approach/'], ['Who We Are', '/who-we-are/'], ['Partners', '/partners/'], ['Updates', '/updates/'], ['Publications and Research', '/publications/']]
const linkedinIcon = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.25 0h3.83v1.54h.05c.53-.95 1.84-1.95 3.79-1.95 4.05 0 4.8 2.5 4.8 5.76V21h-4v-5.23c0-1.25-.02-2.85-1.8-2.85-1.8 0-2.08 1.35-2.08 2.76V21h-4V9.75Z"/></svg>'
const meta = (a) => `<p class="meta">${[a.date, a.category].filter(Boolean).map((x) => `<span>${t(x)}</span>`).join('')}</p>`
const blank = '<svg class="blank" viewBox="0 0 80 100" role="img" aria-label="Photo to come"><circle cx="40" cy="42" r="15"/><path d="M10 100c0-20 12-34 30-34s30 14 30 34Z"/></svg>'
const target = (a) => (a.external ? ' target="_blank" rel="noopener"' : '')
const go = (a) => `<span class="go">${arrow}${a?.external ? '<span class="sr">Opens in a new tab</span>' : ''}</span>`

const card = (a) => `<article class="card" data-reveal><a href="${a.url}"${target(a)}>${img(a.image, a.alt, { sizes: '(min-width: 900px) 400px, 100vw' })}<h3>${t(a.title)}</h3><p class="excerpt">${t(a.excerpt)}</p><div class="card-foot">${meta(a)}${go(a)}</div></a></article>`
const isPublication = (a) => publications.includes(a)
const entry = (a) => `<article class="entry" data-reveal><a href="${a.url}"${target(a)}>${img(a.image, a.alt, { sizes: '(min-width: 700px) 400px, 100vw' })}<div class="entry-text"><h2>${t(a.title)}</h2>${a.authors ? `<p class="authors">${t(a.authors)}</p>` : ''}<p class="excerpt">${t(a.excerpt)}</p>${meta(a)}${isPublication(a) ? `<p class="read"><span>${a.external ? (a.category === 'Report' ? 'Read the full report' : 'Read the full paper') : 'Read the article'}</span></p>` : ''}</div>${go(a)}</a></article>`
const faqList = () => `<div class="faq">${faqs.map(([q, a]) => `<details data-reveal><summary><span>${t(q)}</span><span class="plus" aria-hidden="true"></span></summary><div><p>${a.replace(/'/g, '’')}</p></div></details>`).join('')}</div>`
const linkedinButton = `<a class="button" href="${site.linkedin}" target="_blank" rel="noopener">Follow ARCS on LinkedIn ${diag}</a>`

const footer = `<footer class="site-footer"><div class="wrap">
<div class="footer-grid">
<div data-reveal><a href="/" class="footer-logo"><img src="/public/images/brand/arcs-logo-white.png" width="489" height="380" alt="ARCS Consortium home" loading="lazy"></a><p>Agricultural Resilience through Climate Services. Funded by the Norwegian Agency for Development Cooperation (Norad).</p></div>
<nav aria-label="Footer" data-reveal><h2>Explore</h2><ul>${nav.slice(1).map(([l, u]) => `<li><a href="${u}">${l}</a></li>`).join('')}</ul></nav>
<nav aria-label="Information" data-reveal><h2>Information</h2><ul><li><a href="/arcs-information/">ARCS Information</a></li><li><a href="/faq/">FAQ</a></li><li><a href="/contact/">Contact</a></li></ul></nav>
<div data-reveal><h2>Connect</h2><p>Renata Jagustovic<br>Consortium Manager</p><p><a class="line" href="mailto:${site.email}">${site.email}</a></p><a class="social" href="${site.linkedin}" target="_blank" rel="noopener">${linkedinIcon}<span>LinkedIn</span></a></div>
</div><div class="footer-end"><span>© ${new Date().getFullYear()} ARCS Consortium. All rights reserved.</span><a href="#top">Back to top</a></div></div></footer>`

const closingSection = (name) => {
  const { photo, box, title, text } = closings[name], p = closingPhotos[photo]
  const callout = `<div class="wrap"><div class="callout" data-reveal><h2>${t(title)}</h2><p>${t(text)}</p></div></div>`, above = box === 'above'
  return `${above ? `<section class="closing-above">${callout}</section>` : ''}<section class="closing ${box}" style="--at:${p.at}${p.phone ? `;--phone:${p.phone}px` : ''}">${img(photo, p.alt, { cls: 'closing-photo' })}${above ? '' : callout}</section>`
}
const pages = []
function page(path, { title, description, body, overHero = false, image = 'farmer-with-phone', index = true, schema = [], type = 'website', closing }) {
  const active = (u) => (u === '/' ? path === '/' : path.startsWith(u))
  const links = nav.map(([l, u]) => `<a href="${u}"${active(u) ? ' aria-current="page"' : ''} data-label="${l}">${l}</a>`).join('')
  const fullTitle = path === '/' ? title : `${title} | ARCS Consortium`
  const html = `<!doctype html>
<html lang="en" id="top"${path === '/' ? ' class="intro"' : ''}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t(fullTitle)}</title><meta name="description" content="${t(description)}">
${index ? `<link rel="canonical" href="${site.url}${path}">` : '<meta name="robots" content="noindex">'}
<meta property="og:site_name" content="ARCS Consortium"><meta property="og:type" content="${type}"><meta property="og:title" content="${t(fullTitle)}"><meta property="og:description" content="${t(description)}"><meta property="og:url" content="${site.url}${path}"><meta property="og:image" content="${site.url}/public/images/photos/${image}.webp"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/public/images/brand/icon-192.png?v=2" type="image/png" sizes="192x192"><link rel="apple-touch-icon" href="/public/images/brand/icon-180.png?v=2">
<link rel="preload" href="/assets/fonts/roboto-latin.woff2" as="font" type="font/woff2" crossorigin>
<script>(function(d){d.classList.add('js');setTimeout(function(){d.classList.add('opened')},6000);try{if(sessionStorage.getItem('arcs-wipe')){d.classList.add('covered');setTimeout(function(){d.classList.remove('covered')},5000)}}catch(e){}})(document.documentElement)</script><link rel="stylesheet" href="/assets/site.css?v=${v}"><script src="/assets/site.js?v=${v}" defer></script>
${schema.map((s) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...s }).replace(/</g, '\\u003c')}</script>`).join('')}
</head><body><div class="curtain" aria-hidden="true"><div class="curtain-mark"><img src="/public/images/brand/arcs-mark.png" width="600" height="600" alt=""></div></div><a class="skip" href="#main">Skip to content</a>
<header class="site-header${overHero ? ' over-hero top' : ''}"><div class="wrap">
<a href="/" class="logo"><img class="on-light" src="/public/images/brand/arcs-logo-black.png" width="489" height="380" alt="ARCS Consortium home"><img class="on-dark" src="/public/images/brand/arcs-logo-white.png" width="489" height="380" alt="" aria-hidden="true"></a>
<nav class="main-nav" id="main-nav" aria-label="Main">${links}<a class="button" href="/contact/"${active('/contact/') ? ' aria-current="page"' : ''} data-label="Contact">Contact</a></nav>
<a class="header-social" href="${site.linkedin}" target="_blank" rel="noopener">${linkedinIcon}<span class="sr">ARCS on LinkedIn, opens in a new tab</span></a>
<button class="menu" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="Menu"><span></span><span></span></button>
</div></header>
<main id="main">${body}${closingSection(closing)}</main>${footer}</body></html>`
  const file = path.endsWith('.html') ? path : path + 'index.html'
  mkdirSync(dirname(join(out, file)), { recursive: true })
  writeFileSync(join(out, file), html)
  if (index) pages.push(path)
}

const org = { '@type': 'Organization', name: 'ARCS Consortium', alternateName: ['ARCS', 'Agricultural Resilience through Climate Services'], url: site.url, logo: `${site.url}/public/images/brand/arcs-logo-black.png`, email: site.email, sameAs: [site.linkedin.replace('posts/', '')], areaServed: ['Malawi', 'Ethiopia'], funder: { '@type': 'Organization', name: 'Norwegian Agency for Development Cooperation (Norad)' }, member: partners.filter((p) => p.group === 'consortium').map((p) => ({ '@type': 'Organization', name: p.name, url: p.url })) }
const faqSchema = { '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }

/* ---------- home ---------- */
const maps = {
  malawi: { ...JSON.parse(read(join(src, 'malawi-map.json'), 'utf8')), list: malawiDistricts, label: 'Map of Malawi marking the areas where ARCS works: Rumphi, Mzimba, Ntchisi and Machinga',
    places: [['Rumphi', 518, 176], ['Mzimba', 518, 260], ['Ntchisi', 236, 432], ['Machinga', 668, 564]] },
  ethiopia: { ...JSON.parse(read(join(src, 'ethiopia-map.json'), 'utf8')), list: woredas, lang: 'am', label: `Map of Ethiopia highlighting the ${woredas.length} districts where ARCS works, in Tigray, Amhara, Oromia and South Ethiopia`,
    places: [['Tigray', 424, 66], ['Amhara', 440, 160], ['Amhara', 470, 334], ['Oromia', 440, 408], ['South Ethiopia', 338, 533]] },
}
const below = (m, text) => `<span${m.lang ? ` lang="${m.lang}"` : ''}>${t(text)}</span>`
const countryMap = (m) => `<div class="map" data-map><svg viewBox="0 0 ${m.width} ${m.height}" role="img" aria-label="${m.label}"><path class="land" d="${m.outline}"/><path class="border" pathLength="1" d="${m.outline}"/>${m.list.map(([n], i) => `<path class="district" data-district="${i}" style="--i:${i}" d="${m.districts[n].d}"/>`).join('')}${m.places.map(([l, x, y]) => `<text x="${x}" y="${y}">${l}</text>`).join('')}</svg>${m.list.map(([n, second], i) => `<p class="tip" data-tip="${i}" aria-hidden="true" style="left:${(m.districts[n].x / m.width * 100).toFixed(2)}%;top:${(m.districts[n].y / m.height * 100).toFixed(2)}%">${t(n)}${below(m, second)}</p>`).join('')}</div>`
const nameRow = (m, hidden) => `<ul${hidden ? ' aria-hidden="true"' : ''}>${m.list.map(([n, second]) => `<li><span>${t(n)}</span>${below(m, second)}</li>`).join('')}</ul>`
const nameBelt = (m) => `<div class="belt names"><div class="track">${nameRow(m, false)}${nameRow(m, true)}</div></div>`
const logoRow = (hidden) => `<ul${hidden ? ' aria-hidden="true"' : ''}>${partners.map((p) => `<li><img src="/public/images/logos/${p.logo}.webp" alt="${hidden ? '' : t(p.name)}" decoding="async"></li>`).join('')}</ul>`
const statement = "ARCS is a consortium of Norwegian development and research organisations working with national partners in Ethiopia and Malawi to strengthen climate resilience in agriculture. We connect climate science with locally relevant, reliable climate information and strengthen last-mile delivery to enable smallholder farmers to make informed decisions, take climate-smart action and build resilient livelihoods."

const later = (html) => html.replace(' src=', ' data-src=').replace(' srcset=', ' data-srcset=').replace(' loading="lazy"', '')
const slides = heroSlides.map((s, i) => { const html = img(s.image, s.alt, { eager: !i, cls: i ? 'slide' : 'slide now' }).replace('<img ', `<img style="--at:${s.at};--phone:${s.phone || s.at}" `); return i ? later(html).replace('<div ', '<div aria-hidden="true" ') : html }).join('')
const chain = `<div class="chain" role="group" aria-label="How climate information reaches farmers"><p>${heroSlides.map((s, i) => `<span${i ? '' : ' class="now"'}>${t(s.text)}</span>`).join('')}</p><div>${heroSlides.map((s, i) => `<button type="button" data-slide="${i}" aria-label="${i + 1} of ${heroSlides.length}: ${t(s.text)}"${i ? '' : ' aria-current="true"'}><i></i></button>`).join('')}</div></div>`
page('/', {
  closing: 'home',
  title: 'ARCS Consortium | Climate services for smallholder farmers in Malawi and Ethiopia',
  description: 'ARCS co-produces climate information services with national partners so smallholder farmers in Malawi and Ethiopia can make informed decisions and build resilience.',
  overHero: true, schema: [org, { '@type': 'WebSite', name: 'ARCS Consortium', url: site.url }, faqSchema],
  body: `
<section class="hero hero-home" data-hero>${slides}<div class="wrap hero-copy"><div><h1>Climate services that help smallholder farmers prepare for what’s ahead</h1><p>Agricultural Resilience through Climate Services in Malawi and Ethiopia.</p><div class="actions"><a class="button" href="/arcs-approach/">See our approach ${arrow}</a><a class="text-link" href="/partners/">Meet the partners</a></div></div>${chain}</div></section>
<section class="marquee" aria-labelledby="partners-title" data-reveal><h2 id="partners-title">Our Partners</h2><div class="belt"><div class="track">${logoRow(false)}${logoRow(true)}</div></div></section>
<section class="statement wrap"><p data-fill>${t(statement)}</p></section>
<section class="stats wrap" aria-label="ARCS in numbers">${stats.map((s) => ({ ...s, value: s.value === 'partners' ? partners.length : s.value })).map((s) => `<div data-reveal><p class="number"><span data-count="${s.value}">${s.value.toLocaleString('en-US')}</span>${s.suffix}</p><p>${t(s.label)}</p></div>`).join('')}</section>
<section class="expand" data-expand><div class="expand-stage"><div class="expand-image">${img('approach-farmer', 'A farmer holding a ripe maize cob in a dry maize field', { cls: 'fill' })}</div><div class="wrap"><div class="expand-card"><h2>From forecast to field</h2><p>ARCS covers the full climate services value chain. We work with national meteorological services on better forecasts, turn them into local advice with ministries and extension officers, and support farmers to act on it.</p><a class="button" href="/arcs-approach/">Explore the ARCS Approach ${arrow}</a></div></div></div></section>
<section class="operations wrap"><h2 data-reveal>Current Operations</h2><div class="countries">${operations.map((o) => `<div class="country" data-reveal>${countryMap(maps[o.map])}${nameBelt(maps[o.map])}<h3>${o.name}</h3><p>${t(o.text)}</p></div>`).join('')}</div></section>
<section class="featured wrap"><div class="section-head" data-reveal><h2>Publications and research</h2><a class="text-link" href="/publications/">View all publications</a></div>
<div class="pub-rows">${publications.filter((p) => featuredPublications.includes(p.order)).map((p) => `<article data-reveal><a href="${p.url}"${target(p)}>${img(p.image, p.alt, { sizes: '200px' })}<h3>${t(p.title)}</h3><p class="excerpt">${t(p.excerpt)}</p>${meta(p)}${go(p)}</a></article>`).join('')}</div>
<div class="section-head second" data-reveal><h2>Updates</h2><a class="text-link" href="/updates/">View all updates</a></div>
<div class="cards">${updates.filter((u) => featuredUpdates.includes(u.order)).map(card).join('')}</div></section>
<section class="faq-section"><div class="wrap split"><div data-reveal><h2>Frequently asked questions</h2><p>Can’t find your answer?</p><a class="text-link" href="/contact/">Contact the consortium</a>${img('weather-berries', 'A hand pointing to a cluster of red berries on a wild plant', { sizes: '(min-width: 960px) 420px, 100vw', cls: 'faq-photo' })}</div>${faqList()}</div></section>`,
})

/* ---------- partners ---------- */
page('/partners/', {
  closing: 'partners',
  title: 'Partners', description: `Meet the ${partners.length} government, NGO, research and private partners of the ARCS Consortium in Norway, Malawi and Ethiopia.`, overHero: true, image: 'partners-hero',
  body: `<section class="hero hero-short">${img('partners-hero', 'A farmer holding a goat outside a wooden enclosure', { eager: true })}<div class="wrap hero-copy"><h1>Our Partners</h1></div></section>
<section class="wrap partners"><div class="filters" role="group" aria-label="Filter partners" data-reveal>${partnerFilters.map(([id, label]) => `<button type="button" data-filter="${id}" aria-pressed="${id === 'all'}">${label}</button>`).join('')}<a class="button" href="/contact/">Become a partner</a></div><p class="sr" role="status" data-filter-status></p>
<div class="partner-list">${partners.map((p) => `<article class="partner" data-group="${p.group}" data-reveal><div class="partner-logo"><img data-grow src="/public/images/logos/${p.logo}.webp" alt="${t(p.name)} logo" loading="lazy" decoding="async"></div><div><h2>${t(p.name)}</h2><p>${t(p.text)}</p><dl><div><dt>Country</dt><dd>${p.country}</dd></div><div><dt>Type</dt><dd>${p.type}</dd></div></dl>${p.url ? `<a class="text-link" href="${p.url}" target="_blank" rel="noopener">Visit website<span class="sr"> of ${t(p.name)}</span></a>` : ''}</div></article>`).join('')}</div><div class="join" data-reveal><div><h2>Become a partner</h2><p>Work with us to bring reliable climate information to smallholder farmers in Malawi and Ethiopia.</p></div><a class="button" href="/contact/">Become a partner ${arrow}</a></div></section>`,
})

/* ---------- updates and publications ---------- */
const toggle = `<div class="toggle" role="group" aria-label="Choose layout"><button type="button" data-view="list" aria-pressed="true"><svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 5h14M3 10h14M3 15h14"/></svg>List</button><button type="button" data-view="grid" aria-pressed="false"><svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3h5v5H3zM12 3h5v5h-5zM3 12h5v5H3zM12 12h5v5h-5z"/></svg>Gallery</button></div>`
const search = (what) => `<div class="search"><svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M9 3.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11ZM13 13l4 4"/></svg><input type="search" data-search aria-label="Search ${what} by title" placeholder="Search by title" autocomplete="off"></div>`
const posts = `<section class="posts" aria-labelledby="posts-title"><div class="section-head" data-reveal><h2 id="posts-title">Latest on LinkedIn</h2><div class="post-nav"><button type="button" class="go" data-post-step="-1" aria-label="Previous posts">${back}</button><button type="button" class="go" data-post-step="1" aria-label="More posts">${arrow}</button></div></div>
<div class="post-row" data-posts tabindex="0" role="group" aria-label="LinkedIn posts">${linkedinPosts.map((p, i) => `<div class="post" data-reveal><div class="post-frame" id="post-${i + 1}" style="--full:${p.height}px"><iframe src="https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:${p.id}" title="LinkedIn post: ${t(p.title)}" loading="lazy" allowfullscreen></iframe></div><button type="button" class="text-link" data-post-toggle aria-expanded="false" aria-controls="post-${i + 1}">Show full post</button></div>`).join('')}</div></section>`
const listing = (path, title, intro, description, items, photo, alt, below = '') => page(path, {
  title, description, image: photo, overHero: true, closing: path.slice(1, -1),
  body: `<section class="hero hero-short hero-list">${img(photo, alt, { eager: true })}<div class="wrap hero-copy"><div><h1>${title}</h1><p>${t(intro)}</p></div>${linkedinButton}</div></section>
<section class="wrap listing">${below ? '<h2 class="feed-title" data-reveal>News and stories</h2>' : ''}<div class="toolbar">${search(path === '/updates/' ? 'updates' : 'publications')}${toggle}</div><div class="entries${path === '/publications/' ? ' papers' : ''}" data-entries>${items.map(entry).join('')}</div><p class="none" role="status" data-search-status></p>${below}</section>`,
})
listing('/updates/', 'Updates', 'News, events and farmer stories from across the consortium.', 'News, events and farmer stories from the ARCS Consortium in Malawi and Ethiopia.', updates, 'farmers-smiling', 'Two farmers laughing together in their field', posts)
listing('/publications/', 'Publications and Research', 'Reports, journal articles and research commentary from ARCS.', 'Reports, journal articles and research commentary on climate services in Malawi and Ethiopia from ARCS researchers.', publications, 'field-visit', 'A group of people standing together at the far side of a green bean field')

for (const a of [...updates, ...publications.filter((p) => !p.external)]) {
  const isPub = a.kind === 'publications', pool = [...(isPub ? publications : updates), ...(isPub ? updates : publications)]
  const i = pool.indexOf(a), more = [...pool.slice(i + 1), ...pool.slice(0, i)].slice(0, 3)
  page(a.url, {
    title: a.title, description: a.excerpt, image: a.image, type: 'article', closing: a.kind,
    schema: [{ '@type': 'Article', headline: a.title, description: a.excerpt, image: `${site.url}/public/images/photos/${a.image}.webp`, author: a.authors ? a.authors.replace(', NORCE', '').split(', ').map((name) => ({ '@type': 'Person', name })) : { '@type': 'Organization', name: 'ARCS Consortium' }, publisher: { '@type': 'Organization', name: 'ARCS Consortium' }, mainEntityOfPage: site.url + a.url }],
    body: `<article class="wrap article"><a class="back" href="/${a.kind}/">${back} All ${isPub ? 'publications' : 'updates'}</a><div data-reveal>${img(a.image, a.alt, { eager: true, sizes: '(min-width: 880px) 800px, 100vw', cls: 'article-image' })}</div><header data-reveal><h1>${t(a.title)}</h1>${meta(a)}${a.authors ? `<p class="authors">By ${t(a.authors)}</p>` : ''}</header><div class="prose">${markdown(a.body)}${isPub ? `<div class="join-in" data-reveal><h2>Join the conversation</h2><p>We share new research, forecasts and stories from Malawi and Ethiopia on LinkedIn.</p>${linkedinButton}</div>` : ''}</div></article>
<section class="more"><div class="wrap"><div class="section-head" data-reveal><h2>More from ARCS</h2><a class="text-link" href="/${a.kind}/">View all ${isPub ? 'publications' : 'updates'}</a></div><div class="cards">${more.map(card).join('')}</div></div></section>`,
  })
}

/* ---------- approach: the wheel, redrawn from the ARCS diagram, explained one segment at a time ---------- */
const wheel = () => {
  const cx = 893, cy = 612, R = 495, gap = 10 // same measurements as the original diagram
  const pt = (deg, r, x = cx, y = cy) => { const a = (deg - 90) * Math.PI / 180; return `${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}` }
  const slice = (i) => { // the tip is pulled in and the ends trimmed, leaving an even gap between segments
    const a = i * 72, off = Math.asin(gap / R) * 180 / Math.PI
    return `M${pt(a + 36, gap / Math.sin(Math.PI / 5))}L${pt(a + off, R)}A${R} ${R} 0 0 1 ${pt(a + 72 - off, R)}Z`
  }
  const curve = (i) => `M${pt(i * 72 + 15, 556)}A556 556 0 0 1 ${pt(i * 72 + 53, 556)}`, fade = (i) => { const [a, b] = [15, 50].map((d) => pt(i * 72 + d, 556).split(' ')); return `<linearGradient id="fade-${i}" gradientUnits="userSpaceOnUse" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"><stop offset="0" stop-color="#1f7a3a" stop-opacity="0"/><stop offset=".55" stop-color="#1f7a3a"/></linearGradient>` }
  const logos = [[['cmi', 1450, 169, 220, 79]], [['norce', 1500, 526, 240, 67], ['norcap', 1512, 728, 216, 169]], [['df-tagline', 772, 1238, 270, 122]], [['cmi', 60, 846, 220, 79]], [['norcap', 190, 100, 216, 169]]]
  return `<svg class="wheel" viewBox="50 40 1700 1330" role="img" aria-label="The ARCS wheel: ${approach.map((s) => s.title).join(', ')}">${approach.map((s, i) => `<g class="segment" data-segment="${i}"><path class="slice" d="${slice(i)}"/><text x="${s.at[0]}" y="${s.at[1] - (s.lines.length - 1) * 24.5 + 12}">${s.lines.map((l, k) => `<tspan x="${s.at[0]}"${k ? ' dy="49"' : ''}>${l}</tspan>`).join('')}</text><g class="arrow">${fade(i)}<path pathLength="1" stroke="url(#fade-${i})" d="${curve(i)}"/><path class="tip" d="M-2-17 30 0-2 17 5 0Z" transform="translate(${pt(i * 72 + 53, 556)}) rotate(${i * 72 + 54.5})"/></g>${logos[i].map(([n, x, y, w, h]) => `<image href="/public/images/logos/${n}.webp" x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')}</g>`).join('')}</svg>`
}
const names = { cmi: 'Chr. Michelsen Institute (CMI)', norce: 'NORCE', norcap: 'NORCAP, part of Norwegian Refugee Council', 'df-tagline': 'The Development Fund' }
page('/arcs-approach/', {
  title: 'ARCS Approach', description: 'The four principles behind the ARCS Approach and its five areas of work, from understanding the context to delivery, impact evaluation and long-term capacity building.', schema: [org],
  body: `<section class="hero hero-short hero-approach">${img('maize-farmer', 'A smiling farmer in a cap reaching out to a tall maize plant', { eager: true })}<div class="wrap hero-copy"><h1>ARCS Approach</h1><p>A holistic, systems-based approach across the entire climate information services value chain.</p></div></section>
<section class="wrap pillars" aria-labelledby="pillars-title" data-stack><h2 class="beam" id="pillars-title">Four principles that hold our work together</h2>${principles.map((p, i) => `<article class="pillar"><div class="pillar-text"><div class="pillar-title"><span class="pillar-number">${i + 1}</span><h3>${t(p.title)}</h3></div>${p.text.map((x) => `<p>${t(x)}</p>`).join('')}</div>${img(p.image, p.alt, { parallax: false, sizes: '(min-width: 960px) 600px, 100vw' })}</article>`).join('')}</section>
<section class="wrap approach" aria-labelledby="areas-title" data-approach><div class="approach-stage"><div class="stage-title"><h2 id="areas-title">Five connected areas of work</h2><p>Each area is guided by consortium partners and feeds into the next.</p></div><div class="wheel-box" data-reveal>${wheel()}</div></div><div class="approach-steps">${approach.map((s, i) => `<article data-step="${i}"><div data-reveal><h3>${t(s.title)}</h3>${s.text.map((p) => `<p>${t(p)}</p>`).join('')}${s.flow ? `<ol class="flow">${s.flow.map((f) => `<li>${f}</li>`).join('')}</ol>` : ''}${s.links ? `<ul class="step-links">${s.links.map(([l, u]) => `<li><a class="line" href="${u}" target="_blank" rel="noopener">${t(l)}</a></li>`).join('')}</ul>` : ''}<div class="step-logos">${s.by.map((n) => `<img src="/public/images/logos/${n}.webp" alt="${names[n]}" loading="lazy">`).join('')}</div></div></article>`).join('')}</div></section>`, closing: 'approach', overHero: true, image: 'maize-farmer',
})

/* ---------- contact, information, faq ---------- */
page('/contact/', {
  closing: 'contact',
  title: 'Contact', description: 'Contact the ARCS Consortium. Reach the Consortium Manager or the Malawi and Ethiopia contacts by email.', schema: [{ '@type': 'ContactPage', name: 'Contact ARCS', mainEntity: org }],
  body: `<section class="wrap contact"><div class="contact-main"><div data-reveal><h1>Contact</h1><p>Choose who you would like to reach.</p></div><div class="people" role="tablist" aria-label="Choose a contact" data-people data-reveal>${people.map((p, i) => `<button type="button" role="tab" id="tab-${p.id}" aria-controls="${p.id}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}><strong>${p.name}</strong><span>${p.tab}</span></button>`).join('')}</div>
<div data-reveal>${people.map((p) => `<div class="person" id="${p.id}" role="tabpanel" aria-labelledby="tab-${p.id}"><dl><div><dt>Name</dt><dd>${p.name}</dd></div><div><dt>Role</dt><dd>${p.role}</dd></div><div><dt>Email</dt><dd><a class="line" href="mailto:${p.email}">${p.email}</a></dd></div><div><dt>LinkedIn</dt><dd><a class="line" href="${site.linkedin}" target="_blank" rel="noopener">ARCS Consortium</a></dd></div><div><dt>${p.countries.includes(' and ') ? 'Countries' : 'Country'}</dt><dd>${p.countries}</dd></div></dl></div>`).join('')}</div></div>
<div class="contact-photo" data-reveal>${people.map((p, i) => `<div class="face" data-face="${p.id}"${i ? ' hidden' : ''}>${p.photo ? img(p.photo, p.name, { eager: true, parallax: false, sizes: '(min-width: 900px) 600px, 100vw' }) : `<div class="media">${blank}</div>`}</div>`).join('')}</div></section>
<section class="wrap research-contacts"><h2 data-reveal>Research contacts</h2><div class="contact-grid">${contacts.map((c) => `<div data-reveal><h3>${c.name}</h3><p>${c.role}</p><a class="line" href="mailto:${c.email}">${c.email}</a></div>`).join('')}</div></section>`,
})
const info = read(join(src, 'content/arcs-information.md'), 'utf8')
page('/arcs-information/', {
  closing: 'information',
  title: 'ARCS Information', description: 'Everything about the ARCS Consortium: what it is, who funds and leads it, where it works in Malawi and Ethiopia, its research, delivery, partners and people.', schema: [org],
  body: `<section class="wrap information"><header data-reveal><h1>ARCS Information</h1><p>A full overview of the consortium, its work and its partners.</p></header><div class="practice"><h2 data-reveal>What this looks like in practice</h2><div class="practice-row">${practice.map((p) => `<div data-reveal>${img(p.image, p.alt, { sizes: '(min-width: 900px) 400px, 100vw' })}<h3>${p.title}</h3><p>${t(p.text)}</p></div>`).join('')}</div></div><div class="info-grid"><nav aria-label="On this page"><ul>${[...info.matchAll(/^## (.+)$/gm)].map((m) => `<li><a href="#${slugify(m[1])}">${t(m[1])}</a></li>`).join('')}</ul></nav><div class="prose">${markdown(info)}</div></div></section>`,
})
page('/faq/', { closing: 'faq', title: 'FAQ', description: 'Answers to common questions about the ARCS Consortium, its funding, partners, countries and climate information services.', schema: [faqSchema], body: `<section class="wrap split faq-page"><div data-reveal><h1>Frequently asked questions</h1><p>Can’t find your answer?</p><a class="text-link" href="/contact/">Contact the consortium</a></div>${faqList()}</section>` })

const simple = (path, title, heading, text) => page(path, { title, description: text, index: false, closing: 'general', body: `<section class="wrap soon"><div data-reveal><h1>${heading}</h1><p>${text}</p><div class="actions"><a class="button" href="/">Back to home ${arrow}</a><a class="text-link" href="/arcs-information/">Read about ARCS</a></div></div></section>` })

/* ---------- who we are ---------- */
const logoSize = (logo) => { // logos cover a similar area whatever their shape
  const b = read(join(out, 'public/images/logos', logo + '.webp')), kind = b.toString('latin1', 12, 16)
  const [w, h] = kind === 'VP8X' ? [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1] : kind === 'VP8L' ? [(b.readUInt32LE(21) & 0x3fff) + 1, ((b.readUInt32LE(21) >> 14) & 0x3fff) + 1] : [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]
  return `width="${w}" height="${h}" style="--w:${Math.round(Math.sqrt(9200 * w / h))}px"`
}
const portrait = (m) => (m.photo ? img(m.photo, m.name, { sizes: '(min-width: 960px) 240px, 50vw', parallax: false }) : `<div class="media">${blank}</div>`)
let n = 0
const member = (m) => { n++; return `<article class="member" data-reveal>${portrait(m)}<h4>${t(m.name)}</h4><p>${t(m.title)}<br>${t(m.organisation)}</p><div class="member-foot"><a class="member-link" href="${m.linkedin || site.linkedin}" target="_blank" rel="noopener">${linkedinIcon}<span class="sr">${t(m.name)} on LinkedIn, opens in a new tab</span></a><button type="button" class="member-more" aria-expanded="false" aria-controls="bio-${n}"><span>Biography<span class="sr"> of ${t(m.name)}</span></span><span class="plus" aria-hidden="true"></span></button></div></article><div class="bio" id="bio-${n}"><div><div class="bio-card"><h4>${t(m.name)}</h4><p>${t(m.bio)}</p></div></div></div>` }
const teams = `<section class="wrap group team" id="team" data-team><h2 data-reveal>Meet the team</h2>${team.map((g) => `<div class="team-row" id="${slugify(g.title)}"><h3 data-reveal>${g.title}</h3><div class="team-grid">${g.members.map(member).join('')}</div></div>`).join('')}</section>`
const stops = [groups[0], ...team.map((g) => ({ id: slugify(g.title), title: g.title })), ...groups.slice(1)] // same order as the page
const rail = `<nav class="rail" aria-label="On this page" data-rail>${stops.map((s) => `<a href="#${s.id}"><span>${s.title}</span></a>`).join('')}</nav>`
page('/who-we-are/', {
  title: 'Who We Are', description: 'Meet the Norwegian consortium members and the national partners in Malawi and Ethiopia behind ARCS.', overHero: true, image: 'farmer-portrait', index: false, closing: 'general',
  body: `<section class="hero hero-short hero-who">${img('farmer-portrait', 'A smiling farmer in a black headscarf and striped cardigan among green trees', { eager: true })}<div class="wrap hero-copy"><h1>Who We Are</h1><p>Norwegian organisations and national partners in Malawi and Ethiopia, working together for smallholder farmers.</p></div></section>
${groups.map((g, i) => `<section class="wrap group" id="${g.id}"><div class="group-row"><div data-reveal><h2>${g.title}</h2><p>${t(g.text)}</p><a class="button" href="/partners/#${g.id}">${g.button} ${arrow}</a></div><ul class="group-logos" data-reveal>${partners.filter((p) => p.group === g.id).map((p, i) => `<li style="--i:${i}"><img src="/public/images/logos/${p.logo}.webp" ${logoSize(p.logo)} alt="${t(p.name)}" loading="lazy" decoding="async"></li>`).join('')}</ul></div></section>${i ? '' : '\n' + teams}`).join('\n')}
${rail}`,
})
simple('/404.html', 'Page not found', 'Page not found', 'This page may have moved.')

/* ---------- hosting files ---------- */
writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((p) => `<url><loc>${site.url}${p}</loc></url>`).join('')}</urlset>\n`)
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`)
cpSync(join(src, 'htaccess'), join(out, '.htaccess'))
console.log(`Built ${pages.length} indexed pages, ${updates.length} updates, ${publications.length} publications, ${partners.length} partners`)
