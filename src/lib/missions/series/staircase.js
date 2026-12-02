// The Staircase Tide: a mystery in Broome, on the Kimberley coast of Western
// Australia, told one episode at a time. Mei volunteers at the old picture
// garden in Chinatown. Behind the projector she finds a film tin with no
// film in it: a 1957 tide chart, half a ticket and a note that says, front
// row, when the tide comes in, bring a bucket. Frank, her neighbour, flew
// planes into Broome for thirty years and remembers the old fish story. The
// trail runs from the picture garden to the Cable House markets, and its
// next clue points at the Staircase to the Moon. Jo keeps a market stall
// and the other half of the ticket. Nobody is hurt, the runner stays on
// paths and footpaths, and shorebirds are watched from a distance.
//
// Pure data, laid out with compose.js. Sounds: missions/sound/staircase.js.
//
// Facts checked (web search, December 2026):
//   - Broome is Yawuru Country; the Yawuru people are the Native Title
//     holders for the townsite, and the town is also known as Rubibi.
//     Broome was gazetted on 27 November 1883 and named after Sir Frederick
//     Napier Broome, Governor of Western Australia. Mother of pearl was
//     widely used for buttons until plastic began replacing it in 1952; up
//     to 400 pearling luggers once lined Roebuck Bay. An undersea telegraph
//     cable to Java came ashore in 1889, which named Cable Beach
//     (Visit Broome, A Brief History of Broome)
//   - Sun Pictures was built in 1916 by master pearler Ted Hunter, to plans
//     by Claude Hawkes, on a site once owned by the Yamasaki family's
//     emporium; placed on the State Register of Heritage Places on 14
//     September 1995 (WA Government media statement, 1995)
//   - Sun Pictures opened on 9 December 1916, sits right under the Broome
//     Airport flight path, and was named the world's oldest operating open
//     air cinema by Guinness in 2004 (Cinema Treasures). Tides sometimes
//     flooded the theatre, and some patrons reportedly caught a fish during
//     screenings (Atlas Obscura)
//   - the Broome Cable House opened as a telegraph cable station on 9 April
//     1889; the cable, laid by the CS Seine, linked Banyuwangi in Java; it
//     has been a court house since 1921, with markets on its grounds on
//     Saturdays in the wet season (Broome Cable House, Wikipedia)
//   - Roebuck Bay tides range up to about 10 m (Visit Broome, Broome
//     Tides). The Staircase to the Moon is full moonlight reflecting off the
//     exposed mudflats at low tide, March to October, seen from Town Beach
//     (Guwarri), not from Cable Beach (Visit Broome, Common Questions)
//   - Cable Beach is about 22 km long; dinosaur footprints about 130
//     million years old show at very low tide off Gantheaume Point, named by
//     Nicolas Baudin in 1801 (Cable Beach and Gantheaume Point, Wikipedia)
//
// Real people are only mentioned, never voiced. Mei, Frank, Jo, the tin,
// the ticket and the boy with the bucket are made up.
import { line, say, quiz, dash, steady, choice, compose } from './compose.js'

const RESULTS = {
  success: line('st-mei', '[excited] Front row seats for that one! Ease right back now.'),
  okay: line('st-mei', 'You got there, and that is what counts. Ease right back now.'),
  half: line('st-mei', 'Halfway! Keep it rolling!'),
}
const EASY = line('st-mei', 'Easy now. It is hot out, and the tide never hurries.')
const base = { saga: 'staircase', guide: 'st-mei', results: RESULTS, easy: EASY, difficulty: 'Steady effort' }

export const SAGA = {
  id: 'staircase',
  title: 'The Staircase Tide',
  blurb: 'A film tin turns up behind an old projector in Broome. No film inside. Just a 1957 tide chart, half a ticket, and a note about a bucket.',
  note: 'Real Broome places and true history. Mei, Frank, Jo and the ticket are made up. Stay on paths, mind the heat, and watch shorebirds from far away.',
  narrator: 'staircase-narrator',
  score: 'locals',
  isNew: true,
}

