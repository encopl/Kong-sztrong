// @vitest-environment happy-dom
import { afterEach, expect, it, vi } from 'vitest'
import { lazyAssets } from '../../scripts/sw-stamp.mjs'

afterEach(() => {
  localStorage.clear()
  vi.unstubAllEnvs()
  vi.resetModules()
})

it('defaults to Polish on the static PWA but keeps an explicit preference', async () => {
  vi.stubEnv('VITE_KONG_LOCAL', '1')
  const { effectiveLang, rememberLangPick } = await import('./default-lang.js')
  const auto = { lang: 'en', langAuto: true }
  expect(effectiveLang(auto, null, ['en-US'])).toBe('pl')
  expect(effectiveLang({ lang: 'en', langAuto: false }, null)).toBe('en')
  rememberLangPick('de')
  expect(effectiveLang(auto, null)).toBe('de')
})

it('includes all three Polish packs in the offline installation', () => {
  const bundle = Object.fromEntries(['locales', 'instr', 'exercise-names'].map(dir =>
    [dir + '.js', { type: 'chunk', moduleIds: ['/src/' + dir + '/pl.js'] }]))
  expect(lazyAssets(bundle)).toEqual(['./exercise-names.js', './instr.js', './locales.js'])
})
