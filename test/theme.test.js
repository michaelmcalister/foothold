// A series can bring a recorded music bed (LIBRARY.theme) that plays quietly
// under the story in place of the synthesised score (audio/soundscape.js).
import { describe, it, expect } from 'vitest'
import { THEME_TRACK, CHASE_TRACK, TRACKS } from '../src/lib/audio/library.js'

describe('series music', () => {
  it('The Maheno Postcard has its own theme and chase, both with prompts', () => {
    expect(THEME_TRACK.maheno).toBe('maheno-theme')
    expect(CHASE_TRACK.maheno).toBe('maheno-chase')
    for (const id of ['maheno-theme', 'maheno-chase']) expect(TRACKS[id].prompt).toMatch(/No vocals\.$/)
  })
  it('every theme is a track with a prompt', () => {
    for (const id of Object.values(THEME_TRACK)) expect(TRACKS[id]?.prompt?.length).toBeGreaterThan(40)
  })
})
