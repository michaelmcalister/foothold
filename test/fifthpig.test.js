// Tests for The Fifth Pig (missions/series/fifthpig.js), a series still
// being written: its episodes chain in order, recap and tease, sit in a real
// place, are full of trivia whose replies name the answer, send the choice
// to one surge per branch, use real speakers and sounds, and have a cover.
// Once it reaches five episodes it moves to test/australia.test.js.
import { describe, it, expect } from 'vitest'
import { MISSIONS, CHAINS, sagaById, unlockedBy } from '../src/lib/missions/scripts.js'
import { CAST } from '../src/lib/missions/cast.js'
import { SCENES, canSting } from '../src/lib/audio/soundscape.js'
import { SPATIAL } from '../src/lib/audio/spatial.js'
import { coverSvg, SAGA_LOOK } from '../src/lib/missions/covers.js'

const list = MISSIONS.filter((m) => m.saga === 'fifthpig')

describe('The Fifth Pig', () => {
  it('chains its episodes in order, each recapped and teased', () => {
    expect(list.length).toBeGreaterThanOrEqual(1)
    expect(CHAINS.fifthpig).toEqual(list.map((m) => m.id))
    expect(unlockedBy(list[0].id)).toBe(null)
    for (let i = 1; i < list.length; i++) expect(unlockedBy(list[i].id).id).toBe(list[i - 1].id)
    list.forEach((m, i) => expect(m.episode).toBe(i + 1))
    for (const m of list.slice(1)) expect(m.previously, m.id).toMatch(/^Previously on The Fifth Pig/)
    expect(list[0].next).toMatch(/^Next time on The Fifth Pig/)
    expect(sagaById('fifthpig')).toMatchObject({ isNew: true })
    expect(SAGA_LOOK.fifthpig).toBeTruthy()
  })

  it('is set in Adelaide, at a place no other story uses', () => {
    for (const m of list) {
      expect(m.place.lat).toBeCloseTo(-34.92, 1)
      expect(m.place.lng).toBeCloseTo(138.60, 1)
      expect(MISSIONS.filter((x) => x.place?.name === m.place.name)).toHaveLength(1)
    }
  })

  it('is full of trivia, every reply names the answer, and labels fit', () => {
    for (const m of list) {
      const qs = m.beats.filter((b) => b.kind === 'quiz')
      expect(qs.length, m.id).toBeGreaterThanOrEqual(4)
      for (const q of qs) {
        expect(q.options).toHaveLength(3)
        for (const o of q.options) expect(o.label.length, o.label).toBeLessThanOrEqual(28)
        const label = q.options.find((o) => o.key === q.answer).label.toLowerCase()
        expect(q.right.text.toLowerCase()).toContain(label)
        expect(q.wrong.text.toLowerCase()).toContain(label)
      }
    }
  })

  it('sends the choice to exactly one surge per branch, and uses real speakers and sounds', () => {
    for (const m of list) {
      const c = m.beats.find((b) => b.kind === 'choice')
      for (const o of c.options) expect(o.label.length).toBeLessThanOrEqual(28)
      const flag = c.options[0].flag
      expect(m.beats.filter((b) => b.kind === 'surge' && b.if === flag)).toHaveLength(1)
      expect(m.beats.filter((b) => b.kind === 'surge' && b.unless === flag)).toHaveLength(1)
      expect(m.beats.filter((b) => b.kind === 'surge').length).toBeGreaterThanOrEqual(3)
      expect(m.beats.some((b) => b.spatial), m.id).toBe(true)
      for (const b of m.beats) {
        if (b.who) expect(CAST[b.who], `${m.id} ${b.who}`).toBeTruthy()
        if (b.fx) expect(canSting(b.fx), `${m.id} ${b.fx}`).toBeTruthy()
        if (b.scene) expect(SCENES[b.scene], `${m.id} ${b.scene}`).toBeTruthy()
        if (b.spatial) expect(SPATIAL[b.spatial], `${m.id} ${b.spatial}`).toBeTruthy()
      }
      expect(coverSvg(m)).toContain('<svg')
    }
  })

  it('keeps every line short, with no dashes and none of the banned words', () => {
    const banned = /\b(kill|blood|dead|die|scary|lazy|failed|failure|pathetic|should have|disappoint|zombie|weak)\b/i
    const texts = []
    for (const m of list) {
      for (const k of ['blurb', 'previously', 'next']) if (m[k]) texts.push(m[k])
      texts.push(m.loop.text, m.early.text)
      for (const b of m.beats) {
        for (const v of [b.say, b.right, b.wrong, b.timeout, b.success, b.okay, b.half, b.easyNudge]) if (v) texts.push(typeof v === 'string' ? v : v.text)
        for (const o of b.options || []) { texts.push(o.label); if (o.say) texts.push(o.say.text) }
      }
    }
    for (const t of texts) {
      expect(t.length, t).toBeLessThanOrEqual(180)
      expect(t, t).not.toMatch(banned)
      expect(t, t).not.toMatch(/[–—]|--/)
    }
  })
})
