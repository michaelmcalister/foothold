// Tests for The Staircase Tide (missions/series/staircase.js), the Broome
// series written one episode at a time: chained in order, recapped and
// teased, set in real places, full of trivia whose replies name the answer,
// one choice per episode sending each branch to its own surge, speakers and
// sounds that exist, and a cover.
import { describe, it, expect } from 'vitest'
import { MISSIONS, CHAINS, sagaById, unlockedBy } from '../src/lib/missions/scripts.js'
import { CAST } from '../src/lib/missions/cast.js'
import { SCENES, canSting } from '../src/lib/audio/soundscape.js'
import { SPATIAL } from '../src/lib/audio/spatial.js'
import { coverSvg, SAGA_LOOK } from '../src/lib/missions/covers.js'
import { placeOf } from '../src/lib/missions/places.js'

const list = MISSIONS.filter((m) => m.saga === 'staircase')

describe('The Staircase Tide', () => {
  it('starts in the Broome picture garden, chained in order, each recapped and teased', () => {
    expect(list.length).toBeGreaterThanOrEqual(1)
    expect(list[0].id).toBe('staircase-picturegarden')
    expect(CHAINS.staircase).toEqual(list.map((m) => m.id))
    expect(unlockedBy(list[0].id)).toBe(null)
    for (let i = 1; i < list.length; i++) expect(unlockedBy(list[i].id).id).toBe(list[i - 1].id)
    list.forEach((m, i) => expect(m.episode).toBe(i + 1))
    for (const m of list.slice(1)) expect(m.previously, m.id).toMatch(/^Previously on The Staircase Tide/)
    for (const m of list) if (m.next) expect(m.next, m.id).toMatch(/^Next time on The Staircase Tide/)
    expect(list[0].next).toBeTruthy()
    expect(placeOf(list[0]).name).toMatch(/Broome/)
    expect(sagaById('staircase')).toMatchObject({ isNew: true, title: 'The Staircase Tide' })
    expect(SAGA_LOOK.staircase).toBeTruthy()
  })

  it('is full of trivia, every reply names the answer, and labels fit', () => {
    for (const m of list) {
      const qs = m.beats.filter((b) => b.kind === 'quiz')
      expect(qs.length, m.id).toBeGreaterThanOrEqual(4)
      expect(qs.length, m.id).toBeLessThanOrEqual(6)
      for (const q of qs) {
        expect(q.options).toHaveLength(3)
        for (const o of q.options) expect(o.label.length, o.label).toBeLessThanOrEqual(28)
        const label = q.options.find((o) => o.key === q.answer).label.toLowerCase()
        expect(q.right.text.toLowerCase()).toContain(label)
        expect(q.wrong.text.toLowerCase()).toContain(label)
      }
    }
  })

  it('sends each choice to exactly one surge, and uses real speakers and sounds', () => {
    for (const m of list) {
      const c = m.beats.find((b) => b.kind === 'choice')
      for (const o of c.options) expect(o.label.length).toBeLessThanOrEqual(28)
      expect(m.beats.filter((b) => b.kind === 'surge' && (b.if === c.options[0].flag || b.unless === c.options[0].flag))).toHaveLength(2)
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

  it('keeps every line short, kind and free of dashes', () => {
    const banned = /\b(kill|blood|dead|die|scary|lazy|failed|failure|pathetic|should have|disappoint|zombie|weak)\b/i
    for (const m of list) {
      const texts = [m.blurb, m.next, m.previously, m.loop?.text, m.early?.text].filter(Boolean)
      for (const b of m.beats) {
        texts.push(b.say?.text ?? b.say, b.right?.text, b.wrong?.text, b.timeout?.text, b.easyNudge?.text)
        for (const o of b.options || []) texts.push(o.label, o.say?.text)
      }
      for (const t of texts.filter((x) => typeof x === 'string')) {
        expect(t.length, t).toBeLessThanOrEqual(180)
        expect(banned.test(t), t).toBe(false)
        expect(/[–—]|--/.test(t), t).toBe(false)
      }
    }
  })
})
