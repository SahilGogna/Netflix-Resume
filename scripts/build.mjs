import { build } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const fonts = ['@fontsource/bebas-neue', '@fontsource-variable/inter', '@fontsource/instrument-serif'];
const packages = [
  ...fonts,
  'react',
  'react-dom',
  'scheduler',
  'framer-motion',
  'motion-dom',
  'motion-utils',
  'lenis',
  'tailwindcss',
];
const notices = await Promise.all(
  packages.map(async (name) => {
    const dir = 'node_modules/' + name + '/';
    const filename = 'LICENSE';
    const license = await readFile(dir + filename, 'utf8').catch(() => readFile(dir + 'LICENSE.md', 'utf8'));
    return name + '\n' + license.trim();
  }),
);
const attribution =
  'Based on Sushmita Dasari’s Portfolio_series (d2dcf73), https://github.com/Sushmitadasari/Portfolio_series. Local adaptation. See SOURCES.md.';

await mkdir('dist', { recursive: true });
for (const [mode, file, title] of [
  ['sahil', 'index', 'Sahil'],
  ['original', 'Reel', 'Sushmita'],
]) {
  const { output } = await build({ mode, logLevel: 'error', build: { write: false } });
  const asset = (suffix) => output.find((item) => item.fileName.endsWith(suffix));
  const script = asset('.js').code;
  const styles = asset('.css').source;
  const icon = Buffer.from(asset('.svg').source).toString('base64');
  assert.equal(output.filter((item) => item.type === 'chunk').length, 1);
  assert.match(script, /data:image\/webp;base64,/);
  assert.match(script, /data:application\/pdf;base64,/);
  assert.doesNotMatch(script, mode === 'sahil' ? /Sushmitadasari|Sushmita Dasari/i : /Sahil Gogna|joinoru.com/i);
  assert.doesNotMatch(styles, /url\(["']?\/assets\//);
  const html = asset('index.html')
    .source.replace(/<script id="file-launch">.*?<\/script>/, '')
    .replace('<title>Netflix Resume</title>', `<title>${title} — The Series</title>`)
    .replace(/href="[^"]+\.svg"/, `href="data:image/svg+xml;base64,${icon}"`)
    .replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${styles}</style>`)
    .replace(
      /<script type="module"[^>]+><\/script>/,
      () => `<script type="module">\n${script.replace(/<\/script/gi, '<\\/script')}\n</script>`,
    )
    .replace(
      '</body>',
      () => `<!--\n${[attribution, ...notices].join('\n\n').replaceAll('-->', '-- >')}\n-->\n</body>`,
    );
  assert.doesNotMatch(html, /(?:href|src)="\/assets\//);
  assert.doesNotMatch(html, /id="file-launch"/);
  await writeFile(`dist/${file}.html`, html);
  console.log(`${title}: dist/${file}.html (${(Buffer.byteLength(html) / 1024).toFixed(0)} KiB, offline)`);
}

for (const [name, destination] of [
  ['Watch-Sahil', 'index'],
  ['Watch-Reel', 'Reel'],
]) {
  const url = destination + '.html#tour';
  await writeFile(
    'dist/' + name + '.html',
    `<!doctype html>
<html lang="en"><meta charset="utf-8"><title>Play the tour</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>body{background:#07070a;color:#f4f1ec;font:16px system-ui}a{color:inherit}</style>
<script>location.replace('${url}')</script>
<noscript>Enable JavaScript and <a href="${url}">open the tour</a>.</noscript></html>`,
  );
}
