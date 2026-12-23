// The Gorge Light: a mystery series in Cataract Gorge, Launceston, Tasmania,
// on Letteremairrener Country.
// Episode 1, Three Blinks: for three nights a small light has blinked from
// far up the gorge at nine o'clock, three blinks, a gap, three blinks. Nell,
// who opens the kiosk at the First Basin, talks the runner up the gorge by
// radio: over King's Bridge, along the Cataract Walk to the Cliff Grounds,
// where Bev the volunteer gardener has found a little brass tag stamped
// D R 1895 on the rotunda step (a peacock found it first). Over the
// Alexandra Suspension Bridge to the Basin, where Ollie runs the chairlift,
// and on towards Duck Reach, the old powerhouse that first lit the town. A
// second tag waits on the lookout rail, stamped 1929. Who is signalling,
// and why, is for later episodes (it will be warm). Nobody is hurt, nothing
// is taken or damaged, the runner stays on the public tracks, and the
// peacocks and wallabies are watched from a distance.
//
// Pure data, laid out with compose.js. Sounds: missions/sound/gorge.js.
//
// Facts checked (web search, December 2026):
//   - kanamaluka is the palawa kani name for the Tamar estuary, dual named;
//     the Letteremairrener people are the traditional owners of the country
//     there (Tasmanian Government, Tamar Estuary Management Taskforce,
//     "About the estuary", stategrowth.tas.gov.au)
//   - the Gorge was likely first crossed by people about 40,000 years ago,
//     and has spiritual significance for many Aboriginal people; peacocks
//     and wallabies live in the reserve (City of Launceston, Cataract Gorge
//     brochure, launceston.tas.gov.au)
//   - King's Bridge opened in 1864; its main span, 190 feet (57.9 m), was
//     made by Charles de Bergue in Manchester, England, and shipped out for
//     assembly; a second, near identical span was added in 1904, made
//     locally (King's Bridge (Launceston), Wikipedia)
//   - the Launceston City and Suburbs Improvement Association began cutting
//     the path in January 1890; it took three years to reach the cliff
//     grounds; in 1893 a "deep and muddy swamp" was dug out there, and the
//     band rotunda followed (The Examiner, "How Launceston tourism icon
//     Cataract Gorge sprung from a swamp", via inkl.com)
//   - the Cliff Grounds are a Victorian garden with ferns, exotic plants and
//     peacocks; the chairlift was built in 1972, longest span 308 m, and is
//     described as the longest single span chairlift in the world (Cataract
//     Gorge, Wikipedia); the brochure says riders travel 300 m across the
//     First Basin
//   - the Alexandra Suspension Bridge opened on 29 November 1904, designed
//     by St John David and built by the Salisbury Foundry; destroyed by the
//     1929 floods, rebuilt in 1934 and again in 2004 (City of Launceston,
//     Alexandra Suspension Bridge Restoration)
//   - Duck Reach Power Station was built by the Launceston Town Council to
//     replace gas street lights, trial run on 10 December 1895, officially
//     switched on 1 February 1896; the first publicly owned hydroelectric
//     station in the Southern Hemisphere; flooded in 1929, rebuilt 1932,
//     ran until 1955, now an interpretation centre (Duck Reach Power
//     Station, Wikipedia; City of Launceston, Cataract Gorge Reserve, Duck
//     Reach)
//
// Real people are only mentioned, never voiced. Nell, Bev, Ollie and the
// signaller are made up.
import { line, say, quiz, dash, steady, choice, compose } from './compose.js'

const RESULTS = {
  success: line('gz-nell', '[excited] Lit up like Launceston in 1895! Ease right back now.'),
  okay: line('gz-nell', 'You got there, and that is what counts. Ease right back now.'),
  half: line('gz-nell', 'Halfway! Keep it going!'),
}
const EASY = line('gz-nell', 'Easy now. The gorge has been here a very long time. It will wait for you.')
const base = { saga: 'gorge', guide: 'gz-nell', results: RESULTS, easy: EASY, difficulty: 'Steady effort' }

export const SAGA = {
  id: 'gorge',
  title: 'The Gorge Light',
  blurb: 'Every night at nine, a light blinks far up Cataract Gorge. Three blinks, a gap, three more. A brass tag, a peacock, and a trail up the gorge in Launceston.',
  note: 'Real Launceston places and true history. Nell, Bev, Ollie and everyone with lines are made up. Stay on the tracks, and watch the wildlife from a distance.',
  narrator: 'gorge-narrator',
  score: 'locals',
  isNew: true,
}

