import assert from 'node:assert/strict'

function shim() {
  const m = new Map()
  globalThis.sessionStorage = {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => void m.set(k, String(v)),
    removeItem: (k) => void m.delete(k),
  }
}
shim()
globalThis.location = { search: '' }
const { getTrip, markTrip, isSleepy, rememberedLine } = await import('../../app/(site)/mascot/trip.ts')

assert.deepEqual(getTrip(), { linksOpened: [] })

markTrip({ linksOpened: ['discord'] })
markTrip({ linksOpened: ['discord', 'kofi'] })
assert.deepEqual(getTrip().linksOpened, ['discord', 'kofi'])

markTrip({ commissioned: 'photo' })
assert.equal(rememberedLine('raffles'), 'a commission AND luck? greedy ♡')

markTrip({ won: true, sleepy: true })
assert.equal(rememberedLine('links'), 'told you')

const first = isSleepy()
for (let i = 0; i < 10; i++) assert.equal(isSleepy(), first)

shim()
globalThis.location = { search: '?var=sleepy:1' }
assert.equal(isSleepy(), true)
shim()
globalThis.location = { search: '?var=sleepy:0' }
assert.equal(isSleepy(), false)

const boom = () => { throw new Error('denied') }
globalThis.sessionStorage = { getItem: boom, setItem: boom, removeItem: boom }
globalThis.location = { search: '' }
assert.deepEqual(getTrip(), { linksOpened: [] })

console.log('PASS')
