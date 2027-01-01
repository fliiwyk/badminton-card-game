// Keeps the whole game on the phone. plugin.mjs fills in the list of files.
// Online, the page always comes from the site, so an update shows at once.
const { version, entry, files } = {"version":"a186ec0876","entry":"assets/index-D6Fp0tyz.js","files":["assets/atkinson-hyperlegible-latin-400-normal-BrHNak5F.woff2","assets/atkinson-hyperlegible-latin-700-normal-GZI4o3u0.woff2","assets/attack-C7Mxm5pC.wav","assets/barlow-condensed-latin-700-normal-v1xN8_Wq.woff2","assets/barlow-condensed-latin-800-normal-BKzMuPgK.woff2","assets/barlow-condensed-latin-900-italic-BRE8F-lA.woff2","assets/bird-5P7l3XEl.webp","assets/clear-CwqDZkqV.wav","assets/club-hall-DZXuNbqW.mp3","assets/courtside-cards-BAVjKO4C.mp3","assets/draw-CvH1HXtO.wav","assets/flat-BV18q6uY.wav","assets/grain-DU9pqaDB.png","assets/gymnase-BOnuhqdk.webp","assets/icon-192-758cfa6b50.png","assets/icon-512-57fb88fd20.png","assets/icon-apple-180-0a256491f5.png","assets/icon-mask-512-dc26ffc72b.png","assets/index-BrS9KXpP.css","assets/index-D6Fp0tyz.js","assets/intro-CfGV-1Vi.mp4","assets/intro-cover-DpYmWb31.webp","assets/long-DquXi2VH.wav","assets/net-CJX-tmeU.wav","assets/outfit-Bc-8i84L.woff2","assets/overhead-DCTd96jn.wav","assets/place-C7oXp1j4.wav","assets/service-B8uMALgr.wav","assets/service-fault-BNGZosH2.mp3","assets/shuttle-nacre-D_5M2l-1.glb","assets/slice-a-69DaCR1K.wav","assets/slice-b-BBPG65Td.wav","assets/slide-nm37FZ3Y.wav","assets/smash-DRW9Lvzn.wav","assets/three-BhQXMwNY.js","assets/touch-A21cUdSv.wav","assets/trophy-DeDc90BK.webp","assets/viewer-zA-W8qI2.js"]}
const prefix = 'badmintoncard-'
const home = new URL('./', self.location.href).href
const kept = new Set(files.map((file) => new URL(file, home).href))
const open = () => caches.open(prefix + version)

async function store() {
  const cache = await open()
  const page = await fetch(home, { cache: 'no-cache' })
  // The site can change between this list and the page. Try again next time.
  if (!page.ok || !(await page.clone().text()).includes(entry)) throw new Error('Page inattendue')
  // One file at a time leaves the connection to the match being played.
  for (const url of kept) {
    const file = (await caches.match(url, { ignoreVary: true })) ?? (await fetch(url, { priority: 'low' }))
    if (!file.ok) throw new Error('Fichier absent ' + url)
    await cache.put(url, file)
  }
  await cache.put(home, page)
}

async function clean() {
  for (const name of await caches.keys()) {
    if (name.startsWith(prefix) && name !== prefix + version) await caches.delete(name)
  }
}

async function page(request) {
  const saved = async () => (await open()).match(home, { ignoreVary: true })
  const live = fetch(request).then(async (answer) =>
    answer.ok || answer.type === 'opaqueredirect' ? answer : ((await saved()) ?? answer),
  )
  const slow = new Promise((done) => setTimeout(done, 3500)).then(async () => (await saved()) ?? live)
  try {
    return await Promise.race([live, slow])
  } catch {
    return (await saved()) ?? Response.error()
  }
}

async function file(request) {
  const saved = await (await open()).match(request.url, { ignoreVary: true })
  if (!saved) return fetch(request)
  const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.get('range') ?? '')
  if (!range) return saved
  // Safari asks for the opening film in parts and refuses a full answer.
  const film = await saved.blob()
  const start = Number(range[1])
  const end = Math.min(range[2] ? Number(range[2]) : Infinity, film.size - 1)
  if (start > end) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + film.size } })
  return new Response(film.slice(start, end + 1), {
    status: 206,
    headers: {
      'Accept-Ranges': 'bytes',
      'Content-Length': String(end - start + 1),
      'Content-Range': `bytes ${start}-${end}/${film.size}`,
      'Content-Type': saved.headers.get('content-type') ?? 'application/octet-stream',
    },
  })
}

// No skipWaiting. A new version takes over once the game is closed, never mid-match.
self.addEventListener('install', (event) => event.waitUntil(store()))
self.addEventListener('activate', (event) => event.waitUntil(clean()))
self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = request.url.split('#')[0]
  // Duels and the version check always reach the server.
  if (kept.has(url)) event.respondWith(file(request))
  else if (request.mode === 'navigate' && [home, home + 'index.html'].includes(url.split('?')[0]))
    event.respondWith(page(request))
})
