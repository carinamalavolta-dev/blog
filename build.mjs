import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const POSTS_DIR = path.join(ROOT, 'content', 'posts');
const PUBLIC_DIR = path.join(ROOT, 'public');
const INCLUDE_FUTURE = process.argv.includes('--all');

const config = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.config.json'), 'utf8'));
const BASE_PATH = (process.env.BASE_PATH !== undefined ? process.env.BASE_PATH : (config.basePath || '')).replace(/\/$/, '');
const todayIso = new Date().toISOString().slice(0, 10);

function withBase(p) {
  if (!p) return p;
  if (p.startsWith('http://') || p.startsWith('https://')) return p;
  const clean = p.startsWith('/') ? p : `/${p}`;
  return `${BASE_PATH}${clean}` || '/';
}

function cleanDir(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function stripQuotes(val) {
  const s = val.trim();
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1);
  }
  return s;
}

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) throw new Error('Archivo Markdown sin frontmatter YAML válido.');
  const [, fmText, body] = match;
  const meta = {};
  const faqs = [];
  let inFaqs = false;
  let currentFaq = null;

  for (const line of fmText.split(/\r?\n/)) {
    if (!line.trim()) continue;
    if (line.startsWith('faqs:')) {
      inFaqs = true;
      continue;
    }
    if (inFaqs) {
      const qMatch = line.match(/^\s*-\s*q:\s*(.+)$/);
      const aMatch = line.match(/^\s*a:\s*(.+)$/);
      if (qMatch) {
        if (currentFaq) faqs.push(currentFaq);
        currentFaq = { q: stripQuotes(qMatch[1]), a: '' };
        continue;
      }
      if (aMatch && currentFaq) {
        currentFaq.a = stripQuotes(aMatch[1]);
        continue;
      }
      if (!line.startsWith(' ')) {
        if (currentFaq) faqs.push(currentFaq);
        currentFaq = null;
        inFaqs = false;
      }
    }
    const kv = line.match(/^([a-zA-Z0-9_]+):\s*(.+)$/);
    if (kv) {
      meta[kv[1]] = stripQuotes(kv[2]);
    }
  }
  if (currentFaq) faqs.push(currentFaq);
  meta.faqs = faqs;
  return { meta, body: body.trim() };
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function waLink(message) {
  const text = encodeURIComponent(message || config.contact.defaultMessage);
  return `https://wa.me/${config.contact.whatsappNumber}?text=${text}`;
}

const BASE_CSS = `
:root {
  --bg: #faf8f5;
  --surface: #ffffff;
  --text: #1f2937;
  --muted: #5b6472;
  --accent: #2c5f5d;
  --accent-soft: #eef5f4;
  --wa: #1f7a53;
  --border: #e5e0d8;
}
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.7;
}
.wrap { max-width: 780px; margin: 0 auto; padding: 24px 20px 64px; }
header.site-header {
  border-bottom: 1px solid var(--border);
  padding-bottom: 20px;
  margin-bottom: 32px;
}
header.site-header a.brand {
  text-decoration: none;
  color: var(--accent);
  font-weight: 700;
  font-size: 1.35rem;
}
header.site-header p { margin: 6px 0 0; color: var(--muted); font-size: 0.95rem; }
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 20px;
}
.badges { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.badge {
  display: inline-block;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.78rem;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 999px;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}
.badge-resource {
  background: #fdf3e7;
  color: #8a4b08;
  text-transform: none;
  letter-spacing: 0;
}
h1 { font-size: 2rem; line-height: 1.25; margin: 12px 0; }
h2 { font-size: 1.35rem; margin-top: 28px; color: var(--accent); }
.meta { color: var(--muted); font-size: 0.9rem; margin-bottom: 16px; }
.tldr {
  background: var(--accent-soft);
  border-left: 4px solid var(--accent);
  padding: 14px 18px;
  border-radius: 6px;
  margin: 18px 0 24px;
}
figure.cover {
  margin: 22px 0 26px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 12px;
}
figure.cover img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 8px;
}
figure.cover figcaption {
  margin-top: 8px;
  font-size: 0.85rem;
  color: var(--muted);
  text-align: center;
}
.lead-box {
  background: #f3efe8;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 22px;
  margin: 32px 0;
}
.preview-box {
  background: #ffffff;
  border: 1px dashed var(--accent);
  border-radius: 8px;
  padding: 14px 16px;
  margin: 12px 0 14px;
  font-size: 0.95rem;
}
.btn {
  display: inline-block;
  background: var(--wa);
  color: #fff;
  text-decoration: none;
  padding: 10px 18px;
  border-radius: 8px;
  font-weight: 600;
  margin-top: 6px;
}
.btn-outline {
  background: transparent;
  color: var(--accent);
  border: 1px solid var(--accent);
  margin-left: 8px;
}
.author-box {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  margin-top: 36px;
  padding: 22px;
}
footer { margin-top: 48px; color: var(--muted); font-size: 0.85rem; text-align: center; }
a { color: var(--accent); }
`;

