// The Gorge Light (missions/series/gorge.js): Cataract Gorge, Launceston,
// at dawn. King's Bridge over the river mouth, the Cataract Walk on the
// cliffs, the fern garden and peacocks of the Cliff Grounds, the Alexandra
// Suspension Bridge and the still First Basin under the chairlift, and the
// bush track upstream to the old Duck Reach powerhouse.
export const SHEET = {
  series: 'gorge',
  scenes: {
    'gorge-bridge': { prompt: 'Early morning at the mouth of a rocky river gorge beside a small city: river water rushing under an old iron bridge, a car crossing the bridge deck far off, sparrows and wattlebirds, cool air, no music, no voices', synth: ['river', 'traffic'], spots: [['bird', 0.05]], around: [['car', 0.006]] },
    'gorge-cliffwalk': { prompt: 'A narrow walking path cut into cliffs high above a fast river in a gorge: water churning and rumbling below, wind along the rock face, small birds flitting in the bush, footsteps on gravel, no music, no voices', synth: ['river', 'wind'], spots: [['bird', 0.06]], around: [['kookaburra', 0.008]] },
    'gorge-cliffgrounds': { prompt: 'A Victorian fern garden at the bottom of a gorge in the early morning: a trickle of water among tree ferns, a peacock calling far off, wind high in tall exotic trees, wrens chattering, a river murmuring nearby, no music, no voices', synth: ['river', 'insects'], spots: [['bird', 0.07]], around: [['gorge-peacock', 0.01]] },
    'gorge-basin': { prompt: 'A wide still basin of water in a rocky gorge at dawn: gentle lapping on rocks, a chairlift cable creaking and its empty chairs rolling softly over a pulley, currawongs calling across the cliffs, no music, no voices', synth: ['lapping', 'wind'], spots: [['bird', 0.06]], around: [['gorge-chair', 0.01]] },
    'gorge-track': { prompt: 'A bush walking track upstream in a deep river gorge: rapids rushing over boulders below, wind in eucalyptus, a pademelon thumping away through dry leaves, small birds, no music, no voices', synth: ['river', 'gusts'], spots: [['bird', 0.05]], around: [['kookaburra', 0.006]] },
  },
  passing: {
    'gorge-peacock': { prompt: 'A peacock calling loudly twice, a high wailing honk, then the rustle of its long tail feathers as it walks off across a lawn', seconds: 4, synth: 'bird', path: 'trees' },
    'gorge-chair': { prompt: 'An empty chairlift chair rolling over a pulley tower overhead, a soft clunk and a rattle on the cable, then fading away across the water', seconds: 4, synth: 'car', path: 'over' },
  },
  cues: {
    'gorge-tag': { prompt: 'A small brass tag on a loop of string, turned over in the fingers, two soft metallic clinks', seconds: 2, sting: 'click' },
    'gorge-sway': { prompt: 'An old steel suspension bridge swaying gently underfoot, cables creaking and timber boards knocking softly, water far below', seconds: 3, sting: 'creak' },
    'gorge-blink': { prompt: 'A distant old lamp switch clicking three times, a short pause, then three more clicks, with a faint electric hum', seconds: 4, sting: 'click' },
    'gorge-photo': { prompt: 'A phone camera shutter click, then a thumb swiping across a phone screen to the next photo', seconds: 2, sting: 'click' },
  },
  episodes: {
    'gorge-blinks': {
      0: { scene: 'gorge-bridge' },
      3: { fx: 'gorge-blink' },
      5: { scene: 'gorge-cliffwalk' },
      8: { scene: 'gorge-cliffgrounds', spatial: 'gorge-peacock' },
      9: { fx: 'gorge-tag' },
      11: { fx: 'gorge-sway' },
      12: { scene: 'gorge-basin', fx: 'gorge-photo' },
      16: { spatial: 'gorge-chair' },
      17: { spatial: 'gorge-chair' },
      22: { scene: 'gorge-track', fx: 'whoosh' },
      24: { fx: 'gorge-tag' },
      26: { scene: 'gorge-basin' },
    },
  },
}
