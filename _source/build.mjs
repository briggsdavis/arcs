// Builds the static site into the repository root, which hPanel serves. Run: npm run build
import { readFileSync as read, writeFileSync, mkdirSync, cpSync, rmSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { createHash } from 'node:crypto'
import { site, stats, partners, partnerGroups, externalPublications, featuredPublications, featuredUpdates, faqs, contacts } from './src/data.mjs'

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
  const b = read(join(src, 'static/img', name + '.webp'))
  return b.toString('latin1', 12, 16) === 'VP8 ' ? [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff] : [1600, 1067]
}
const arrow = '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5"/></svg>'
const diag = '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 15 15 5M7 5h8v8"/></svg>'
const back = '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M17 10H4M9 5l-5 5 5 5"/></svg>'

function img(name, alt, { sizes = '100vw', eager = false, parallax = true, cls = '' } = {}) {
  const [w, h] = dims(name), [sw] = dims(name + '-sm')
  return `<div class="media ${cls}"${parallax ? ' data-parallax' : ''}><img src="/assets/img/${name}.webp" srcset="/assets/img/${name}-sm.webp ${sw}w, /assets/img/${name}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${t(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></div>`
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
const target = (a) => (a.external ? ' target="_blank" rel="noopener"' : '')
const clip = (s, n = 120) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n)).replace(/[,.;:]$/, '')) + '…'

