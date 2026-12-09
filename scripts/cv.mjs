// Genera el CV en PDF, en inglés y en español, a partir de src/content/cv.mjs.
//
//   npm i --no-save playwright-core pdf-lib
//   npm run cv
//
// Usa el Chrome instalado. Dos páginas A4 fijas, con texto real (lo leen los sistemas de
// selección), enlaces activos y PDF etiquetado. Si una página se desborda, el script falla.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { chromium } = await import('playwright-core');
const { PDFDocument, PDFName } = await import('pdf-lib');
const { CV } = await import(pathToFileURL(path.join(ROOT, 'src/content/cv.mjs')).href);
const { SITE } = await import(pathToFileURL(path.join(ROOT, 'src/content/site.mjs')).href);

const PREVIEW = process.env.CV_PREVIEW || '';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const font = (f) => `data:font/woff2;base64,${fs.readFileSync(path.join(ROOT, 'assets/fonts', f)).toString('base64')}`;
const MARK = fs.readFileSync(path.join(ROOT, 'src/pages/layout.mjs'), 'utf8').match(/const MARK = '(<svg[^']+)'/)[1].replace('class="mark"', 'class="mk"').replace('fill="currentColor"', 'fill="#0f6a3a"');

function html(lang) {
  const p = (v) => (v && typeof v === 'object' && 'en' in v ? v[lang] : v);
  const L = CV.labels;
  const home = `${SITE.origin}${SITE.base}${lang === 'es' ? 'es/' : ''}`;
  const caseUrl = (slug) => `${SITE.origin}${SITE.base}${lang === 'es' ? 'es/proyectos' : 'work'}/${slug}/`;
  const short = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  const foot = (n) => `<footer><span>Lucía Miranda · ${esc(p(CV.headline).split(' · ')[0])}</span><span><a href="${home}">${short(home)}</a> · ${p(L.page)} ${n} ${p(L.of)} 2</span></footer>`;
  const sec = (label, body, cls = '') => `<section class="${cls}"><h2>${esc(p(label))}</h2>${body}</section>`;

  const contact = [
    `<a href="tel:${CV.phone.replace(/\s/g, '')}">${CV.phone}</a>`,
    `<a href="mailto:${SITE.email}">${SITE.email}</a>`,
    `<a href="${home}">${short(home)}</a>`,
    `<a href="${SITE.linkedin}">${short(SITE.linkedin)}</a>`
  ];

  const jobs = CV.experience.map((j) => `<article class="job"><div class="row"><h3>${esc(p(j.role))}<span class="org"> · ${esc(p(j.where))}</span></h3><p class="when">${esc(p(j.when))}</p></div>${j.bullets.length ? `<ul>${j.bullets.map((b) => `<li>${esc(p(b))}</li>`).join('')}</ul>` : ''}</article>`).join('');

  const projects = CV.projects.map((x) => `<article class="prj"><div class="row"><h3>${esc(p(x.name))}<span class="org"> · ${esc(p(x.what))}</span></h3>${x.slug ? `<p class="when"><a href="${caseUrl(x.slug)}">${p(L.case)} ↗</a></p>` : ''}</div><p class="meta">${esc(p(x.meta))}</p><p>${esc(p(x.text))}</p></article>`).join('');

  const skills = `<div class="sk">${CV.skills.map(([k, v]) => `<p><b>${esc(p(k))}:</b> ${esc(p(v))}</p>`).join('')}</div>`;
  const edu = `<ul class="ed">${CV.education.map((e) => `<li><span class="et">${esc(p(e.title))}</span><span class="ew">${esc(e.where)}</span><span class="ewn">${esc(p(e.when))}</span></li>`).join('')}</ul>`;

  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"/><title>Lucía Miranda · ${esc(p(L.title))}</title><style>
@font-face { font-family: Chivo; src: url("${font('chivo.woff2')}") format("woff2"); font-weight: 400 700; }
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: Chivo, Arial, sans-serif; color: #26292d; font-size: 9.4pt; line-height: 1.48; font-variant-numeric: lining-nums; }
a { color: inherit; text-decoration: none; }
.pg { position: relative; width: 210mm; height: 297mm; padding: 15mm 17mm 20mm; overflow: hidden; break-after: page; }
.pg:last-child { break-after: auto; }
.top { display: grid; grid-template-columns: auto 1fr auto; column-gap: 5mm; align-items: center; padding-bottom: 6mm; margin-bottom: 6.5mm; border-bottom: 1.2pt solid #0d0e10; }
.mk { width: 15mm; height: 15mm; display: block; }
h1 { font-size: 25pt; line-height: 1.05; font-weight: 600; letter-spacing: -.025em; color: #0d0e10; }
.wh { margin-top: .6mm; font-size: 8.6pt; color: #4a4f55; }
.hl { margin-top: 1.8mm; line-height: 1.3; letter-spacing: -.005em; }
.hl span { display: block; }
.hl .h0 { font-size: 11.4pt; font-weight: 500; color: #0f6a3a; }
.hl .h1 { font-size: 9.6pt; color: #0d0e10; }
.hl .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.ct { list-style: none; text-align: right; font-size: 8.3pt; line-height: 1.62; color: #3b4045; }
.ct a { color: #0d0e10; }
section + section { margin-top: 7mm; }
h2 { display: flex; align-items: center; gap: 3mm; font-size: 7.8pt; font-weight: 600; letter-spacing: .16em; text-transform: uppercase; color: #0f6a3a; margin-bottom: 2.8mm; }
h2::after { content: ""; flex: 1; height: .6pt; background: #c9cdc7; }
.lead { font-size: 9.9pt; line-height: 1.55; color: #1d2024; }
.sk p { padding: 1.7mm 0; border-top: .5pt solid #e1e4df; }
.sk p:first-child { border-top: 0; padding-top: 0; }
.sk b { font-weight: 600; color: #0d0e10; }
.row { display: flex; justify-content: space-between; align-items: baseline; gap: 4mm; }
h3 { font-size: 10.2pt; font-weight: 600; color: #0d0e10; letter-spacing: -.005em; }
.org { font-weight: 400; color: #4a4f55; }
.when { flex: none; font-size: 8.4pt; color: #4a4f55; white-space: nowrap; }
.when a { color: #0f6a3a; font-weight: 500; }
.job + .job { margin-top: 4.8mm; }
.job ul { margin-top: 1.4mm; padding-left: 4.2mm; }
.job li { padding-left: .8mm; }
.job li + li { margin-top: .9mm; }
.job li::marker { color: #0f6a3a; }
.prj { padding: 3mm 0; border-top: .5pt solid #e1e4df; break-inside: avoid; }
.prj:first-of-type { border-top: 0; padding-top: 0; }
.meta { margin: .6mm 0 1mm; font-size: 8.2pt; color: #0f6a3a; }
.ed { list-style: none; display: grid; grid-template-columns: 1fr 1fr; column-gap: 8mm; }
.ed li { display: grid; grid-template-columns: 1fr auto; column-gap: 3mm; padding: 1.6mm 0; border-top: .5pt solid #e1e4df; }
.ed li:nth-child(-n+2) { border-top: 0; padding-top: 0; }
.et { font-weight: 600; color: #0d0e10; }
.ew { grid-column: 1; color: #4a4f55; font-size: 8.4pt; }
.ewn { grid-column: 2; grid-row: 1; font-size: 8.4pt; color: #4a4f55; }
footer { position: absolute; left: 17mm; right: 17mm; bottom: 10mm; display: flex; justify-content: space-between; padding-top: 2.4mm; border-top: .5pt solid #c9cdc7; font-size: 7.4pt; color: #565b61; }
</style></head><body>
<div class="pg">
<header class="top">${MARK}<div><h1>Lucía Miranda</h1><p class="hl">${p(CV.headline).split(' · ').map((x, i) => `<span class="h${i}">${esc(x)}</span>`).join('<span class="vh"> · </span>')}</p><p class="wh">${esc(p(CV.where))}</p></div><ul class="ct">${contact.map((c) => `<li>${c}</li>`).join('')}</ul></header>
${sec(L.summary, `<p class="lead">${esc(p(CV.summary))}</p>`)}
${sec(L.skills, skills)}
${sec(L.experience, jobs)}
${foot(1)}
</div>
<div class="pg">
${sec(L.projects, projects)}
${sec(L.education, edu)}
${sec(L.languages, `<p>${esc(p(CV.languages))}</p>`)}
${foot(2)}
</div>
</body></html>`;
}

const META = {
  en: { title: 'Lucía Miranda · Front-End Developer · UX/UI · Résumé', subject: 'Résumé', keywords: ['Front-end development', 'React', 'TypeScript', 'Next.js', 'UX/UI design', 'Figma'] },
  es: { title: 'Lucía Miranda · Desarrolladora Front-End · UX/UI · CV', subject: 'Currículum', keywords: ['Desarrollo front-end', 'React', 'TypeScript', 'Next.js', 'Diseño UX/UI', 'Figma'] }
};

const browser = await chromium.launch({ channel: 'chrome', headless: true });
for (const lang of ['en', 'es']) {
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  await page.setContent(html(lang), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const over = await page.evaluate(() => [...document.querySelectorAll('.pg')].map((pg, i) => {
    const foot = pg.querySelector('footer').getBoundingClientRect().top;
    const last = [...pg.querySelectorAll('section')].pop().getBoundingClientRect().bottom;
    return last > foot - 8 ? `página ${i + 1}: sobran ${Math.ceil(last - foot + 8)} px` : null;
  }).filter(Boolean));
  if (over.length) throw new Error(`CV ${lang}: ${over.join(', ')}`);
  if (PREVIEW) {
    const pages = await page.$$('.pg');
    for (const [i, el] of pages.entries()) await el.screenshot({ path: path.join(PREVIEW, `cv-${lang}-${i + 1}.png`) });
  }
  const pdf = await page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true, outline: false });
  await page.close();
  const doc = await PDFDocument.load(pdf);
  const m = META[lang];
  doc.setTitle(m.title, { showInWindowTitleBar: true });
  doc.setAuthor('Lucía Miranda');
  doc.setSubject(m.subject);
  doc.setKeywords(m.keywords);
  doc.setLanguage(lang === 'es' ? 'es-AR' : 'en');
  doc.setCreator(`${SITE.origin}${SITE.base}`);
  doc.setProducer('Lucía Miranda');
  doc.catalog.set(PDFName.of('PageLayout'), PDFName.of('OneColumn'));
  if (doc.getPageCount() !== 2) throw new Error(`CV ${lang}: ${doc.getPageCount()} páginas`);
  const out = path.join(ROOT, SITE.cv[lang].file);
  fs.writeFileSync(out, await doc.save());
  console.log(`${SITE.cv[lang].file}: ${doc.getPageCount()} páginas`);
}
await browser.close();
