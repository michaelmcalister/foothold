// The Staircase Tide (missions/series/staircase.js): Broome, on the
// Kimberley coast. The old picture garden and its projection booth, the
// streets of Chinatown, the mudflats of Roebuck Bay at low tide, and the
// Saturday markets on the lawn of the Cable House.
export const SHEET = {
  series: 'staircase',
  scenes: {
    'staircase-garden': { prompt: 'An empty open air picture garden in a tropical town on a hot morning: rows of canvas seats creaking in a warm breeze, palm fronds rattling, a broom sweeping on concrete, cicadas buzzing, no music, no voices', synth: ['wind', 'cicadas'], spots: [['bird', 0.05]] },
    'staircase-booth': { prompt: 'Inside a small old cinema projection booth: an old projector fan whirring, reels and tins being shifted on a metal shelf, a ceiling fan ticking, a corrugated iron roof creaking in the heat, no music, no voices', synth: ['room', 'machine'], spots: [['tick', 0.3], ['clink', 0.06]] },
    'staircase-chinatown': { prompt: 'A small tropical town main street in the morning: a ute idling, shop doors with bells opening, people chatting under verandahs with no clear words, a bicycle ticking past, cicadas in the heat, no music', synth: ['traffic', 'crowd'], spots: [['clink', 0.05], ['bird', 0.04]] },
    'staircase-bay': { prompt: 'A wide tropical bay at low tide: mudflats ticking and popping, a faint far off line of small waves, mangroves rustling, shorebirds peeping in the distance, hot still air, no music, no voices', synth: ['lapping', 'insects'], spots: [['bird', 0.08]] },
    'staircase-market': { prompt: 'A small Saturday community market on a shady lawn in a tropical town: stallholders chatting with no clear words, a coffee machine hissing, paper bags rustling, a fan whirring, kids laughing, no music', synth: ['crowd', 'wind'], spots: [['clink', 0.08], ['bird', 0.04]], around: [['kids', 0.01]] },
    'staircase-shade': { prompt: 'Under big shady trees on a hot tropical afternoon: cicadas rising and falling, a sprinkler ticking on a lawn, a gentle warm breeze, a kite bird whistling high above, no music, no voices', synth: ['cicadas', 'hush'], spots: [['bird', 0.05]] },
  },
  passing: {
    'staircase-jet': { prompt: 'A passenger jet coming in low to land right overhead, a huge rising roar, the engines whining as it passes, then rumbling away', seconds: 8, synth: 'helicopter', path: 'over' },
    'staircase-prop': { prompt: 'A small propeller plane droning slowly out over a bay, the engine note fading into the distance', seconds: 6, synth: 'helicopter', path: 'far' },
    'staircase-kites': { prompt: 'Two black kites circling overhead, whistling thin quavering calls to each other, then drifting off', seconds: 4, synth: 'bird', path: 'over' },
    'staircase-bike': { prompt: 'A bicycle rolling past on a footpath, the chain ticking and the bell ringing twice, fading', seconds: 3, synth: 'car', path: 'pass' },
  },
  cues: {
    'staircase-tin': { prompt: 'The tight lid of an old round metal film tin being prised open, a scrape and a hollow pop, then paper rustling inside', seconds: 3, sting: 'creak' },
    'staircase-projector': { prompt: 'An old film projector clattering to life for a few seconds, the shutter flickering and the motor whirring, then clicking off', seconds: 4, sting: 'click' },
    'staircase-morse': { prompt: 'A brass telegraph key tapping out a short Morse code message, crisp dots and dashes', seconds: 4, sting: 'beeps' },
    'staircase-cheer': { prompt: 'An outdoor cinema crowd cheering and clapping as a plane roars overhead, laughing', seconds: 4, sting: 'cheer' },
    'staircase-fish': { prompt: 'A small fish flapping and splashing in a metal bucket of water, then going still', seconds: 3, sting: 'splash' },
    'staircase-phone': { prompt: 'A mobile phone ringing twice, then a click as it is answered', seconds: 3, sting: 'beeps' },
    'staircase-buttons': { prompt: 'An old tin of buttons being shaken and opened, many small buttons rattling and clicking', seconds: 3, sting: 'click' },
    'staircase-ticket': { prompt: 'Two halves of an old paper ticket slid together on a table, a soft papery whisper, then a happy little gasp', seconds: 2, sting: 'found' },
  },
  episodes: {
    'staircase-picturegarden': {
      0: { scene: 'staircase-garden' },
      2: { spatial: 'staircase-kites' },
      3: { scene: 'staircase-booth', fx: 'staircase-tin' },
      5: { fx: 'staircase-projector' },
      6: { fx: 'staircase-phone' },
      7: { scene: 'staircase-chinatown', fx: 'whoosh' },
      8: { scene: 'staircase-garden', fx: 'staircase-fish' },
      10: { spatial: 'staircase-jet' },
      11: { fx: 'staircase-cheer' },
      13: { fx: 'staircase-morse' },
      17: { scene: 'staircase-chinatown', fx: 'whoosh' },
      18: { scene: 'staircase-bay', fx: 'whoosh' },
      19: { spatial: 'staircase-bike' },
      23: { scene: 'staircase-market' },
      25: { fx: 'staircase-buttons' },
      27: { fx: 'staircase-ticket' },
      30: { scene: 'staircase-shade', spatial: 'staircase-prop' },
    },
  },
}
