// Renders film.html, with the music from score.py, to public/film.mp4 and its still.
// Needs Chrome, ffmpeg, `npm install --no-save puppeteer-core` and film/score.wav (see score.py).
//   node film/render.mjs            the whole film
//   node film/render.mjs 3 12.5     stills at those seconds, into film/stills
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import process from 'node:process';
import puppeteer from 'puppeteer-core';

const FPS = 30, WORKERS = 6, POSTER = 25;
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const url = new URL('film.html', import.meta.url).href;
const browser = await puppeteer.launch({ executablePath: CHROME, args: ['--allow-file-access-from-files'] });

async function open() {
  const page = await browser.newPage();
  await page.goto(url);
  return { length: await page.evaluate(() => window.ready), shot: async (t, file) => writeFileSync(file, await page.evaluate((s) => window.frame(s, 0.95), t), 'base64') };
}

try {
  const stills = process.argv.slice(2).map(Number);
  const first = await open();
  if (stills.length) {
    mkdirSync('film/stills', { recursive: true });
    for (const t of stills) await first.shot(t, `film/stills/${t}.jpg`);
  } else {
    const dir = mkdtempSync(join(tmpdir(), 'film-'));
    const total = Math.round(first.length * FPS);
    const pages = [first, ...await Promise.all([...Array(WORKERS - 1)].map(open))];
    await Promise.all(pages.map(async ({ shot }, w) => {
      for (let n = w; n < total; n += WORKERS) await shot(n / FPS, join(dir, `${String(n).padStart(5, '0')}.jpg`));
    }));
    await first.shot(POSTER, 'public/film-poster.jpg');
    await new Promise((done, fail) => spawn('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', FPS, '-i', join(dir, '%05d.jpg'), '-i', 'film/score.wav',
      '-af', 'highpass=f=34,bass=g=-3:f=110,loudnorm=I=-16:TP=-1.5:LRA=11', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000',
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '21', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', 'public/film.mp4'].map(String), { stdio: 'inherit' })
      .on('exit', (code) => (code ? fail(new Error(`ffmpeg exited with ${code}`)) : done())));
    rmSync(dir, { recursive: true });
    console.log(`public/film.mp4: ${total} frames`);
  }
} finally {
  await browser.close();
}
