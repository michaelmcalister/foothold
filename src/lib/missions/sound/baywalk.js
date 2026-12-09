// The Baywalk Mystery (missions/series/baywalk.js): the Geelong waterfront.
// Corio Bay at dawn, the carousel pavilion and its steam engine, Steampacket
// Quay, the gardens above the bay, and the Eastern Beach promenade with its
// art deco steps and timber boardwalk.
export const SHEET = {
  series: 'baywalk',
  scenes: {
    'baywalk-dawn': { prompt: 'A calm city bay at dawn in Geelong, Victoria: tiny waves lapping on a sea wall, halyards tinkling on moored yachts, gulls calling, a light breeze, a jogger passing far off, no music, no voices', synth: ['lapping', 'wind'], spots: [['gull', 0.06], ['halyard', 0.05]], around: [['baywalk-gulls', 0.008]] },
    'baywalk-carousel': { prompt: 'Inside a glass pavilion around an old wooden carousel before opening: a small steam engine hissing and ticking as it warms up, wooden boards creaking, a broom sweeping, faint bay sounds outside, no music, no voices', synth: ['room', 'hush'], spots: [['clink', 0.1]] },
    'baywalk-quay': { prompt: 'A busy waterfront quay in the morning: a ferry engine rumbling at a pier, water churning, ropes creaking on bollards, gulls, people walking past with no clear words, no music', synth: ['lapping', 'gusts'], spots: [['gull', 0.07], ['halyard', 0.04]], around: [['baywalk-ferry', 0.008]] },
    'baywalk-gardens': { prompt: 'A grassy hillside garden above a bay: wind in big old trees, sprinklers ticking, a magpie carolling, lorikeets in a gum tree, the bay faint below, no music, no voices', synth: ['wind', 'insects'], spots: [['bird', 0.07], ['lorikeet', 0.04]], around: [['magpie', 0.01]] },
    'baywalk-promenade': { prompt: 'A timber boardwalk promenade out over a calm bay swimming enclosure: small waves slapping under the boards, footsteps on timber, a breeze, gulls, distant children splashing with no clear words, no music', synth: ['lapping', 'wind'], spots: [['gull', 0.06], ['drip', 0.05]], around: [['baywalk-gulls', 0.008]] },
  },
  passing: {
    'baywalk-ferry': { prompt: 'A passenger ferry pulling away from a pier, a deep diesel engine throbbing, water churning behind it, fading out across a bay', seconds: 6, synth: 'boat', path: 'water' },
    'baywalk-gulls': { prompt: 'Two silver gulls flying past squabbling and calling over a waterfront, fading away', seconds: 4, synth: 'bird', path: 'over' },
  },
  cues: {
    'baywalk-tag': { prompt: 'A small cardboard luggage tag on a string being untied from a wooden bench and flipped over, a soft papery flick', seconds: 2, sting: 'click' },
    'baywalk-radio': { prompt: 'A handheld two way radio clicking on with a short burst of static and a squelch', seconds: 2, sting: 'squelch' },
    'baywalk-steam': { prompt: 'A small old steam engine giving a short cheerful whistle, then a soft hiss of steam', seconds: 3, sting: 'steamwhistle' },
    'baywalk-organ': { prompt: 'Three bright glockenspiel notes from an old fairground band organ, rising, then a quiet pause', seconds: 3, sting: 'chime' },
    'baywalk-paint': { prompt: 'A metal paint tin rattling in the back of a ute, then its lid tapped shut with a soft clunk', seconds: 2, sting: 'click' },
  },
  episodes: {
    'baywalk-spot': {
      0: { scene: 'baywalk-dawn' },
      2: { scene: 'baywalk-carousel' },
      4: { fx: 'baywalk-radio' },
      5: { fx: 'baywalk-tag' },
      6: { fx: 'baywalk-organ' },
      8: { scene: 'baywalk-quay', spatial: 'baywalk-ferry' },
      11: { fx: 'baywalk-steam' },
      13: { scene: 'baywalk-dawn' },
      14: { scene: 'baywalk-gardens' },
      16: { spatial: 'magpie' },
      17: { scene: 'baywalk-promenade' },
      19: { spatial: 'baywalk-gulls' },
      21: { fx: 'baywalk-paint' },
      25: { fx: 'baywalk-tag' },
      27: { scene: 'baywalk-dawn' },
    },
  },
}
