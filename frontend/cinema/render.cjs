const { webkit, chromium } = require('playwright')
const fs = require('node:fs'),
  path = require('node:path')
const root = path.resolve(__dirname, '..')
const { build } = require(root + '/node_modules/esbuild')
;(async () => {
  const [type, wstr, range, dir = 'check', engine = 'webkit'] = process.argv.slice(2)
  const w = Number(wstr),
    h = Math.round((w * 9) / 16)
  const gift = type === 'gift'
  const code = (
    await build({
      bundle: true,
      entryPoints: [root + '/cinema/opening.js'],
      globalName: 'cinema',
      write: false,
      plugins: [
        {
          name: 'raw',
          setup(b) {
            b.onLoad({ filter: /\.svg$/ }, (a) => ({
              contents: fs.readFileSync(a.path, 'utf8'),
              loader: 'text',
            }))
          },
        },
      ],
    })
  ).outputFiles[0].text
  const b =
    engine === 'webkit'
      ? await webkit.launch()
      : await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-unsafe-swiftshader'] })
  try {
    const p = await b.newPage({ viewport: { width: w, height: h } })
    p.on('console', (e) => console.log(e.text().slice(0, 320)))
    p.on('pageerror', console.log)
    await p.route('http://film.local/**', (route) => {
      const name = route.request().url().split('/').pop()
      if (!name)
        return route.fulfill({
          contentType: 'text/html',
          body: '<body style="margin:0"><canvas width="' + w + '" height="' + h + '"></canvas></body>',
        })
      if (name.match(/^(?:face-\d+|newBack)\.png$|^print\d+-000\.jpg$/)) return route.fulfill({ path: name })
      return route.abort()
    })
    await p.goto('http://film.local/')
    await p.addScriptTag({ content: code })
    await p.evaluate(async (gift) => {
      window.canvas = document.querySelector('canvas')
      window.at = await cinema.build(canvas, gift, 'http://film.local/')
    }, gift)
    const run = range.includes('-'),
      [a, z] = range.split('-').map(Number)
    const times = run ? Array.from({ length: z - a }, (_, i) => (a + i) / 30) : range.split(',').map(Number)
    fs.mkdirSync(dir, { recursive: true })
    const then = Date.now()
    for (const [k, t] of times.entries()) {
      const data = await p.evaluate(
        ({ t, gift, run }) => {
          const fast = gift ? t > 5.46 && t < 7.43 : t < 0.24 || (t > 1.18 && t < 2.61)
          const n = run && fast ? (gift ? 4 : 7) : 1
          let dest = canvas
          if (n === 1) at(t)
          else {
            if (!window.acc) {
              const c = document.createElement('canvas')
              c.width = canvas.width
              c.height = canvas.height
              window.acc = c.getContext('2d', { alpha: false })
            }
            dest = acc.canvas
            for (let j = 0; j < n; j++) {
              at(Math.max(0, t + (j / (n - 1) - 0.5) * 0.021))
              acc.globalAlpha = 1 / (j + 1)
              acc.drawImage(canvas, 0, 0)
            }
          }
          return dest.toDataURL('image/jpeg', 0.982).split(',')[1]
        },
        { t, gift, run },
      )
      fs.writeFileSync(
        dir + '/' + type + (run ? String(k + a).padStart(4, '0') : k) + '.jpg',
        Buffer.from(data, 'base64'),
      )
      if (k % 30 === 0) console.log(k, Date.now() - then)
    }
    console.log('ms per frame', (Date.now() - then) / times.length)
  } finally {
    await b.close()
  }
})().catch((err) => {
  console.error(err)
  process.exit(1)
})