export const EPISODES = [
  compose({
    ...base,
    id: 'gorge-blinks',
    episode: 1,
    next: 'Next time on The Gorge Light: nine o’clock at the First Basin, three blinks from Duck Reach, and what the 1929 tag is trying to say.',
    title: 'Three Blinks',
    blurb: 'For three nights, a light has blinked far up Cataract Gorge at nine. Nell from the Basin kiosk needs a runner to follow it up the gorge.',
    place: { name: 'Cataract Gorge, Launceston', lat: -41.4461, lng: 147.1194 },
    loop: line('gz-nell', 'A loop! Up the gorge and back down. Like the river, only the other way first.'),
    early: line('gz-nell', 'Stop there, no worries. The light will blink again tonight.'),
    open: { scene: 'bush', chapter: 'King’s Bridge', text: 'Launceston, just after dawn. Mist on the river, and the old iron King’s Bridge across the mouth of Cataract Gorge. Start with an easy walk or jog.' },
    steps: [
      say(null, 'This is Letteremairrener Country. The river below runs out to kanamaluka, the Tamar. People have crossed this gorge for tens of thousands of years.'),
      say('gz-nell', '[excited] Morning, Runner! Nell here, in your earbuds. I open the kiosk at the First Basin. And for three nights now, a light has blinked up the gorge.'),
      say('gz-nell', '[curious] Three blinks, a gap, three blinks. Always at nine. Always from way upstream, past the Basin. Ollie on the chairlift saw it too.'),
      quiz('gz-nell', 'Warm up. The iron span of King’s Bridge was made where, then shipped out?', ['Manchester, England', 'Hobart', 'Sydney'], 'It opened here in 1864. A second span, made in Launceston, joined it in 1904.'),
      dash(30, 'Onto the Cataract Walk! Pick it up for 30 seconds along the cliffs!', { chapter: 'Cataract Walk', fx: 'whoosh' }),
      say(null, 'The path clings to the cliff above the river, cut into the rock by hand. Below, the water churns brown and white. Keep the rail on your side.', { spatial: 'kookaburra' }),
      quiz('gz-nell', 'Locals started cutting this walk in 1890. How long did it take to reach the Cliff Grounds?', ['Three years', 'Three weeks', 'Thirty years'], 'They dug and they blasted, and in 1893 they cleared a muddy swamp to make the gardens.'),
      say('gz-bev', 'Morning, love. Bev. I weed the ferns at the Cliff Grounds. Nell rang ahead. You are after the light? Then you will want this. It was on the rotunda step.', { chapter: 'Cliff Grounds' }),
      say('gz-bev', '[curious] A little brass tag on a loop of string. Stamped on it: D R, 1895. A peacock found it before I did. He was not keen to hand it over.'),
      quiz('gz-bev', 'Which bird struts round the Cliff Grounds like it owns the place?', ['Peacocks', 'Penguins', 'Pelicans'], 'Watch them from a distance. They have the run of the lawns, and they know it.'),
      say(null, 'Over the Alexandra Suspension Bridge. It opened in 1904, and it sways a little underfoot. The Basin opens up below, dark and still.', { chapter: 'The Basin' }),
      say('gz-ollie', 'G’day! Ollie. I run the chairlift. Nell says you have a tag? [laughs] Here is my bit. I took a photo of the light last night. Look where it sits.'),
      choice('gz-nell', 'way', 'Ollie’s photo points upstream. Along the Basin path, or up to the lookout for a better view?',
        { label: 'Along the Basin path', line: 'The Basin path! Nice and flat.', dash: 'Along the Basin path! Pick it up for 30 seconds!', after: 'Along the Basin path, the water lies still and black. A wallaby watches from the bush, ears up. You give it plenty of room.' },
        { label: 'Up to the lookout', line: 'The lookout! Best view in town.', dash: 'Up to the lookout! Pick it up for 30 seconds!', after: 'Up at the lookout, the whole Basin opens below you. Empty chairs swing on the cable, slow and silent, right across the water.' },
        'The Basin path, then. Go!'),
      steady('Settle into an easy pace while Nell looks at the tag again.', { chapter: 'Upstream' }),
      quiz('gz-ollie', 'My chairlift opened in 1972. About how long is its longest span?', ['About 300 metres', 'About 30 metres', 'About 3 kilometres'], 'Right across the First Basin. People say it is the longest single span chairlift in the world.'),
      say('gz-nell', '[whispers] D R, 1895. Runner, I know that. Duck Reach. The old power station up the gorge. It was switched on in 1895, to light the town.'),
      quiz('gz-nell', 'The Duck Reach power station was built to replace which kind of street light?', ['Gas lamps', 'Candle lanterns', 'Oil lamps'], 'The town council built it. The first publicly owned hydro station in the Southern Hemisphere.'),
      dash(45, 'Upstream, towards Duck Reach! Pick it up for 45 seconds on the track!', { chapter: 'Duck Reach track' }),
      say(null, 'Round a bend, far up the gorge, there it is. An old stone powerhouse by the rapids. And tied to the lookout rail above it, a second brass tag.', { fx: 'found' }),
      say('gz-nell', '[curious] Same string. Same brass. But this one says 1929. Runner, that is the year of the big flood. Somebody is telling us a story.'),
      say('gz-ollie', '[laughs] A blinking light, two brass tags and a peacock detective. Best shift I have had in years. Kettle is on at the Basin, you two.'),
      steady('Cool down with an easy jog or a walk back down the gorge as the kiosk opens.', { chapter: 'Morning' }),
      quiz('gz-bev', 'Last one, from the ferns. Which river runs through Cataract Gorge?', ['The South Esk', 'The Derwent', 'The Murray'], 'It tumbles down the gorge, under King’s Bridge, and out into the Tamar.'),
    ],
    finale: 'Three Blinks is done. Two brass tags, one old powerhouse, and a light that blinks at nine. Who is signalling? Thanks, Runner.',
  }),
]

export const CHAIN = ['gorge-blinks']

export const CAST = {
  'gorge-narrator': { name: 'Narrator', voiceId: 'oKDz3nEzNfwKIVvUwPs0', pitch: 0.9, rate: 0.98 }, // Peter Michael
  'gz-nell': { name: 'Nell', voiceId: 'b8gbDO0ybjX1VA89pBdX', pitch: 1.0, rate: 1.02, radio: true }, // Ruby, in your earbuds
  'gz-bev': { name: 'Bev', voiceId: '8WaMCGQzWsKvf7sGPqjE', pitch: 0.98, rate: 0.97 }, // Julieanne, the gardener
  'gz-ollie': { name: 'Ollie', voiceId: 'YLbQE9U7P1K6rBNJWNSv', pitch: 1.0, rate: 1.0 }, // Jimbo, the chairlift
}

export const LOOK = { accent: '#E8B04A', deep: '#0E1A22', tag: 'Gorge mystery' }

export const LIBRARY = { ambience: {}, sfx: {} }
