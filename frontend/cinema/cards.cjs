const { chromium } = require('playwright')
const { pathToFileURL } = require('node:url')
;(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true })
  try {
    const p = await b.newPage({ viewport: { width: 1080, height: 1560 }, reducedMotion: 'reduce' })
    await p.goto(pathToFileURL(require('node:path').resolve(__dirname, '../arena/dist/index.html')).href)
    await p.evaluate(async () => {
      await document.fonts.ready
      document.getElementById('home').hidden = true
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      svg.id = 'print-film'
      document.body.append(svg)
      document.body.style = 'background:#241848!important'
      svg.style = 'background:#241848;position:fixed;left:0;top:0;width:1080px;height:1560px;z-index:2000'
      document.body.classList.remove('still')
    })
    for (const id of ['face-12', 'face-2', 'face-15', 'face-8', 'face-51', 'newBack']) {
      const title = await p.evaluate((id) => {
        const svg = document.getElementById('print-film')
        svg.setAttribute('viewBox', id === 'newBack' ? '-104 -150 208 300' : '0 0 360 514')
        svg.innerHTML = '<use href="#' + id + '"/>'
        return document.getElementById(id)?.querySelector('text')?.textContent
      }, id)
      console.log(id, title)
      await p.evaluate(() => document.fonts.ready)
      await p.waitForTimeout(100)
      await p.screenshot({ path: id + '.png' })
    }
  } finally {
    await b.close()
  }
})()