function renderLayout({ title, description, canonical, ogImage, jsonLd, content }) {
  const ogImgTag = ogImage ? `<meta property="og:image" content="${escapeHtml(ogImage)}">` : '';
  return `<!doctype html>
<html lang="${config.language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${escapeHtml(canonical)}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="${escapeHtml(canonical)}">
  ${ogImgTag}
  <style>${BASE_CSS}</style>
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
  <div class="wrap">
    <header class="site-header">
      <a class="brand" href="${escapeHtml(withBase('/'))}">${escapeHtml(config.siteName)}</a>
      <p>${escapeHtml(config.tagline)}</p>
    </header>
    ${content}
    <footer>
      <p><strong>${escapeHtml(config.author.name)}</strong> (${escapeHtml(config.author.credentials)}) · <a href="${escapeHtml(withBase('/llms.txt'))}">llms.txt</a> · <a href="${escapeHtml(withBase('/sitemap.xml'))}">sitemap.xml</a></p>
    </footer>
  </div>
</body>
</html>`;
}

function loadPosts() {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith('.md'));
  const posts = [];
  for (const file of files) {
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), 'utf8');
    const { meta, body } = parseFrontmatter(raw);
    const isPublished = INCLUDE_FUTURE || meta.pubDate <= todayIso;
    if (!isPublished) continue;
    posts.push({
      ...meta,
      body,
      html: marked.parse(body),
      url: `${config.siteUrl}/articulos/${meta.slug}/`
    });
  }
  return posts.sort((a, b) => b.pubDate.localeCompare(a.pubDate));
}

