// Run with node scripts/check-kong-pwa.mjs after npm run build.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { KONG_RANKS } from '../src/lib/kong-ranks.js'

const root = new URL('../dist/', import.meta.url)
function asset(path) {
  assert.ok(new URL(path, root).href.startsWith(root.href), path)
  return readFileSync(new URL(path, root))
}
function icon(path, size) {
  const bytes = asset(path)
  assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
  assert.equal(bytes.readUInt32BE(16), size)
  assert.equal(bytes.readUInt32BE(20), size)
}
const html = asset('index.html').toString()
assert.match(html, /rel="apple-touch-icon" sizes="180x180" href=".\/kong-180.png"/)
icon('./kong-180.png', 180)
const manifest = JSON.parse(asset('manifest.json'))
assert.equal(manifest.display, 'standalone')
for (const size of [192, 512]) {
  const item = manifest.icons.find(i => i.sizes === size + 'x' + size)
  assert.equal(item.type, 'image/png')
  icon(item.src, size)
}
const worker = asset("sw.js").toString()
assert.equal(KONG_RANKS.length, 20)
const portraits = new Set()
for (const rank of KONG_RANKS) {
  const bytes = asset(rank.image)
  assert.equal(bytes.toString("ascii", 8, 12), "WEBP", rank.name)
  assert.ok(worker.includes(rank.image), rank.name + " missing from offline cache list")
  portraits.add(bytes.toString("base64"))
}
assert.equal(portraits.size, KONG_RANKS.length)
console.log('Verified Apple touch icon, manifest icons and', KONG_RANKS.length, 'ranks')
