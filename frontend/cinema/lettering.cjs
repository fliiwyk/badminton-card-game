const { webkit } = require('playwright')
const { pathToFileURL } = require('node:url')
const fs = require('node:fs')
;(async () => {
  const b = await webkit.launch()
  try {
    const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, reducedMotion: 'no-preference' })
    p.on('pageerror', (err) => console.log(err.message))
    await p.goto(pathToFileURL('BadmintonCard-Pour-Papa.html').href)
    await p.evaluate(() => document.fonts.ready)
    await p.waitForTimeout(360)

    await p.click('.openGift')
    await p.waitForFunction(() => document.querySelector('#premiere video').readyState > 1)
    await p.evaluate(() => {
      const video = document.querySelector('#premiere video')
      video.pause()
      video.currentTime = 14
    })
    await p.waitForSelector('.filmNote:not([hidden])')
    await p.evaluate(async () => {
      const root = document.querySelector('.filmNote')
      const tracks = root.getAnimations({ subtree: true })
      tracks.forEach((a) => a.pause())
      window.ink = (t) => tracks.forEach((a) => (a.currentTime = t * 1000))
      ink(4)
      await document.fonts.ready
    })
    await p.waitForTimeout(420)

    await p.addStyleTag({
      content:
        'html, body, #premiere, #premiere::backdrop {background:transparent!important} body>*:not(#premiere), #premiere video, .projectionTools{display:none!important}',
    })
    fs.mkdirSync('letters', { recursive: true })
    for (let i = 0; i < 83; i++) {
      await p.evaluate((t) => ink(t), i / 30)
      await p.screenshot({
        path: 'letters/' + String(i).padStart(3, '0') + '.png',
        omitBackground: true,
        clip: { x: 0, y: 0, width: 896, height: 1080 },
      })
    }
  } finally {
    await b.close()
  }
})().catch((err) => {
  console.error(err)
  process.exit(1)
})
