// Renders a film to video, and stills from it. Needs Chrome, ffmpeg and `npm install --no-save puppeteer-core`.
//   node film/render.mjs                    the website film (film.html, music from score.py) to public/film.mp4
//   node film/render.mjs --social OUTDIR    the LinkedIn and X film (social.html, music from social_score.py), a GIF and a cover
//   node film/render.mjs 3 12.5             stills of the website film at those seconds, into film/stills
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import process from 'node:process';
import puppeteer from 'puppeteer-core';

const FPS = 30, WORKERS = 6;
const social = process.argv[2] === '--social' && process.argv[3];
if (process.argv[2] === '--social' && !social) throw new Error('Say where to put the files: node film/render.mjs --social OUTDIR');
const { source, score, video, poster, posterAt } = social
  ? { source: 'social.html', score: 'film/social.wav', video: join(social, 'ensol.mp4'), poster: join(social, 'cover.jpg'), posterAt: 17.5 }
  : { source: 'film.html', score: 'film/score.wav', video: 'public/film.mp4', poster: 'public/film-poster.jpg', posterAt: 25 };
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const needsMusic = social || process.argv.length === 2;
if (needsMusic && !existsSync(score)) throw new Error(`${score} is missing. Write it with: python ${score.replace('social.wav', 'social_score.py').replace('.wav', '.py')} ${score}`);
const url = new URL(source, import.meta.url).href;
const browser = await puppeteer.launch({ executablePath: CHROME, args: ['--allow-file-access-from-files'] });

async function open() {
  const page = await browser.newPage();
  await page.goto(url);
  const ready = await page.evaluate(() => window.ready);
  const shot = async (t, file, which) => writeFileSync(file, await page.evaluate((s, w) => window.frame(s, 0.95, w), t, which), 'base64');
  return { length: ready.film ?? ready, loop: ready.loop, shot };
}

const ffmpeg = (...args) => new Promise((done, fail) => spawn('ffmpeg', ['-y', '-loglevel', 'error', ...args].map(String), { stdio: 'inherit' })
  .on('exit', (code) => (code ? fail(new Error(`ffmpeg exited with ${code}`)) : done())));

/** Calls use(dir) with every frame of `which` saved in dir. */
async function frames(pages, seconds, fps, which, use) {
  const dir = mkdtempSync(join(tmpdir(), 'film-')), total = Math.round(seconds * fps);
  try {
    await Promise.all(pages.map(async ({ shot }, w) => {
      for (let n = w; n < total; n += pages.length) await shot(n / fps, join(dir, `${String(n).padStart(5, '0')}.jpg`), which);
    }));
    await use(join(dir, '%05d.jpg'));
  } finally {
    rmSync(dir, { recursive: true });
  }
}

try {
  const stills = social ? [] : process.argv.slice(2).map(Number);
  const first = await open();
  if (stills.length) {
    mkdirSync('film/stills', { recursive: true });
    for (const t of stills) await first.shot(t, `film/stills/${t}.jpg`);
  } else {
    if (social) mkdirSync(social, { recursive: true });
    const pages = [first, ...await Promise.all([...Array(WORKERS - 1)].map(open))];
    await first.shot(posterAt, poster);
    await frames(pages, first.length, FPS, 'film', (files) => ffmpeg('-framerate', FPS, '-i', files, '-i', score,
      '-af', 'highpass=f=34,bass=g=-3:f=110,loudnorm=I=-16:TP=-1.5:LRA=11', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000',
      '-c:v', 'libx264', '-preset', 'slow', '-crf', social ? 18 : 21, '-pix_fmt', 'yuv420p', '-movflags', '+faststart', video));
    console.log(`${video}: ${first.length} seconds`);
    if (social) {
      await frames(pages, first.loop, 15, 'loop', (files) => ffmpeg('-framerate', 15, '-i', files,
        '-vf', 'scale=720:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=64[p];[b][p]paletteuse=dither=none', join(social, 'ensol.gif')));
      console.log(`${join(social, 'ensol.gif')}: ${first.loop} seconds`);
    }
  }
} finally {
  await browser.close();
}