const card = (a) => `<article class="card" data-reveal><a href="${a.url}"${target(a)}>${img(a.image, a.alt, { sizes: '(min-width: 900px) 400px, 100vw' })}<h3>${t(a.title)}</h3><p class="excerpt">${t(clip(a.excerpt))}</p>${meta(a)}</a></article>`
const entry = (a) => `<article class="entry" data-reveal><a href="${a.url}"${target(a)}>${img(a.image, a.alt, { sizes: '(min-width: 700px) 400px, 100vw' })}<div class="entry-text"><h2>${t(a.title)}</h2><p class="excerpt"><span class="full">${t(a.excerpt)}</span><span class="short">${t(clip(a.excerpt))}</span></p>${meta(a)}</div><span class="go">${a.external ? diag : arrow}</span></a></article>`
const faqList = () => `<div class="faq">${faqs.map(([q, a]) => `<details data-reveal><summary>${t(q)}<span class="plus" aria-hidden="true"></span></summary><div><p>${a.replace(/'/g, '’')}</p></div></details>`).join('')}</div>`
const linkedinButton = `<a class="button" href="${site.linkedin}" target="_blank" rel="noopener">Follow ARCS on LinkedIn ${diag}</a>`

const footer = `<footer class="site-footer"><div class="wrap">
<div class="footer-grid">
<div data-reveal><a href="/" class="footer-logo"><img src="/assets/img/arcs-logo-white.png" width="507" height="298" alt="ARCS Consortium home" loading="lazy"></a><p>Agricultural Resilience through Climate Services. Funded by the Norwegian Agency for Development Cooperation (Norad).</p></div>
<nav aria-label="Footer" data-reveal><h2>Explore</h2><ul>${nav.slice(1).map(([l, u]) => `<li><a href="${u}">${l}</a></li>`).join('')}</ul></nav>
<nav aria-label="Information" data-reveal><h2>Information</h2><ul><li><a href="/arcs-information/">ARCS Information</a></li><li><a href="/faq/">FAQ</a></li><li><a href="/contact/">Contact</a></li></ul></nav>
<div data-reveal><h2>Connect</h2><p>Renata Jagustovic<br>Consortium Manager</p><p><a class="line" href="mailto:${site.email}">${site.email}</a></p><a class="social" href="${site.linkedin}" target="_blank" rel="noopener">${linkedinIcon}<span>LinkedIn</span></a></div>
</div><div class="footer-end"><span>© ${new Date().getFullYear()} ARCS Consortium. All rights reserved.</span><a href="#top">Back to top</a></div></div></footer>`

const pages = []
function page(path, { title, description, body, overHero = false, image = 'hero-farmer', index = true, schema = [], type = 'website' }) {
  const active = (u) => (u === '/' ? path === '/' : path.startsWith(u))
  const links = nav.map(([l, u]) => `<a href="${u}"${active(u) ? ' aria-current="page"' : ''}>${l}</a>`).join('')
  const fullTitle = path === '/' ? title : `${title} | ARCS Consortium`
  const html = `<!doctype html>
<html lang="en" id="top"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t(fullTitle)}</title><meta name="description" content="${t(description)}">
${index ? `<link rel="canonical" href="${site.url}${path}">` : '<meta name="robots" content="noindex">'}
<meta property="og:site_name" content="ARCS Consortium"><meta property="og:type" content="${type}"><meta property="og:title" content="${t(fullTitle)}"><meta property="og:description" content="${t(description)}"><meta property="og:url" content="${site.url}${path}"><meta property="og:image" content="${site.url}/assets/img/${image}.webp"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/icon-64.png" type="image/png"><link rel="apple-touch-icon" href="/assets/img/icon-180.png">
<link rel="preload" href="/assets/fonts/roboto-latin.woff2" as="font" type="font/woff2" crossorigin>
<script>document.documentElement.classList.add('js')</script><link rel="stylesheet" href="/assets/site.css?v=${v}"><script src="/assets/site.js?v=${v}" defer></script>
${schema.map((s) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...s }).replace(/</g, '\\u003c')}</script>`).join('')}
</head><body><a class="skip" href="#main">Skip to content</a>
<header class="site-header${overHero ? ' over-hero top' : ''}"><div class="wrap">
<a href="/" class="logo"><img class="on-light" src="/assets/img/arcs-logo-black.png" width="507" height="298" alt="ARCS Consortium home"><img class="on-dark" src="/assets/img/arcs-logo-white.png" width="507" height="298" alt="" aria-hidden="true"></a>
<nav class="main-nav" id="main-nav" aria-label="Main">${links}<a class="button" href="/contact/"${active('/contact/') ? ' aria-current="page"' : ''}>Contact</a></nav>
<button class="menu" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="Menu"><span></span><span></span></button>
</div></header>
<main id="main">${body}</main>${footer}</body></html>`
  const file = path.endsWith('.html') ? path : path + 'index.html'
  mkdirSync(dirname(join(out, file)), { recursive: true })
  writeFileSync(join(out, file), html)
  if (index) pages.push(path)
}

const org = { '@type': 'Organization', name: 'ARCS Consortium', alternateName: ['ARCS', 'Agricultural Resilience through Climate Services'], url: site.url, logo: `${site.url}/assets/img/arcs-logo-black.png`, email: site.email, sameAs: [site.linkedin.replace('posts/', '')], areaServed: ['Malawi', 'Ethiopia'], funder: { '@type': 'Organization', name: 'Norwegian Agency for Development Cooperation (Norad)' }, member: partners.filter((p) => p.group === 'consortium').map((p) => ({ '@type': 'Organization', name: p.name, url: p.url })) }
const faqSchema = { '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }

/* ---------- home ---------- */
const logoRow = (hidden) => `<ul${hidden ? ' aria-hidden="true"' : ''}>${partners.map((p) => `<li><img src="/assets/logos/${p.logo}.webp" alt="${hidden ? '' : t(p.name)}" decoding="async"></li>`).join('')}</ul>`
const statement = "ARCS is a consortium of Norwegian humanitarian, development and research organisations working with national partners in Malawi and Ethiopia. Together we turn climate data into forecasts and advice that smallholder farmers can trust, so they can decide what to plant, when to plant it and how to protect their harvest."
page('/', {
  title: 'ARCS Consortium | Climate services for smallholder farmers in Malawi and Ethiopia',
  description: 'ARCS co-produces climate information services with national partners so smallholder farmers in Malawi and Ethiopia can make informed decisions and build resilience.',
  overHero: true, schema: [org, { '@type': 'WebSite', name: 'ARCS Consortium', url: site.url }, faqSchema],
  body: `
<section class="hero">${img('hero-farmer', 'A smiling farmer kneeling in a green field with freshly harvested sweet potatoes', { eager: true })}<div class="wrap hero-copy"><h1>Climate services that help smallholder farmers prepare for what’s ahead</h1><p>Agricultural Resilience through Climate Services in Malawi and Ethiopia.</p><div class="actions"><a class="button" href="/arcs-approach/">See our approach ${arrow}</a><a class="text-link" href="/partners/">Meet the partners</a></div></div></section>
<section class="marquee" aria-label="ARCS partners" data-reveal><div class="track">${logoRow(false)}${logoRow(true)}</div></section>
<section class="statement wrap"><p data-fill>${t(statement)}</p></section>
<section class="stats wrap" aria-label="ARCS in numbers">${stats.map((s) => `<div data-reveal><p class="number"><span data-count="${s.value}">${s.value.toLocaleString('en-US')}</span>${s.suffix}</p><p>${t(s.label)}</p></div>`).join('')}</section>
<section class="expand" data-expand><div class="expand-stage"><div class="expand-image">${img('approach-farmer', 'A farmer holding a ripe maize cob in a dry maize field', { cls: 'fill' })}</div><div class="wrap"><div class="expand-card"><h2>From forecast to field</h2><p>ARCS covers the full climate services value chain. We work with national meteorological services on better forecasts, turn them into local advice with ministries and extension officers, and support farmers to act on it.</p><a class="button" href="/arcs-approach/">Explore the ARCS Approach ${arrow}</a></div></div></div></section>
<section class="featured wrap"><div class="section-head" data-reveal><h2>Publications and research</h2><a class="text-link" href="/publications/">View all publications</a></div>
<div class="pub-rows">${publications.filter((p) => featuredPublications.includes(p.order)).map((p) => `<article data-reveal><a href="${p.url}"${target(p)}><h3>${t(p.title)}</h3><p class="excerpt">${t(p.excerpt)}</p>${meta(p)}<span class="go">${p.external ? diag : arrow}</span></a></article>`).join('')}</div>
<div class="section-head second" data-reveal><h2>Updates</h2><a class="text-link" href="/updates/">View all updates</a></div>
<div class="cards">${updates.filter((u) => featuredUpdates.includes(u.order)).map(card).join('')}</div></section>
<section class="faq-section"><div class="wrap split"><div data-reveal><h2>Frequently asked questions</h2><p>Can’t find your answer?</p><a class="text-link" href="/contact/">Contact the consortium</a></div>${faqList()}</div></section>`,
})

/* ---------- partners ---------- */
page('/partners/', {
  title: 'Partners', description: 'Meet the 18 government, NGO, research and private partners of the ARCS Consortium in Norway, Malawi and Ethiopia.', overHero: true, image: 'partners-hero',
  body: `<section class="hero hero-short">${img('partners-hero', 'A farmer holding a goat outside a wooden enclosure', { eager: true })}<div class="wrap hero-copy"><h1>Our partners</h1><p>${partners.length} organisations working together across Norway, Malawi and Ethiopia.</p></div></section>
${partnerGroups.map((g) => `<section class="wrap partner-group" id="${g.id}"><div class="group-head" data-reveal><h2>${g.title}</h2><p>${t(g.intro)}</p></div><div class="partner-grid">${partners.filter((p) => p.group === g.id).map((p) => `<article class="partner" data-reveal><div class="partner-logo"><img src="/assets/logos/${p.logo}.webp" alt="${t(p.name)} logo" loading="lazy" decoding="async"></div><h3>${t(p.name)}</h3><p>${t(p.text)}</p><dl><div><dt>Country</dt><dd>${p.country}</dd></div><div><dt>Type</dt><dd>${p.type}</dd></div></dl>${p.url ? `<a class="text-link" href="${p.url}" target="_blank" rel="noopener">Visit website<span class="sr"> of ${t(p.name)}</span></a>` : ''}</article>`).join('')}</div></section>`).join('')}`,
})

/* ---------- updates and publications ---------- */
const toggle = `<div class="toggle" role="group" aria-label="Choose layout"><button type="button" data-view="list" aria-pressed="true"><svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 5h14M3 10h14M3 15h14"/></svg>List</button><button type="button" data-view="grid" aria-pressed="false"><svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3h5v5H3zM12 3h5v5h-5zM3 12h5v5H3zM12 12h5v5h-5z"/></svg>Gallery</button></div>`
const listing = (path, title, intro, description, items) => page(path, {
  title, description, image: items[0].image,
  body: `<section class="wrap listing"><div class="section-head" data-reveal><div><h1>${title}</h1><p>${t(intro)}</p></div>${linkedinButton}</div>${toggle}<div class="entries" data-entries>${items.map(entry).join('')}</div></section>`,
})
listing('/updates/', 'Updates', 'News, events and farmer stories from across the consortium.', 'News, events and farmer stories from the ARCS Consortium in Malawi and Ethiopia.', updates)
listing('/publications/', 'Publications and Research', 'Reports, journal articles and research commentary from ARCS.', 'Reports, journal articles and research commentary on climate services in Malawi and Ethiopia from ARCS researchers.', publications)

for (const a of [...updates, ...publications.filter((p) => !p.external)]) {
  const isPub = a.kind === 'publications', pool = [...(isPub ? publications : updates), ...(isPub ? updates : publications)]
  const i = pool.indexOf(a), more = [...pool.slice(i + 1), ...pool.slice(0, i)].slice(0, 3)
  page(a.url, {
    title: a.title, description: a.excerpt, image: a.image, type: 'article',
    schema: [{ '@type': 'Article', headline: a.title, description: a.excerpt, image: `${site.url}/assets/img/${a.image}.webp`, author: a.authors ? a.authors.replace(', NORCE', '').split(', ').map((name) => ({ '@type': 'Person', name })) : { '@type': 'Organization', name: 'ARCS Consortium' }, publisher: { '@type': 'Organization', name: 'ARCS Consortium' }, mainEntityOfPage: site.url + a.url }],
    body: `<article class="wrap article"><a class="back" href="/${a.kind}/">${back} All ${isPub ? 'publications' : 'updates'}</a><div data-reveal>${img(a.image, a.alt, { eager: true, sizes: '(min-width: 1300px) 1240px, 100vw', cls: 'article-image' })}</div><header data-reveal><h1>${t(a.title)}</h1>${meta(a)}${a.authors ? `<p class="authors">By ${t(a.authors)}</p>` : ''}</header><div class="prose">${markdown(a.body)}</div></article>
<section class="more"><div class="wrap"><div class="section-head" data-reveal><h2>More from ARCS</h2><a class="text-link" href="/${a.kind}/">View all ${isPub ? 'publications' : 'updates'}</a></div><div class="cards">${more.map(card).join('')}</div></div></section>`,
  })
}

/* ---------- contact, information, faq ---------- */
page('/contact/', {
  title: 'Contact', description: 'Contact the ARCS Consortium. Email Consortium Manager Renata Jagustovic or connect with ARCS on LinkedIn.', schema: [{ '@type': 'ContactPage', name: 'Contact ARCS', mainEntity: org }],
  body: `<section class="wrap contact"><div class="contact-main"><div data-reveal><h1>Contact</h1><p>For questions about ARCS, partnerships or media, please reach out to the Consortium Manager.</p></div>
<dl data-reveal><div><dt>Name</dt><dd>Renata Jagustovic</dd></div><div><dt>Role</dt><dd>Consortium Manager, ARCS, NORCAP</dd></div><div><dt>Email</dt><dd><a class="line" href="mailto:${site.email}">${site.email}</a></dd></div><div><dt>LinkedIn</dt><dd><a class="line" href="${site.linkedin}" target="_blank" rel="noopener">ARCS Consortium</a></dd></div><div><dt>Countries</dt><dd>Malawi and Ethiopia</dd></div></dl>
<div data-reveal><a class="button" href="mailto:${site.email}">Send an email ${arrow}</a></div></div>
<div data-reveal>${img('renata', 'Renata Jagustovic, ARCS Consortium Manager', { eager: true, sizes: '(min-width: 900px) 480px, 100vw', cls: 'portrait-image' })}</div></section>
<section class="wrap research-contacts"><h2 data-reveal>Research contacts</h2><div class="contact-grid">${contacts.map((c) => `<div data-reveal><h3>${c.name}</h3><p>${c.role}</p><a class="line" href="mailto:${c.email}">${c.email}</a></div>`).join('')}</div></section>`,
})
const info = read(join(src, 'content/arcs-information.md'), 'utf8')
page('/arcs-information/', {
  title: 'ARCS Information', description: 'Everything about the ARCS Consortium: what it is, who funds and leads it, where it works in Malawi and Ethiopia, its research, delivery, partners and people.', schema: [org],
  body: `<section class="wrap information"><header data-reveal><h1>ARCS Information</h1><p>A full overview of the consortium, its work and its partners.</p></header><div class="info-grid"><nav aria-label="On this page"><ul>${[...info.matchAll(/^## (.+)$/gm)].map((m) => `<li><a href="#${slugify(m[1])}">${t(m[1])}</a></li>`).join('')}</ul></nav><div class="prose">${markdown(info)}</div></div></section>`,
})
page('/faq/', { title: 'FAQ', description: 'Answers to common questions about the ARCS Consortium, its funding, partners, countries and climate information services.', schema: [faqSchema], body: `<section class="wrap split faq-page"><div data-reveal><h1>Frequently asked questions</h1><p>Can’t find your answer?</p><a class="text-link" href="/contact/">Contact the consortium</a></div>${faqList()}</section>` })

const simple = (path, title, heading, text) => page(path, { title, description: text, index: false, body: `<section class="wrap soon"><div data-reveal><h1>${heading}</h1><p>${text}</p><div class="actions"><a class="button" href="/">Back to home ${arrow}</a><a class="text-link" href="/arcs-information/">Read about ARCS</a></div></div></section>` })
simple('/arcs-approach/', 'ARCS Approach', 'ARCS Approach', 'Coming soon.')
simple('/who-we-are/', 'Who We Are', 'Who We Are', 'Coming soon.')
simple('/404.html', 'Page not found', 'Page not found', 'This page may have moved.')

/* ---------- hosting files ---------- */
writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((p) => `<url><loc>${site.url}${p}</loc></url>`).join('')}</urlset>\n`)
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`)
cpSync(join(src, 'htaccess'), join(out, '.htaccess'))
console.log(`Built ${pages.length} indexed pages, ${updates.length} updates, ${publications.length} publications, ${partners.length} partners`)
