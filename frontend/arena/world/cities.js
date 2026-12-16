import { pamiers } from './pamiers'
import { toulouse } from './toulouse'
import { paris } from './paris'
import { kualaLumpur } from './kuala-lumpur'
import { tokyo } from './tokyo'

export const cityRadius = 5.7

// Initial views leave the court visible and give the tallest landmark headroom.
export const cities = {
  pamiers: { build: pamiers, yaw: 17, pitch: 32, lift: 0.23 },
  toulouse: { build: toulouse, yaw: 21, pitch: 32, lift: 1.02 },
  paris: { build: paris, yaw: 15, pitch: 31, lift: 1.19 },
  'kuala-lumpur': { build: kualaLumpur, yaw: 12, pitch: 29, lift: 1.26 },
  tokyo: { build: tokyo, yaw: 17, pitch: 30, lift: 1.01 },
}
