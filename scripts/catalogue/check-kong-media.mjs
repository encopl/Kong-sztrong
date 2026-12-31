// Verify the deploy directory, not just the source catalogue.
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'

const root = join(process.argv[2] || 'frontend/dist', 'exercise-media')
const ids = (dir, ext) => readdirSync(join(root, dir)).filter(f => f.endsWith(ext)).map(f => f.slice(0, -ext.length)).sort()
const clips = ids('clip', '.mp4')
assert.ok(clips.length > 0, 'No exercise animations staged')
assert.deepEqual(clips, ids('still', '.webp'), 'Every clip needs a matching still')
for (const id of clips) {
  const film = readFileSync(join(root, 'clip', id + '.mp4'))
  const still = readFileSync(join(root, 'still', id + '.webp'))
  assert.ok(film.toString('ascii', 4, 8) === 'ftyp' && film.includes('moov') && film.includes('mdat'), id + '.mp4')
  assert.ok(still.toString('ascii', 0, 4) === 'RIFF' && still.toString('ascii', 8, 12) === 'WEBP', id + '.webp')
}
console.log('Verified', clips.length, 'MP4/WebP pairs')
