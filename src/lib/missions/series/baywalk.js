// The Baywalk Mystery: a mystery series on the Geelong waterfront, Victoria.
// Mia opens the old carousel each morning. Today one of the painted Baywalk
// bollards, a little lifesaver in a red and yellow cap, has gone from his
// spot, and a luggage tag on the bench starts a riddle trail. Wal, who keeps
// the carousel's steam engine polished, helps by radio. Episode 1 runs from
// the carousel to the Eastern Beach promenade, where Lou the gardener saw a
// ute at sunrise with a painted hand waving out of a picnic blanket. It ends
// with a blue paint chip and a second tag pointing to the old wharf.
// Nobody is hurt; the runner stays on the Baywalk and garden paths, and
// watches the bay from the promenade.
//
// Pure data, laid out with compose.js. Sounds: missions/sound/baywalk.js.
//
// Facts checked (web search, December 2026):
//   - the Wadawurrung are the traditional owners of the land Geelong sits
//     on; the name Geelong, first recorded in 1827, comes from Djilang, the
//     Wadawurrung name for the region, thought to mean land, cliffs, or
//     tongue of land (Geelong, Wikipedia)
//   - the Baywalk Bollards are by artist Jan Mitchell, who put the idea to
//     the city commissioners in 1994; by 1999 there were over one hundred,
//     made from recovered wharf pylons and showing people from Geelong's
//     history (City of Greater Geelong, Jan Mitchell; Geelong bollards;
//     Geelong Waterfront, Wikipedia). One bollard shows City Surveyor Ian
//     McDonald, who drew the plans for the sea baths
//   - the carousel was built around 1892 by Armitage Herschell of New York:
//     36 horses and 2 chariots, 24 of the horses original and hand carved.
//     Its 1890 steam engine drove it until electric power took over; the
//     engine was restored in 1999, still runs for demonstrations, and is
//     thought to be one of five like it in the world. The carousel ran at
//     Mordialloc for years, was bought by the Steampacket Place Development
//     Board in 1996 and restored over about three years (Geelong Carousel,
//     Wikipedia; City of Greater Geelong, Carousel history)
//   - Eastern Beach: the first stage of the foreshore works opened on
//     20 December 1929 to thousands of people, with 80 electric lights; the
//     semicircular swimming enclosure and children's pool opened in March
//     1939 and could hold 10,000 bathers; Sunday evening bands played by
//     the kiosk in the 1940s; restored in the 1990s with the diving tower
//     back in place (Eastern Beach (Victoria), Wikipedia; State Library
//     Victoria, The people's playground; Victorian Heritage Database,
//     Eastern Beach Bathing Complex and Reserve). Sources give 28 or 29
//     March 1939, so the story only says 1939
//
// Real people (Jan Mitchell) are only mentioned, never voiced. The missing
// Lifesaver bollard, Mia, Wal, Lou and the riddle trail are made up.
import { line, say, quiz, dash, steady, choice, compose } from './compose.js'

const RESULTS = {
  success: line('bw-mia', '[excited] Speedy, Runner! Ease right back now.'),
  okay: line('bw-mia', 'You got there, and that is what counts. Ease right back now.'),
  half: line('bw-mia', 'Halfway! Round and round, keep it rolling!'),
}
const EASY = line('bw-mia', 'Easy now. A carousel never hurries, and it always gets round.')
const base = { saga: 'baywalk', guide: 'bw-mia', results: RESULTS, easy: EASY, difficulty: 'Steady effort' }

export const SAGA = {
  id: 'baywalk',
  title: 'The Baywalk Mystery',
  blurb: 'One of Geelong’s painted bollards has gone from its spot by the carousel. A luggage tag, a riddle, and a trail round the bay.',
  note: 'Real Geelong places and true history. The missing Lifesaver bollard, Mia, Wal, Lou and everyone with lines are made up. Stay on the Baywalk and the garden paths.',
  narrator: 'baywalk-narrator',
  score: 'locals',
  isNew: true,
}

