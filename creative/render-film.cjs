// Run from the repository root with playwright-core and FFmpeg on the path.
const { chromium } = require('playwright-core'),
  fs = require('fs'),
  ts = require('typescript'),
  { spawn } = require('child_process'),
  { once } = require('events');
(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });
  try {
    const page = await b.newPage();
    await page.route('**/*', (r) => {
      const src = new URL(r.request().url()).pathname;
      if (src === '/')
        return r.fulfill({
          contentType: 'text/html',
          body: '<script type="importmap">{"imports":{"three":"/three/build/three.module.js","three/":"/three/"}}</script>',
        });
      if (src === '/scene.js')
        return r.fulfill({
          contentType: 'text/javascript',
          body: ts.transpileModule(fs.readFileSync('src/lib/flacon.ts', 'utf8'), {
            compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
          }).outputText,
        });
      if (src.startsWith('/three/'))
        return r.fulfill({ path: 'node_modules' + src, contentType: 'text/javascript' });
      if (src.startsWith('/images/products/')) return r.fulfill({ path: 'public' + src });
      return r.abort();
    });
    await page.goto('http://film.local/');
    const craft = process.argv.includes('--craft');
    for (const [w, h] of [
      [1280, 720],
      [720, 1104],
    ]) {
      await page.evaluate(
        async ([w, h, craft]) => {
          const canvas = document.createElement('canvas'),
            stage = document.createElement('canvas');
          canvas.width = stage.width = w;
          canvas.height = stage.height = h;
          const c = stage.getContext('2d'),
            { flacon } = await import('/scene.js');
          const bottle = await flacon(canvas, 'jade', true);
          window.dispose = bottle.dispose;
          window.frame = (n) => {
            const t = n / 24,
              shot = Math.floor(t / 3),
              u = t / 3 - shot,
              e = (1 - Math.cos(Math.PI * u)) / 2;
            const glow = c.createRadialGradient(
              w * (0.3 + (0.4 * t) / 9),
              h * 0.4,
              0,
              w * 0.5,
              h * 0.46,
              h * 0.86,
            );
            glow.addColorStop(0, '#fff3ce');
            glow.addColorStop(0.46, '#ab8054');
            glow.addColorStop(1, '#241813');
            c.fillStyle = glow;
            c.fillRect(0, 0, w, h);
            const fit = w > h ? 1 : 1.36;
            if (craft) {
              const turn = (1 - Math.cos((t * Math.PI) / 9)) * 0.5;
              const spread = Math.sin(Math.PI * Math.min(1, t / 8)) ** 2;
              c.fillStyle = '#faf8f4';
              c.fillRect(0, 0, w, h);
              bottle.draw(
                0.34 - 2 * Math.PI * turn,
                5.7 * fit + turn * (10.8 - 5.7 * fit) + spread * 3.2,
                1.26 * (1 - turn) + spread * 1.15,
                0.65 + spread * 1.35,
                spread,
              );
            } else {
              if (shot === 0) bottle.draw(-1.38 + 0.89 * e, 3.21 * fit, 1.56 - 0.27 * e, 1.56 - 0.9 * e);
              if (shot === 1) bottle.draw(0.58 - 0.66 * e, 3.92 * fit, 0.28 - 1.18 * e, 0.15);
              if (shot === 2) {
                c.save();
                c.translate(w * 0.49, h * 0.889);
                c.scale(h * 0.43, h * 0.038);
                const shadow = c.createRadialGradient(0, 0, 0, 0, 0, 1);
                shadow.addColorStop(0, '#150900df');
                shadow.addColorStop(1, '#28110200');
                c.fillStyle = shadow;
                c.fillRect(-1, -1, 2, 2);
                c.restore();
                bottle.draw(-0.88 + 0.88 * e, 10.8 + 0.65 * e, 0, 0.68 - 0.28 * e);
              }
            }
            c.drawImage(canvas, 0, 0);
            c.fillStyle =
              'rgba(17,12,7,' +
              Math.max(0, 1 - (craft ? Math.min(t, 9 - t) * 3 : Math.min(u, 1 - u) * 11)) +
              ')';
            c.fillRect(0, 0, w, h);
            return stage.toDataURL('image/jpeg', 0.95).split(',')[1];
          };
        },
        [w, h, craft],
      );
      const proc = spawn(
        process.env.FFMPEG || 'ffmpeg',
        [
          '-loglevel',
          'error',
          '-y',
          '-f',
          'image2pipe',
          '-framerate',
          '24',
          '-vcodec',
          'mjpeg',
          '-i',
          '-',
          '-pix_fmt',
          'yuv420p',
          '-c:v',
          'libx264',
          '-crf',
          '18',
          '-movflags',
          '+faststart',
          'public/assets/' + (craft ? 'craft-' : 'jade-') + w + '.mp4',
        ],
        { stdio: ['pipe', 'ignore', 'inherit'] },
      );
      const done = once(proc, 'exit');
      for (let n = 0; n < 216; n++) {
        const buf = Buffer.from(await page.evaluate((i) => window.frame(i), n), 'base64');
        if (!proc.stdin.write(buf)) await once(proc.stdin, 'drain');
      }
      proc.stdin.end();
      if ((await done)[0]) throw Error('encoding failed');
      await page.evaluate(() => window.dispose());
      console.log(w, 'ready');
    }
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