function build() {
  cleanDir(DIST);
  copyDir(PUBLIC_DIR, DIST);

  const posts = loadPosts();

  const personSchema = {
    '@type': 'Person',
    '@id': `${config.siteUrl}/#author`,
    name: config.author.name,
    jobTitle: config.author.credentials,
    description: config.author.bio,
    url: config.author.url
  };

  for (const post of posts) {
    const articleDir = path.join(DIST, 'articulos', post.slug);
    fs.mkdirSync(articleDir, { recursive: true });

    const coverHtml = post.coverImage
      ? `<figure class="cover"><img src="${escapeHtml(withBase(post.coverImage))}" alt="${escapeHtml(post.coverAlt || post.title)}" loading="lazy">${post.coverAlt ? `<figcaption>${escapeHtml(post.coverAlt)}</figcaption>` : ''}</figure>`
      : '';

    const resourceHtml = post.resourceTitle
      ? `<div class="lead-box">
          <h3>📎 ${escapeHtml(post.resourceTitle)}</h3>
          <p>Vista previa del recurso (primera parte):</p>
          <div class="preview-box">${escapeHtml(post.resourcePreview || '')}</div>
          <p><strong>¿Querés recibir la guía completa en PDF?</strong> Pedímela directo por WhatsApp y te la envío sin costo.</p>
          <a class="btn" href="${escapeHtml(waLink(`Hola Carina, leí "${post.title}" y quiero recibir la guía completa: ${post.resourceTitle}.`))}" target="_blank" rel="noopener">Pedir guía completa por WhatsApp</a>
        </div>`
      : '';

    const faqHtml = post.faqs.length
      ? `<section aria-label="Preguntas frecuentes"><h2>Preguntas frecuentes</h2>${post.faqs
          .map((f) => `<div class="card"><strong>${escapeHtml(f.q)}</strong><p>${escapeHtml(f.a)}</p></div>`)
          .join('')}</section>`
      : '';

    const graph = [
      personSchema,
      {
        '@type': 'Article',
        headline: post.title,
        description: post.summary,
        datePublished: post.pubDate,
        inLanguage: config.language,
        image: post.coverImage ? `${config.siteUrl}${post.coverImage}` : undefined,
        author: { '@id': `${config.siteUrl}/#author` },
        mainEntityOfPage: post.url
      }
    ];
    if (post.faqs.length) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: post.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      });
    }

    const content = `
      <article>
        <div class="badges">
          <span class="badge">${escapeHtml(post.category)}</span>
          ${post.resourceTitle ? '<span class="badge badge-resource">📎 Incluye guía gratuita</span>' : ''}
        </div>
        <h1>${escapeHtml(post.title)}</h1>
        <div class="meta">Publicado el ${escapeHtml(post.pubDate)} · Por <strong>${escapeHtml(config.author.name)}</strong></div>
        <div class="tldr"><strong>Resumen directo:</strong> ${escapeHtml(post.summary)}</div>
        ${coverHtml}
        ${post.html}
        ${resourceHtml}
        ${faqHtml}
        <div class="author-box" id="firma">
          <strong>${escapeHtml(config.author.name)}</strong>
          <div class="meta">${escapeHtml(config.author.credentials)} · IG: ${escapeHtml(config.social.instagram)}</div>
          <p>${escapeHtml(config.author.bio)}</p>
          <a class="btn" href="${escapeHtml(waLink(`Hola Carina, leí "${post.title}" y me gustaría consultar por una entrevista inicial.`))}" target="_blank" rel="noopener">Consultar por entrevista inicial (WhatsApp)</a>
        </div>
      </article>
    `;

    const html = renderLayout({
      title: `${post.title} | ${config.siteName}`,
      description: post.summary,
      canonical: post.url,
      ogImage: post.coverImage ? `${config.siteUrl}${post.coverImage}` : '',
      jsonLd: { '@context': 'https://schema.org', '@graph': graph },
      content
    });
    fs.writeFileSync(path.join(articleDir, 'index.html'), html, 'utf8');
  }

  const indexContent = `
    <section>
      <h2>Artículos semanales</h2>
      ${posts
        .map(
          (p) => `
        <article class="card">
          <div class="badges">
            <span class="badge">${escapeHtml(p.category)}</span>
            ${p.resourceTitle ? '<span class="badge badge-resource">📎 Incluye guía gratuita</span>' : ''}
          </div>
          <h3><a href="${escapeHtml(withBase(`/articulos/${p.slug}/`))}">${escapeHtml(p.title)}</a></h3>
          <div class="meta">${escapeHtml(p.pubDate)} · Por ${escapeHtml(config.author.name)}</div>
          <p>${escapeHtml(p.summary)}</p>
        </article>`
        )
        .join('')}
    </section>
    <section class="author-box" id="firma">
      <h2>Consultas y Orientación a Familias</h2>
      <p><strong>${escapeHtml(config.author.name)}</strong> — ${escapeHtml(config.author.credentials)}</p>
      <p>${escapeHtml(config.author.bio)}</p>
      <a class="btn" href="${escapeHtml(waLink())}" target="_blank" rel="noopener">Consultar por WhatsApp (${escapeHtml(config.contact.whatsappDisplay)})</a>
    </section>
  `;

  fs.writeFileSync(
    path.join(DIST, 'index.html'),
    renderLayout({
      title: `${config.siteName} — ${config.author.name}`,
      description: config.tagline,
      canonical: `${config.siteUrl}/`,
      ogImage: '',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personSchema,
          {
            '@type': 'Blog',
            name: config.siteName,
            description: config.tagline,
            url: `${config.siteUrl}/`,
            author: { '@id': `${config.siteUrl}/#author` }
          }
        ]
      },
      content: indexContent
    }),
    'utf8'
  );

  const llmsTxt = [
    `# ${config.siteName}`,
    `> ${config.tagline}`,
    '',
    `- Autor/Firma: ${config.author.name} (${config.author.credentials})`,
    `- Bio: ${config.author.bio}`,
    `- Contacto para consultas: WhatsApp ${config.contact.whatsappDisplay} (${waLink()})`,
    `- Instagram / TikTok: ${config.social.instagram}`,
    '',
    '## Artículos publicados',
    ...posts.map((p) => `- [${p.title}](${p.url}): ${p.summary}`)
  ].join('\n');
  fs.writeFileSync(path.join(DIST, 'llms.txt'), llmsTxt, 'utf8');

  const llmsFull = posts
    .map((p) => `# ${p.title}\nFecha: ${p.pubDate}\nCategoría: ${p.category}\nAutor: ${config.author.name}\nURL: ${p.url}\n\nResumen: ${p.summary}\n\n${p.body}\n\n---`)
    .join('\n\n');
  fs.writeFileSync(path.join(DIST, 'llms-full.txt'), llmsFull, 'utf8');

  const urls = [`${config.siteUrl}/`, ...posts.map((p) => p.url)];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${escapeHtml(u)}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap, 'utf8');

  const robots = `User-agent: *\nAllow: /\nSitemap: ${config.siteUrl}/sitemap.xml\n`;
  fs.writeFileSync(path.join(DIST, 'robots.txt'), robots, 'utf8');

  console.log(`Build completo: ${posts.length} artículo(s) publicado(s) (fecha corte: ${INCLUDE_FUTURE ? 'TODAS' : todayIso}).`);
}

build();