export const EPISODES = [
  compose({
    ...base,
    id: 'baywalk-spot',
    episode: 1,
    next: 'Next time on The Baywalk Mystery: an old wharf, a shed that smells of fresh paint, and a lifesaver who might be getting a makeover.',
    title: 'The Empty Spot',
    blurb: 'The little painted Lifesaver has gone from his spot on the Geelong Baywalk. A tag on the bench says count the jumpers. Mia needs a runner.',
    place: { name: 'The Carousel, Geelong Waterfront', lat: -38.1444, lng: 144.3628 },
    loop: line('bw-mia', 'A loop! Just like the carousel. Out, and all the way round again.'),
    early: line('bw-mia', 'Stop there, no worries. The Lifesaver is in good hands, I reckon. We can find him next time.'),
    open: { scene: 'harbour', chapter: 'The waterfront', text: 'Geelong, early morning. Corio Bay is flat and silver, and the glass carousel pavilion catches the first light. Start with an easy walk or jog.' },
    steps: [
      say(null, 'This is Wadawurrung Country. The name Geelong comes from Djilang, the Wadawurrung name for this place. It is thought to mean land, or cliffs.'),
      say('bw-mia', '[excited] Morning, Runner! Mia here. I open the carousel on the Geelong waterfront. Except today, something is missing from the Baywalk.'),
      say('bw-mia', 'You know the painted bollards round the bay? Over a hundred little wooden people. The Lifesaver stands by the carousel. This morning, his spot is empty.'),
      say('bw-wal', '[curious] Wal here, on the radio from the engine room. Empty? He was there at knock off last night. Red and yellow cap, big grin. Anything left behind?'),
      say('bw-mia', 'A luggage tag, tied to the bench where he stood. It says: Ride the round to find me. Count the jumpers, then run to where the crowds swam.'),
      quiz('bw-wal', 'Jumpers are carousel horses that go up and down. How many horses does the Geelong carousel have?', ['Thirty six', 'Twenty', 'Fifty'], 'Plus two chariots. Twenty four of the horses are the originals, carved by hand in America.'),
      dash(30, 'Thirty six! Pick it up for 30 seconds along the waterfront!', { chapter: 'The carousel', fx: 'whoosh' }),
      say(null, 'Out on the bay, the ferry to Melbourne slides away from the pier. Gulls wheel over Steampacket Quay.', { spatial: 'boat' }),
      say('bw-wal', 'This carousel came a long way. It spun at Mordialloc for years, then sat in storage. Geelong bought it in 1996, and it took three years to fix up.'),
      quiz('bw-wal', 'The carousel was built around 1892. In which city?', ['New York', 'Paris', 'Melbourne'], 'The Armitage Herschell company made it there. Then it sailed all the way to Australia.'),
      quiz('bw-wal', 'Before electric motors, what made the carousel turn?', ['A steam engine', 'A windmill', 'Two strong ponies'], 'Built in 1890, and it still runs for shows. I keep it polished. It may be one of only five like it in the world.'),
      choice('bw-mia', 'way', 'Where the crowds swam. That is Eastern Beach! Along the water, or up through the gardens?',
        { label: 'Along the water', line: 'The water! Stay on the path.', dash: 'Along the water! Pick it up for 30 seconds!', after: 'Along the Baywalk, painted bollards flash past. A sailor, a bather, a man in a bowler hat. All in their spots. Just the one gap.' },
        { label: 'Through the gardens', line: 'The gardens! Mind the sprinklers.', dash: 'Through the gardens! Pick it up for 30 seconds!', after: 'Through the gardens, a magpie warbles from a big old tree. Below, the bay sparkles, and the white curve of Eastern Beach comes into view.' },
        'The water, then. Go!'),
      steady('Settle into an easy pace along the Eastern Beach promenade while Wal reads up.', { chapter: 'Eastern Beach' }),
      say('bw-mia', '[excited] Look at this. A huge half circle of timber boardwalk out in the water, with a diving tower in the middle. Like a giant swimming cap.'),
      quiz('bw-wal', 'The swimming enclosure here opened in 1939. How many bathers could it hold?', ['Ten thousand', 'One thousand', 'Five hundred'], 'It was the town’s summer playground. In the 1940s, thousands sat on these steps for the Sunday bands.'),
      say('bw-lou', 'G’day! Lou. I look after the gardens here. You after a little wooden lifesaver? I saw a ute at sunrise, with something wrapped in a picnic blanket.'),
      say('bw-lou', '[laughs] A painted hand was poking out the top. Waving, like it was saying hooroo. The ute had paint tins in the back. Lots of blue.'),
      dash(45, 'A lead! Pick it up for 45 seconds along the promenade!', { chapter: 'The promenade', fx: 'whoosh' }),
      say('bw-mia', '[curious] Paint tins. Wal, do you reckon someone is fixing him up? His cap was looking a bit faded.'),
      quiz('bw-wal', 'Speaking of which. What were the Baywalk bollards made from?', ['Old wharf timber', 'Fresh gum logs', 'Recycled plastic'], 'Artist Jan Mitchell turned old wharf pylons into people. By 1999, over a hundred stood round the bay.'),
      say('bw-mia', '[whispers] Lou found something on the steps. A chip of blue paint, and a second tag. It says: Find where I stood before I was a person.'),
      say('bw-wal', '[laughs] Before he was a person, he was part of a wharf! That is your next clue, Mia. But that is a run for another day.'),
      steady('Cool down with an easy jog or a walk along the beach path, with the bay beside you.', { chapter: 'The bay' }),
      quiz('bw-lou', 'One for the road. The first stage of these Eastern Beach steps opened in which year?', ['1929', '1959', '1899'], 'Just before Christmas, to thousands of people. Eighty electric lights lit it all up.'),
    ],
    finale: 'The Empty Spot is half solved. Thirty six horses, ten thousand swimmers, a chip of blue paint, and a wharf to find. Thanks, Runner.',
  }),
]

export const CHAIN = ['baywalk-spot']

export const CAST = {
  'baywalk-narrator': { name: 'Narrator', voiceId: 'oKDz3nEzNfwKIVvUwPs0', pitch: 1.0, rate: 0.98 }, // Peter Michael
  'bw-mia': { name: 'Mia', voiceId: 'jIqiRM4Svh204ihzOZ39', pitch: 1.05, rate: 1.04, radio: true }, // Hana, in your earbuds
  'bw-wal': { name: 'Wal', voiceId: 'sILDsuKLk3fKwagl4odK', pitch: 0.92, rate: 0.95, radio: true }, // Dennis, older, on the radio
  'bw-lou': { name: 'Lou', voiceId: 'Y7xQSS5ZtS4xv4VJotWd', pitch: 1.0, rate: 1.0 }, // Christine, cheery gardener
}

export const LOOK = { accent: '#2F9BD6', deep: '#0E2A3F', tag: 'Waterfront mystery' }

export const LIBRARY = { ambience: {}, sfx: {}, tracks: {} }
