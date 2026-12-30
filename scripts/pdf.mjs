// Node 22.18+ reads the editable TypeScript data directly. No server or network needed.
import { readFileSync, writeFileSync } from 'node:fs';
import { launch } from './browser.mjs';
import content from '../src/data/sahil.ts';

const { profile, experience, education, skillCategories } = content;
const html = (value) =>
  String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const font = (file) => 'data:font/woff2;base64,' + readFileSync('node_modules/' + file).toString('base64');
const display = font('@fontsource/bebas-neue/files/bebas-neue-latin-400-normal.woff2');
const inter = font('@fontsource-variable/inter/files/inter-latin-wght-normal.woff2');
const links = [
  [profile.email, 'mailto:' + profile.email],
  ['LinkedIn', profile.links.linkedin],
  ['GitHub', profile.links.github],
  ['ORU', 'https://joinoru.com/'],
];
const markup = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>${html(profile.displayName)} | ${html(profile.role)}</title>
<style>
  @font-face{font-family:Inter;src:url(${inter}) format("woff2");font-weight:100 900}
  @font-face{font-family:Bebas;src:url(${display}) format("woff2")}
  @page{size:letter;margin:0}
  *{box-sizing:border-box}
  body{font:10.25pt/1.44 Inter,sans-serif;color:#19191f;margin:0;print-color-adjust:exact}
  main{width:8.5in;min-height:11in;padding:34pt 41pt 28pt;display:flex;flex-direction:column}
  header{border-top:3pt solid #dc132b;padding-top:13pt;display:flex;align-items:center;justify-content:space-between}
  h1{font:48pt/.96 Bebas,sans-serif;letter-spacing:1.4pt;margin:0}
  header p{font-weight:600;font-size:10.5pt;letter-spacing:.25pt}
  address{text-align:right;font-size:9.25pt;line-height:1.62;font-style:normal;color:#454552}
  a{color:inherit;text-decoration:none;font-weight:550}
  h2{display:flex;align-items:center;gap:9pt;font-size:8pt;text-transform:uppercase;letter-spacing:1.8pt;color:#bd1026;margin:0 0 9pt;font-weight:750}
  h2::after{content:"";height:.75pt;background:#d6d6df;flex:1}
  p,h3,ul,li,dl,dd,dt{margin:0}
  .lede{font-size:10.5pt;line-height:1.48;margin:15pt 0 0;color:#383842}
  section{margin-top:18pt}
  article{break-inside:avoid}
  article+article{margin-top:12pt}
  h3{font-size:11pt;font-weight:700;letter-spacing:-.12pt}
  h3 span{font-weight:500}
  .row{display:flex;align-items:baseline;justify-content:space-between;gap:6pt}
  .period{font-size:9pt;white-space:nowrap;color:#565762;font-weight:500}
  ul{padding-left:13pt}
  li{margin-top:3pt;padding-left:2pt}
  li::marker{color:#c20d27}
  dl{display:grid;grid-template-columns:118pt 1fr;row-gap:5pt;font-size:9.8pt}
  dt{font-weight:650}
  dd{color:#3b3b45}
  .school{margin-top:4pt;font-size:9.5pt}
  .school b{font-weight:650}
  .community{margin-top:auto;padding-top:15pt}
  .community p{font-size:9.8pt}
  .community a{color:#b90f25}
</style></head><body>
<main>
  <header>
    <div><h1>${html(profile.displayName)}</h1><p>${html(profile.role)}</p></div>
    <address>${html(profile.location)}<br>
    <a href="${html(links[0][1])}">${html(links[0][0])}</a><br>
    ${links
      .slice(1)
      .map(([label, url]) => `<a href="${html(url)}">${html(label)}</a>`)
      .join(' &nbsp;·&nbsp; ')}</address>
  </header>
  <p class="lede">${html(profile.intro)}</p>
  <section><h2>Experience</h2>
   ${experience
     .map(
       (job) => `<article>
   <div class="row"><h3>${html(job.company)} <span>· ${html(job.role)}</span></h3><span class="period">${html(job.period)}</span></div>
   <ul>${job.points.map((line) => `<li>${html(line)}</li>`).join('')}</ul></article>`,
     )
     .join('')}
  </section>
  <section><h2>Skills</h2><dl>
  ${skillCategories
    .filter((c) => c.id !== 'interests')
    .map(
      (group) => `<dt>${html(group.title)}</dt><dd>${html(group.skills.map((skill) => skill.name).join(' · '))}</dd>`,
    )
    .join('')}
  </dl></section>
  <section><h2>Education</h2>
  ${education.map((school) => `<p class="school"><b>${html(school.school)}</b> &nbsp;·&nbsp; ${html(school.degree)}</p>`).join('')}
  </section>
  <section class="community"><h2>Teaching &amp; community</h2>
    <p>I taught Tableau at MCIT and spoke at Conestoga College’s Elevate Expo and the University of Toronto.
    I also write <a href="https://oru-newsletter-2026.beehiiv.com/">The ORU Drop</a> and teach data skills on <a href="https://www.youtube.com/@GognaSahil">YouTube</a>.</p>
  </section>
</main></body></html>`;

const browser = await launch();
try {
  const page = await browser.newPage({ viewport: { width: 816, height: 1056 } });
  await page.setContent(markup);
  await page.emulateMedia({ media: 'print' });
  await page.evaluate(() => document.fonts.ready);
  const height = await page.locator('main').evaluate((el) => el.scrollHeight);
  if (height > 1056)
    throw new Error(`Résumé exceeds a single page by ${height - 1056}px. Shorten copy before rebuilding.`);
  const data = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true });
  writeFileSync('src/assets/sahil/Sahil_Gogna_Resume.pdf', data);
  console.log('Exported a one-page, selectable PDF for ' + profile.displayName);
} finally {
  await browser.close();
}