export const EPISODES = [
  compose({
    ...base,
    id: 'staircase-picturegarden',
    episode: 1,
    next: 'Next time on The Staircase Tide: a full moon over Roebuck Bay, a 1957 tide chart, and a boy with a bucket.',
    title: 'The Fish in the Front Row',
    blurb: 'Behind the old projector, Mei finds a film tin with no film in it. Just a tide chart, half a ticket, and a note: bring a bucket.',
    place: { name: 'Sun Pictures, Chinatown, Broome', lat: -17.9579, lng: 122.2399 },
    loop: line('st-mei', 'A loop! Like a film reel. Round and round, and back to the start.'),
    early: line('st-mei', 'Stop there, no worries. The tin waited since 1957. It can wait for next time.'),
    open: { scene: 'broome-garden', chapter: 'The picture garden', text: 'Broome, a hot Saturday morning in the wet season. The old picture garden is empty, and a film tin is about to start a trail. Start with an easy walk or jog.' },
    steps: [
      say(null, 'This is Yawuru Country, and Broome is also known as Rubibi. Out past the town, the tide breathes in and out across the bay, as it has for a very long time.'),
      say('st-mei', '[excited] Hi, Runner! Mei here. I help out at the old picture garden in Chinatown. Sweeping, popcorn, and today, clearing out the projection booth.'),
      say('st-mei', 'Behind the old projector, I found a film tin. No film inside. Just a tide chart from 1957, half a ticket, and a note.'),
      say('st-mei', '[whispers] The note says: Front row, when the tide comes in. Bring a bucket. And along the edge, a row of dots and dashes.'),
      quiz('st-mei', 'Warm up question. This picture garden opened in which year?', ['1916', '1956', '1886'], 'December 1916. A master pearler called Ted Hunter built it, and films still play here under the stars.'),
      say('st-frank', 'G’day. Frank, from next door. I flew planes into Broome for thirty years. Mei rang me. A bucket in the front row? I know that story.'),
      dash(30, 'Frank is on his way! Pick it up for 30 seconds round the block!', { chapter: 'Chinatown' }),
      say('st-frank', 'Years ago, a big tide could creep right into the picture garden. Folks lifted their feet. The story goes, someone caught a fish mid film.'),
      quiz('st-frank', 'Puzzle for you. Tides in Roebuck Bay can rise and fall by up to about how much?', ['10 metres', '1 metre', '50 metres'], 'Up to about ten metres. Some of the biggest tides around. That is why a tide chart matters here.'),
      say(null, 'A roar builds overhead. A jet sinks low over Chinatown, wheels down. The picture garden sits right under the flight path, and you feel it in your chest.'),
      say('st-frank', '[laughs] When a plane goes over mid film, people cheer. I used to wave my wings at them. Well, almost.'),
      say('st-mei', '[curious] Frank, the dots and dashes. Is that Morse code?'),
      say('st-frank', 'Morse it is. Dash dot dash dot. That is a C. Then A, B, L, E. It spells cable. Broome had a famous cable once.'),
      quiz('st-frank', 'In 1889, an undersea telegraph cable linked Broome to where?', ['Java', 'London', 'New Zealand'], 'It came ashore on the beach north of town. That is how Cable Beach got its name.'),
      say('st-mei', 'The old cable station is still here. The Cable House. It is the court house now, and on Saturdays there are markets on the lawn!'),
      choice('st-mei', 'way', 'To the Cable House! Through Chinatown, or along the bay?',
        { label: 'Through Chinatown', line: 'Chinatown! Past the pearl shops.', dash: 'Through Chinatown! Pick it up for 30 seconds!', after: 'Through Chinatown, shop windows shimmer with pearls. Up to four hundred pearling luggers once lined the bay, Frank says.' },
        { label: 'Along the bay', line: 'The bay! Mangroves and mudflats.', dash: 'Along Roebuck Bay! Pick it up for 30 seconds!', after: 'Along the bay, the tide is out. Mudflats shine for kilometres, and shorebirds pick along the edge, well away from your path.' },
        'Chinatown, then. Go!'),
      steady('Settle into an easy pace in the heat while Mei reads the tide chart again.', { chapter: 'The middle stretch' }),
      quiz('st-mei', 'Broome was named after which person?', ['A governor of WA', 'A pearl diver', 'A ship’s captain'], 'Sir Frederick Broome. The town was gazetted in November 1883.'),
      say(null, 'At the Cable House, market stalls line the lawn under shady trees. Mangoes, hats, coffee, and one table of old tins and bottles.'),
      say('st-jo', 'Morning! I’m Jo. A tide chart from 1957? [laughs] Hang on. I think I have the other half of that ticket.'),
      say('st-jo', 'My nan kept it in her button tin. She said a boy gave it to her at the pictures. The night the tide came in, and he caught a fish.'),
      quiz('st-jo', 'Before plastic, a lot of Broome pearl shell became what?', ['Buttons', 'Dinner plates', 'Coins'], 'Mother of pearl buttons, like the ones in Nan’s tin. Plastic began to take over in 1952.'),
      dash(45, 'The two halves of the ticket fit! Pick it up for 45 seconds round the Cable House!', { chapter: 'Two halves' }),
      say('st-mei', '[excited] Put together, the ticket has writing on the back. Meet me where the moon climbs the stairs. Bring the bucket.'),
      say('st-frank', '[laughs] The Staircase to the Moon. Town Beach, on a full moon, with the tide right out. Sounds like somebody wanted a second date.'),
      steady('Cool down with an easy jog or a walk under the shade trees, as a little plane drones out over the bay.', { chapter: 'The tide chart' }),
      quiz('st-frank', 'Last one. The Staircase to the Moon is moonlight shining off what?', ['Mudflats at low tide', 'A wet road', 'Sand dunes'], 'The full moon rises over Roebuck Bay and paints steps across them.'),
    ],
    finale: 'Episode one is done. A film tin, a fish story, and half a ticket that found its other half. Next stop, the moon. Great run, Runner.',
  }),
]

export const CHAIN = ['staircase-picturegarden']

export const CAST = {
  'staircase-narrator': { name: 'Narrator', voiceId: 'oKDz3nEzNfwKIVvUwPs0', pitch: 0.9, rate: 0.98 }, // Peter Michael
  'st-mei': { name: 'Mei', voiceId: 'jIqiRM4Svh204ihzOZ39', pitch: 1.1, rate: 1.04, radio: true }, // Hana, in your earbuds
  'st-frank': { name: 'Frank', voiceId: 'EvSDmyGtGwzs67NleuPP', pitch: 0.95, rate: 0.96 }, // Jason, older country
  'st-jo': { name: 'Jo', voiceId: 'L4bD71zGAYHMT7a6MLwc', pitch: 1.0, rate: 1.0 }, // Brenna
}

export const LOOK = { accent: '#E8743B', deep: '#1A1030', tag: 'Kimberley mystery' }

export const LIBRARY = { ambience: {}, sfx: {}, tracks: {} }
