// The Fifth Pig: a city mystery in Adelaide (Tarntanya), Kaurna Country.
// Episode 1, A Day Out: at sunrise, Pia, who sweeps Rundle Mall before the
// shops open, finds a fifth pig beside the four bronze ones. A little
// knitted pig in a red scarf, with a luggage tag signed Pip: my sisters are
// hiding around the city. The trail runs past the Mall's Balls, to the
// Popeye boats on the river and the old rotunda in Elder Park, where a third
// knitted pig holds a map with a hill circled. Sal busks in the Mall and
// Theo skippers a Popeye. Who Pip is, and why, is for later episodes (it
// will be warm). Nobody is hurt, nothing is taken or damaged, and the
// runner stays on paths and off the statues.
//
// Pure data, laid out with compose.js. Sounds: missions/sound/fifthpig.js.
//
// Facts checked (web search, December 2026):
//   - A Day Out, four life size bronze pigs by Marguerite Derricourt, won a
//     national competition run by the City of Adelaide and was unveiled in
//     Rundle Mall in 1999. The pigs are Horatio, Oliver, Truffles and
//     Augusta, names picked by a public poll. Truffles sniffs, Oliver
//     stands, Horatio sits; children's hands have worn a shiny patina
//     (City of Adelaide, experienceadelaide.com.au; Rundle Mall, "Pigs turn
//     21", rundlemall.com)
//   - Rundle Mall opened as a pedestrian mall on 1 September 1976, when
//     Premier Don Dunstan's government banned cars from that stretch of
//     Rundle Street; about 10,000 people came (SA Government, "Step back in
//     time: five decades of Rundle Mall", weare.sa.gov.au)
//   - Spheres, by Bert Flugelman, unveiled in Rundle Mall on 5 October 1977:
//     two polished stainless steel spheres, each 2.15 m across, stacked 4 m
//     high, nicknamed the Mall's Balls. Flugelman wanted people to touch it
//     (SA History Hub, sahistoryhub.history.sa.gov.au/things/spheres)
//   - Karrawirra Pari is the Kaurna name for the River Torrens, meaning red
//     gum forest river; the river runs 85 km from Mount Pleasant to West
//     Beach (Green Adelaide, greenadelaide.sa.gov.au)
//   - the first Popeye, a 25 foot wooden boat for up to 20 passengers, was
//     built in 1935 for Gordon Stanley Watts; the Popeyes later ran between
//     Elder Park and the Adelaide Zoo; in 2011 Popeye became South
//     Australia's first State Heritage Icon (Popeye (boat), Wikipedia)
//   - the Elder Park rotunda went up in 1882, its ironwork made at the
//     Saracen Foundry in Glasgow, a gift from Sir Thomas Elder; the park was
//     first called Rotunda Park (Elder Park, Wikipedia)
//   - Colonel William Light's statue was unveiled in Victoria Square on 27
//     November 1906 and moved to Montefiore Hill, Light's Vision, in May
//     1938; he points to the city (SA History Hub, Colonel Light statue).
//     Teased here, for episode 2.
//
// Real people are only mentioned, never voiced. Pia, Sal, Theo, Pip and the
// knitted pigs are made up.
import { line, say, quiz, dash, steady, choice, compose } from './compose.js'

const RESULTS = {
  success: line('fp-pia', '[excited] Whole hog, Runner! Ease right back now.'),
  okay: line('fp-pia', 'You got there, and that is what counts. Ease right back now.'),
  half: line('fp-pia', 'Halfway! Keep it going!'),
}
const EASY = line('fp-pia', 'Easy now. The pigs have been here since 1999. They are not going anywhere.')
const base = { saga: 'fifthpig', guide: 'fp-pia', results: RESULTS, easy: EASY, difficulty: 'Steady effort' }

export const SAGA = {
  id: 'fifthpig',
  title: 'The Fifth Pig',
  blurb: 'Four bronze pigs have stood in Rundle Mall since 1999. This morning there are five. A knitted pig, a luggage tag, and a trail across Adelaide.',
  note: 'Real Adelaide places and true history. Pia, Pip, the knitted pigs and everyone with lines are made up. Stay on the paths, and leave the statues as you find them.',
  narrator: 'fifthpig-narrator',
  score: 'locals',
  isNew: true,
}

