// Run with: node --test scripts/lib
import test from 'node:test'
import assert from 'node:assert/strict'
import { shiftedReset, toMs } from './schedule.mjs'

const moc = { type: 'cycle', days: 42 }, now = toMs('2026-12-07T12:00')
const shift = (wikiEnd, mode = moc) => shiftedReset(mode, '2026-12-21T04:00', wikiEnd, now)

test('shiftedReset', () => {
  assert.equal(shift('2026-12-14T03:59'), '2026-12-14T04:00')   // a week early, wiki minute off
  assert.equal(shift('2026-12-28T06:00'), '2026-12-28T04:00')   // a week late, patch-day time
  assert.equal(shift('2026-12-21T04:00'), null)                 // wiki agrees
  assert.equal(shift('2026-12-17T04:00'), null)                 // not a whole-week shift
  assert.equal(shift('2027-02-08T04:00'), null)                 // more than one cycle
  assert.equal(shift('2026-12-07T04:00'), null)                 // already past
  assert.equal(shift('2026-12-14T04:00', { type: 'monthly', day: 16 }), null)
  assert.equal(shift('2026-12-14T04:00', { type: 'cycle', days: 14 }), '2026-12-14T04:00')
})
