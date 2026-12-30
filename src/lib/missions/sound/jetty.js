// The Long Jetty (missions/series/jetty.js): Busselton, Western Australia,
// just after sunrise. The grassy foreshore by the jetty, the long timber
// boards out over Geographe Bay, the Underwater Observatory at the very
// end, the sand by the water, and the shelter where the old Ballaarat steam
// engine rests.
export const SHEET = {
  series: 'jetty',
  scenes: {
    'jetty-foreshore': { prompt: 'A grassy seaside foreshore in a small coastal town just after sunrise: gentle waves on a calm bay, sprinklers ticking on the lawn, magpies warbling, a coffee van opening its hatch far off, no music, no voices', synth: ['lapping', 'wind'], spots: [['bird', 0.06], ['tick', 0.05]], around: [['magpie', 0.008]] },
    'jetty-boards': { prompt: 'Running out along a very long old timber jetty over a calm bay: hollow boards thumping underfoot, small waves slapping the piles below, a fishing reel clicking, gulls calling, a steady sea breeze, no music, no voices', synth: ['lapping', 'wind'], spots: [['gull', 0.06], ['halyard', 0.04]], around: [['jetty-gulls', 0.01]] },
    'jetty-end': { prompt: 'The far end of a long timber jetty out at sea: open water all around, a stronger wind, a steel door and stairs leading down into an underwater observatory, water sloshing deep below, a tern diving, no music, no voices', synth: ['gusts', 'lapping'], spots: [['gull', 0.04], ['clink', 0.03]] },
    'jetty-beach': { prompt: 'A calm sandy bay beach in the early morning: tiny waves fizzing on the sand, a pelican flapping low over the water, oystercatchers piping, a dog splashing far away, no music, no voices', synth: ['lapping', 'hush'], spots: [['bird', 0.05], ['dog', 0.02]], around: [['jetty-pelican', 0.01]] },
    'jetty-engine': { prompt: 'Under an open shelter beside an old steam engine on a seaside lawn: a cloth polishing brass, old iron ticking as it warms in the sun, wind chimes nearby, a car passing slowly on the road, gulls, no music, no voices', synth: ['wind', 'traffic'], spots: [['clink', 0.05], ['gull', 0.03]] },
  },
  passing: {
    'jetty-train': { prompt: 'A small electric tourist train rolling past along a narrow track on a timber jetty, a little bell ringing twice, wheels clicking over the joins, fading away out to sea', seconds: 6, synth: 'car', path: 'pass' },
    'jetty-gulls': { prompt: 'Silver gulls flying past a jetty squabbling and calling, fading over the water', seconds: 4, synth: 'bird', path: 'over' },
    'jetty-pelican': { prompt: 'A big pelican gliding low over a calm bay, a few slow heavy wing beats, then its feet skiing onto the water', seconds: 4, synth: 'bird', path: 'water' },
  },
  cues: {
    'jetty-bottle': { prompt: 'A small glass bottle lifted from a metal rail, a soft clink, then a cork squeaking and popping out', seconds: 2, sting: 'click' },
    'jetty-envelope': { prompt: 'An old paper envelope being opened, the flap tearing softly, a stiff photo sliding out', seconds: 2, sting: 'click' },
    'jetty-bell': { prompt: 'A small brass train bell ringing twice, bright and clear, on a windy jetty', seconds: 2, sting: 'bellring' },
  },
  episodes: {
    'jetty-bottle': {
      0: { scene: 'jetty-foreshore' },
      3: { fx: 'jetty-bottle' },
      5: { scene: 'jetty-boards' },
      9: { fx: 'jetty-bell' },
      11: { scene: 'jetty-end', fx: 'jetty-bottle' },
      15: { scene: 'jetty-boards' },
      20: { scene: 'jetty-foreshore' },
      21: { scene: 'jetty-beach', spatial: 'jetty-pelican' },
      22: { scene: 'jetty-engine' },
      24: { fx: 'jetty-envelope' },
      28: { scene: 'jetty-foreshore' },
    },
  },
}