export const EPISODES = [
  compose({
    ...base,
    id: 'fifthpig-dayout',
    episode: 1,
    next: 'Next time on The Fifth Pig: up Montefiore Hill, where a bronze colonel points at the city, a statue that moved, and pig number four.',
    title: 'A Day Out',
    blurb: 'At sunrise, Pia finds a knitted pig in a red scarf sitting with the bronze pigs in Rundle Mall. Her tag says: my sisters are hiding around the city.',
    place: { name: 'Rundle Mall, Adelaide', lat: -34.9228, lng: 138.6020 },
    loop: line('fp-pia', 'A loop! Like a pig’s curly tail. Round and back again.'),
    early: line('fp-pia', 'Stop there, no worries. The pigs will keep. They are very patient pigs.'),
    open: { scene: 'city', chapter: 'Rundle Mall', text: 'Adelaide, just after sunrise. The shops in Rundle Mall are shut, the pavers are wet from the sweeper, and four bronze pigs have company. Start with an easy walk or jog.' },
    steps: [
      say(null, 'This is Kaurna Country. Long before the city, the river here was Karrawirra Pari. The name is still on the signs by the water.'),
      say('fp-pia', '[excited] Morning, Runner! Pia here, in your earbuds. I sweep Rundle Mall before the shops open. Five years now. I know every pig by name.'),
      say('fp-pia', '[curious] So why are there five pigs this morning? Next to Horatio sits a little knitted pig in a red scarf. And she has a luggage tag.'),
      quiz('fp-pia', 'Quick one. The four bronze pigs arrived in the Mall in which year?', ['1999', '1976', '2010'], 'The work is called A Day Out, by Marguerite Derricourt. Kids have rubbed the pigs shiny ever since.'),
      say('fp-pia', '[whispers] The tag says: Four pigs had a day out. I am the fifth. My sisters are hiding around the city. Start with the shiny ones. Love, Pip.'),
      dash(30, 'The shiny ones! Pick it up for 30 seconds down the Mall!', { chapter: 'The Spheres' }),
      say(null, 'Two huge steel balls stand stacked in the middle of the Mall, polished like mirrors. You see yourself go past, a bit stretched, and a bit surprised.'),
      quiz('fp-pia', 'The Spheres went up in 1977. About how tall is the stack?', ['About 4 metres', 'About 14 metres', 'About 1 metre'], 'Two steel balls, each a bit over two metres across. Locals call them the Mall’s Balls.'),
      say('fp-sal', 'Morning! Sal. I busk here with my violin. Looking for a knitted pig? Someone tucked a note under my case last night. I thought it was a tip.'),
      say('fp-sal', '[laughs] It says: Well done. Next, go where the boats called Popeye sail. My sister wears a sailor hat. Love, Pip.'),
      quiz('fp-sal', 'Rundle Mall opened to people on foot in 1976. What got banned from the street?', ['Cars', 'Pigeons', 'Busking'], 'From the first of September 1976. About ten thousand people came to walk where the traffic used to be.'),
      choice('fp-pia', 'way', 'To the river! Down King William Street, or the back way past the Festival Centre?',
        { label: 'Down King William Street', line: 'King William Street! Mind the tram.', dash: 'Down King William Street! Pick it up for 30 seconds!', after: 'Down King William Street, a tram hums past and the city clocks tick over. Ahead, the trees open and the river glints between them.' },
        { label: 'Past the Festival Centre', line: 'Festival Centre! The scenic way.', dash: 'Past the Festival Centre! Pick it up for 30 seconds!', after: 'Past the Festival Centre, its pale roof gleams in the early sun. Below it the river glints, and a magpie warbles from a lamp post.' },
        'King William Street, then. Go!'),
      steady('Settle into an easy pace along the river while Pia reads the tag again.', { chapter: 'The river' }),
      quiz('fp-pia', 'In Kaurna, the river is Karrawirra Pari. What does that mean?', ['Red gum forest river', 'Big salty water', 'River of pigs'], 'Look up. Big river red gums still lean out over the water.'),
      say('fp-theo', 'G’day. Theo. I skipper a Popeye. Pia rang ahead. And yes, I have your pig. She was on my life ring at dawn, sailor hat and all.', { spatial: 'boat' }),
      quiz('fp-theo', 'The very first Popeye took people out on the river in which year?', ['1935', '1885', '1975'], 'A little wooden boat for twenty people. In 2011, the Popeye became the state’s first Heritage Icon.'),
      say('fp-theo', '[curious] Her tag says: Nearly there. Find the bandstand that came a very long way by ship. Then look up. Love, Pip.'),
      dash(45, 'To the rotunda in Elder Park! Pick it up for 45 seconds across the grass!', { chapter: 'Elder Park' }),
      quiz('fp-pia', 'The Elder Park rotunda went up in 1882. Where was its ironwork made?', ['Glasgow, in Scotland', 'Adelaide', 'London'], 'At the Saracen Foundry. Sir Thomas Elder gave it to the city, and the park was named after him.'),
      say(null, 'Under the rotunda roof, tied to the iron lace with red wool, hangs a third little pig. This one holds a tiny map, with one hill circled.'),
      say('fp-pia', '[whispers] A map of the city. A hill to the north, and a cross where a man points. Runner, somebody planned this very carefully.'),
      say('fp-theo', '[laughs] Three knitted pigs before breakfast. My grandkids will never believe me. Good luck up the hill, you two.'),
      steady('Cool down with an easy jog or a walk by the water as the city wakes up.', { chapter: 'Morning' }),
      quiz('fp-sal', 'Last one, from the Mall. Which of these is one of the bronze pigs?', ['Horatio', 'Wilbur', 'Snout'], 'Horatio sits, Truffles sniffs, Oliver stands, and Augusta makes four. Pip makes five.'),
    ],
    finale: 'A Day Out is done. Three knitted pigs, a map, and a hill where a man points. Who is Pip? Thanks, Runner.',
  }),
]

export const CHAIN = ['fifthpig-dayout']

export const CAST = {
  'fifthpig-narrator': { name: 'Narrator', voiceId: 'oKDz3nEzNfwKIVvUwPs0', pitch: 0.9, rate: 0.98 }, // Peter Michael
  'fp-pia': { name: 'Pia', voiceId: 'zMK1eWY5DTw3Jjb8efU8', pitch: 1.0, rate: 1.02, radio: true }, // Emily, in your earbuds
  'fp-sal': { name: 'Sal', voiceId: 'rQXSFvSjxR8Agb8vn1VY', pitch: 1.0, rate: 1.0 }, // Eva, the busker
  'fp-theo': { name: 'Theo', voiceId: 'EvSDmyGtGwzs67NleuPP', pitch: 0.95, rate: 0.97 }, // Jason, the skipper
}

export const LOOK = { accent: '#F28CA0', deep: '#2A1838', tag: 'City mystery' }

export const LIBRARY = { ambience: {}, sfx: {} }
