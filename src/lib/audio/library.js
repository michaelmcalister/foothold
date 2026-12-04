// Foothold's recorded sounds: real-sounding ambience for each mission scene
// (seamless 30 second loops) and a set of original instrumental tracks to
// run to. Each one is made once with ElevenLabs by the Foothold server
// (GET /api/audio/:kind/:id, worker/audioLibrary.js), stored in R2, and then
// served to everyone. The prompts describe a feel, never a real song or
// artist: everything here is original. Shared by the app and the worker.

import { SERIES } from '../missions/series/index.js'
import { SHEETS, libraryOf } from '../missions/sound/index.js'

export const AMBIENCE = {
  bush: 'Australian bush on a scorching summer afternoon: loud pulsing cicada chorus, hot dry wind through gum trees, leaves rustling, a distant crow and magpie, no music, no voices',
  smoke: 'Australian bushland on a smoky fire day: strong gusty hot wind, dry leaves skittering, a low distant rumble of a bushfire over the hills, faint cicadas, no music, no voices',
  fire: 'A large bushfire close by: deep roaring flames, crackling and popping branches, strong wind gusts, embers hissing, no music, no voices, no sirens',
  night: 'An Australian country town at night during a blackout: crickets, light warm wind in trees, a far off low rumble, a generator humming in the distance, no music, no voices',
  rain: 'Heavy summer rain on a tin roof and gum trees at dawn, water running in gutters, distant thunder, birds starting to call, no music, no voices',
  city: 'Sydney city centre at night: steady low traffic hum, buses passing, footsteps on pavement, distant harbour ferry engine, a far off siren once, no music, no clear voices',
  street: 'A wet city street at night in light rain: tyres hissing on wet road, cars passing, rain dripping from awnings, distant traffic, no music, no clear voices',
  tower: 'Inside an empty office tower stairwell at night: air conditioning hum, fluorescent light buzz, distant lift machinery, echoing footsteps far below, no music, no voices',
  gala: 'A glamorous rooftop party heard from the next room: murmuring crowd, glasses clinking, muffled string quartet music through a wall, laughter, no clear words',
  showfloor: 'A television game show studio between questions: a calm seated audience murmuring quietly, the odd soft chuckle and cough, air conditioning, no applause, no cheering, no music, no clear words',
  flood: 'A flash flood in a country town during a heavy storm: a swollen creek roaring and churning, torrential rain on tin roofs and trees, water rushing in gutters, rolling thunder, no music, no voices',
  vivid: 'A huge happy crowd on a Sydney harbour foreshore on a winter night during a light festival: murmuring voices and laughter, footsteps, a ferry engine nearby, distant soft electronic thumping from the light show, no clear words',
  festival: 'A busy country town main street during a summer street festival at night: crowds chatting and laughing, a rock and roll band playing a few streets away, cheering, footsteps, no clear words',
  ranges: 'A quiet mountain national park at night in Australia: cool wind through the trees and rocks, crickets, a boobook owl calling far away, a vast still silence, no music, no voices',
  outback: 'Wheat paddocks in country New South Wales on a cold still night: crickets, a light breeze through dry grass and a wire fence, a far off farm dog once, vast quiet open space, no music, no voices',
  dish: 'Beside a giant radio telescope at night in the countryside: deep electrical hum of machinery, slow grinding of huge motors turning, occasional electronic beeps, crickets, no music, no voices',
  swarm: 'A swarm of hundreds of small drones hovering overhead at night: layered high pitched rotor buzzing that swells and fades, a low electronic hum, wind over a field, no music, no voices',
  harbour: 'Sydney Harbour wharf at night: water lapping against wooden pylons, a ferry idling, ropes creaking, gentle wind, gulls far away, no music, no voices',
}

// One-shot sounds that move around you (spatial.js), recorded once each
export const SFX = {
  helicopter: { prompt: 'A helicopter approaching from far away, flying low directly overhead with heavy rotor thumping, then fading into the distance', seconds: 10 },
  'car-pass': { prompt: 'A single car driving past on a suburban street at moderate speed, approaching and passing by, no horn', seconds: 4 },
  'siren-pass': { prompt: 'A fire truck with its siren on driving past quickly and fading away down the road', seconds: 8 },
  magpie: { prompt: 'An Australian magpie carolling its warbling song in a gum tree, close by, clear', seconds: 4 },
  kookaburra: { prompt: 'A single kookaburra laughing call in the bush, loud and close', seconds: 5 },
  kids: { prompt: 'Children laughing and playing on a playground in a park, a little way off, no clear words', seconds: 8 },
  chatter: { prompt: 'Two or three people chatting and laughing as they walk past on a footpath, no clear words', seconds: 5 },
  'drone-swarm': { prompt: 'A swarm of many small buzzing drones flying fast overhead from one side to the other, high rotor whine with doppler, then fading', seconds: 6 },
  meteor: { prompt: 'A meteor streaking across the night sky with a rushing tearing hiss, then a soft distant rumbling boom', seconds: 5 },
  'boat-pass': { prompt: 'A small aluminium boat with an outboard motor speeding past on a harbour at night, engine roaring then fading, water slapping', seconds: 5 },
  boobook: { prompt: 'A southern boobook owl calling its soft two note mopoke call at night in the bush, a few times', seconds: 4 },
  dog: { prompt: 'A small dog barking a few times from behind a backyard fence', seconds: 3 },
}

