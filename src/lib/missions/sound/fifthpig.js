// The Fifth Pig (missions/series/fifthpig.js): Adelaide at sunrise. Rundle
// Mall before the shops open, the Spheres, King William Street or the
// Festival Centre, the river and the Popeye jetty, and the old rotunda in
// Elder Park.
export const SHEET = {
  series: 'fifthpig',
  scenes: {
    'fifthpig-mall': { prompt: 'A city shopping mall at sunrise before the shops open: a street sweeper machine humming far off, a roller door rattling up, pigeons cooing, a few early footsteps on wet pavers, sparrows chirping, no music, no voices', synth: ['crowd', 'hush'], spots: [['bird', 0.06], ['clink', 0.04]], around: [['fifthpig-sweeper', 0.008]] },
    'fifthpig-spheres': { prompt: 'The middle of a quiet city mall in the early morning: a busker tuning a violin softly, a coffee cart grinder starting up, pigeons flapping, distant buses, footsteps echoing, no music, no voices', synth: ['crowd', 'traffic'], spots: [['bird', 0.05], ['clink', 0.06]], around: [['chatter', 0.008]] },
    'fifthpig-street': { prompt: 'A wide city street in Adelaide in the early morning: a tram humming and dinging its bell, buses sighing at a stop, a pedestrian crossing beeping, sparrows, no music, no voices', synth: ['traffic', 'wind'], spots: [['bird', 0.04]], around: [['fifthpig-tram', 0.01]] },
    'fifthpig-river': { prompt: 'A slow city river lake in the early morning: still water lapping on a stone edge, black swans honking softly, rowing oars dipping far off, wind in big river red gums, magpies warbling, no music, no voices', synth: ['lapping', 'wind'], spots: [['bird', 0.06]], around: [['magpie', 0.012], ['fifthpig-swans', 0.008]] },
    'fifthpig-jetty': { prompt: 'A small timber jetty on a city river: a little motor launch idling and bumping the pylons, ropes creaking, water slapping, ducks quacking, no music, no voices', synth: ['lapping', 'hush'], spots: [['halyard', 0.05], ['bird', 0.04]], around: [['boat', 0.008]] },
    'fifthpig-park': { prompt: 'A big grassy riverside park in a city in the morning: sprinklers ticking, magpies carolling, lorikeets in the trees, a cyclist bell, the city humming beyond, no music, no voices', synth: ['wind', 'insects'], spots: [['bird', 0.07], ['lorikeet', 0.04]], around: [['magpie', 0.01]] },
  },
  passing: {
    'fifthpig-sweeper': { prompt: 'A small street sweeper machine passing slowly on pavers, brushes whirring and scrubbing, engine humming, fading away', seconds: 5, synth: 'car', path: 'back' },
    'fifthpig-tram': { prompt: 'A modern city tram gliding past with an electric hum and a soft double ding of its bell, wheels clicking on the rails, fading', seconds: 5, synth: 'car', path: 'pass' },
    'fifthpig-swans': { prompt: 'Two black swans flying low over a river, wings whistling and creaking, one soft bugling honk, fading away', seconds: 4, synth: 'bird', path: 'water' },
  },
  cues: {
    'fifthpig-tag': { prompt: 'A small cardboard luggage tag on a string being flipped over in the fingers, a soft papery flick', seconds: 2, sting: 'click' },
    'fifthpig-violin': { prompt: 'A violin being tuned in the open air, a few bowed open strings and a cheerful little plucked flourish', seconds: 3, sting: 'chime' },
    'fifthpig-launch': { prompt: 'A small old river launch engine starting with a cough and settling into a steady putter, water churning softly', seconds: 4, sting: 'horn' },
    'fifthpig-map': { prompt: 'A tiny folded paper map being opened carefully, crisp little paper creases unfolding', seconds: 2, sting: 'click' },
    'fifthpig-wool': { prompt: 'Soft red wool being untied from iron railings, a gentle tug and a soft rustle', seconds: 2, sting: 'creak' },
  },
  episodes: {
    'fifthpig-dayout': {
      0: { scene: 'fifthpig-mall' },
      3: { fx: 'fifthpig-tag' },
      6: { fx: 'whoosh' },
      7: { scene: 'fifthpig-spheres' },
      9: { fx: 'fifthpig-violin' },
      13: { fx: 'whoosh' },
      14: { fx: 'whoosh' },
      15: { scene: 'fifthpig-street' },
      16: { scene: 'fifthpig-park', spatial: 'magpie' },
      17: { scene: 'fifthpig-river', spatial: 'fifthpig-swans' },
      19: { scene: 'fifthpig-jetty', fx: 'fifthpig-launch' },
      22: { scene: 'fifthpig-park', fx: 'whoosh' },
      24: { fx: 'fifthpig-wool' },
      25: { fx: 'fifthpig-map' },
      27: { scene: 'fifthpig-river' },
    },
  },
}
