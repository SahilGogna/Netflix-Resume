import { launch } from './browser.mjs';
import { once } from 'node:events';
import { spawn, execFileSync } from 'node:child_process';
import { mkdir, rename, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import assert from 'node:assert/strict';

// Capture only this offline browser tab. The camera, microphone and desktop are never read.
const fps = 60;
const viewport = { width: 1440, height: 900 };
const frames = [];
const ffmpeg = process.env.FFMPEG_PATH || 'ffmpeg';
execFileSync(ffmpeg, ['-version'], { stdio: 'ignore' });
const browser = await launch();
let start;
let duration;
try {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1, offline: true });
  await page.addInitScript(() => {
    const observer = new MutationObserver(() => {
      if (document.documentElement?.hasAttribute('data-touring')) {
        window.tourStart ??= performance.now();
      } else if (window.tourStart) {
        window.tourEnd = performance.now();
        observer.disconnect();
      }
    });
    observer.observe(document, { subtree: true, attributes: true, attributeFilter: ['data-touring'] });
  });
  const session = await page.context().newCDPSession(page);
  session.on('Page.screencastFrame', ({ sessionId, data, metadata }) => {
    void session.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
    frames.push({ time: metadata.timestamp, jpeg: Buffer.from(data, 'base64') });
  });
  await session.send('Page.startScreencast', {
    format: 'jpeg',
    quality: 95,
    maxWidth: viewport.width,
    maxHeight: viewport.height,
    everyNthFrame: 1,
  });
  await page.goto(pathToFileURL(resolve('dist/index.html')).href + '#tour');
  await page.waitForFunction(() => window.tourEnd, undefined, { timeout: 32000 });
  await page.locator('[data-switcher][aria-label*="Creative"]').waitFor({ timeout: 2000 });
  await session.send('Page.stopScreencast');
  [start, duration] = await page.evaluate(() => [
    (performance.timeOrigin + window.tourStart) / 1000,
    (window.tourEnd - window.tourStart) / 1000,
  ]);
} finally {
  await browser.close();
}
assert(
  frames.length > 200 && duration > 21 && duration < 23,
  'The walkthrough did not play cleanly. Retry the recording.',
);

// Match the presentation timestamps, including when Chrome has no new frame to send.
function* samples() {
  let index = frames.findIndex((frame) => frame.time >= start);
  assert(index >= 0);
  for (let i = 0; i < Math.round(duration * fps); i++) {
    const time = start + i / fps;
    while (frames[index + 1] && frames[index + 1].time <= time) index++;
    yield frames[index].jpeg;
  }
}
await mkdir('preview', { recursive: true });
const target = 'preview/Sahil-Preview.mp4';
const temp = 'preview/.recording-' + process.pid + '.mp4';
try {
  const encoder = spawn(
    ffmpeg,
    [
      '-nostdin',
      '-v',
      'error',
      '-f',
      'image2pipe',
      '-framerate',
      String(fps),
      '-vcodec',
      'mjpeg',
      '-i',
      'pipe:0',
      '-an',
      '-c:v',
      'libx264',
      '-pix_fmt',
      'yuv420p',
      '-crf',
      '19',
      '-preset',
      'medium',
      '-movflags',
      '+faststart',
      '-metadata',
      'title=Sahil Gogna — The Series',
      temp,
    ],
    { stdio: ['pipe', 'ignore', 'inherit'] },
  );
  const [[code]] = await Promise.all([once(encoder, 'close'), pipeline(Readable.from(samples()), encoder.stdin)]);
  assert.equal(code, 0, 'FFmpeg did not finish encoding the preview.');
  await rename(temp, target);
  console.log('Saved', target, 'at', fps, 'fps using', frames.length, 'frames from the local tab.');
} finally {
  await rm(temp, { force: true });
}