export const TRACKS = {
  'spy-chase': {
    title: 'Rooftop Pursuit',
    prompt: 'Original instrumental spy thriller chase music. Driving odd meter rhythm in five, staccato low strings, punchy brass stabs, bongos and tight snare, tense and propulsive, about 150 bpm. No vocals.',
    seconds: 90,
  },
  'ember-rising': {
    title: 'Hold the Line',
    prompt: 'Original epic cinematic instrumental for a heroic rescue. Thundering taiko drums, low brass, soaring strings, tension that builds to a triumphant peak, about 130 bpm. No vocals.',
    seconds: 90,
  },
  'signal-pursuit': {
    title: 'Starfall Pursuit',
    prompt: 'Original cinematic sci-fi chase instrumental. Pulsing analogue synth arpeggios, driving electronic drums, deep cinematic brass hits, eerie high strings, urgent and thrilling, about 135 bpm. No vocals.',
    seconds: 90,
  },
  'arena-anthem': {
    title: 'Last Hill Standing',
    prompt: 'Original 1980s arena rock instrumental for a training montage. Driving palm muted electric guitar riff, big gated drums, bright synth stabs, determined and triumphant, about 110 bpm. No vocals.',
    seconds: 150,
  },
  'synth-sprint': {
    title: 'Neon Kilometres',
    prompt: 'Original synthwave running track. Pulsing analogue bass arpeggio, punchy electronic drums, shimmering pads, steady and energetic, about 125 bpm, motivating. No vocals.',
    seconds: 150,
  },
  'surf-rock-run': {
    title: 'Coastal Tempo',
    prompt: 'Original Australian surf rock instrumental. Reverb drenched twangy electric guitar, driving drums and bass, sunny and upbeat, about 160 bpm. No vocals.',
    seconds: 150,
  },
  'big-beat-push': {
    title: 'Second Wind',
    prompt: 'Original big beat electronic instrumental. Chunky breakbeat drums, horn section stabs, funky bass line, high energy and fun, about 130 bpm. No vocals.',
    seconds: 150,
  },
}

/** The tracks for an ordinary run, in a fresh order each time. */
export const RUN_PLAYLIST = ['arena-anthem', 'synth-sprint', 'surf-rock-run', 'big-beat-push', 'spy-chase', 'ember-rising', 'signal-pursuit']

/** The chase music each series brings in when a surge starts. */
export const CHASE_TRACK = { ember: 'ember-rising', heist: 'spy-chase', quiz: 'big-beat-push', signal: 'signal-pursuit' }
/** The music bed a series plays quietly under the story, in place of the synthesised score. */
export const THEME_TRACK = {}

// The newer series bring their own recordings (missions/series)
for (const s of SERIES) {
  Object.assign(AMBIENCE, s.LIBRARY.ambience)
  Object.assign(SFX, s.LIBRARY.sfx)
  Object.assign(TRACKS, s.LIBRARY.tracks)
  if (s.LIBRARY.chase) { CHASE_TRACK[s.SAGA.id] = s.LIBRARY.chase; RUN_PLAYLIST.push(s.LIBRARY.chase) }
  if (s.LIBRARY.theme) { THEME_TRACK[s.SAGA.id] = s.LIBRARY.theme; RUN_PLAYLIST.push(s.LIBRARY.theme) }
}

// and every sound sheet's recordings (the first series have no LIBRARY of their own)
/** Loops shorter than the usual 30 seconds (the sheets' scenes are 20: plenty for a seamless loop, and a third cheaper to make). */
export const LOOP_SECONDS = {}
for (const sh of SHEETS) {
  const add = libraryOf(sh)
  Object.assign(AMBIENCE, add.ambience)
  Object.assign(SFX, add.sfx)
  for (const id of Object.keys(add.ambience)) LOOP_SECONDS[id] = 20
}

export const isAmbience = (id) => Object.prototype.hasOwnProperty.call(AMBIENCE, id)
export const isTrack = (id) => Object.prototype.hasOwnProperty.call(TRACKS, id)
export const isSfx = (id) => Object.prototype.hasOwnProperty.call(SFX, id)

/** A fresh shuffle of a playlist (rand is injectable for tests). */
export function shuffled(list, rand = Math.random) {
  const a = list.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
