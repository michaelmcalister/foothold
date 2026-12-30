// The Long Jetty: a mystery series on the Busselton Jetty and foreshore,
// Western Australia, on Wadandi Boodja (Nyungar country).
// Episode 1, Message in a Bottle: Dot, a guide at the Underwater
// Observatory right at the end of the jetty, finds a little green bottle
// tucked into the rail by the stairs. Inside is a note signed "M": she
// waved off the last ship from here, counted every pile on the walk home,
// and says to start "where the iron horse rests". Kez, who drives the
// jetty train, talks the runner out along the 1.8 km of boards and back to
// the foreshore, where Ray, who polishes the old Ballaarat steam engine,
// has kept an envelope for years for whoever found the bottle. Inside: a
// photo of a girl in a sun hat waving from the jetty, dated 1971, and a
// riddle about the old jetty light. Who M is, and why, is for later
// episodes (it will be warm). Nobody is hurt, nothing is taken or damaged,
// the runner stays on the jetty boards, the path and the sand, and keeps
// to the side when the train goes by.
//
// Pure data, laid out with compose.js. Sounds: missions/sound/jetty.js.
//
// Facts checked (web search, December 2026):
//   - the City of Busselton sits on the part of Nyungar country called
//     Wadandi Boodja; the Wadandi are the Traditional Custodians and have
//     lived on the land for over 40,000 years (City of Busselton, A Short
//     History of Busselton)
//   - a sailor, Thomas Timothee Vasse, was lost overboard from the French
//     Baudin expedition, and the area became known as The Vasse; the
//     settlement was gazetted as Busselton in June 1847 (City of Busselton,
//     A Short History of Busselton)
//   - jetty construction began in 1864 and the first section, about 176 m,
//     opened in 1865; about 143 m was added in 1875 because drift sand had
//     made the water too shallow; it kept growing until the 1960s and is
//     1,841 m long, the longest timber piled jetty in the Southern
//     Hemisphere (Busselton Jetty, Wikipedia; Busselton Jetty, Jetty
//     timeline: final 16 m extension in 1960 brought it to 1841 m)
//   - the last commercial ship left on 17 October 1971 and the jetty closed
//     to shipping in 1972 (Busselton Jetty, Wikipedia); it served 5000 ships
//     in its 100 years as a port (Busselton Jetty, Jetty timeline)
//   - the Underwater Observatory opened on 13 December 2003, 1.8 km from
//     shore, going 8 m below sea level, with eleven viewing windows
//     (Busselton Jetty, Wikipedia); over 300 marine species recorded
//     (Jetty timeline, 2003)
//   - in 2023, 13 underwater sculptures by 12 local artists were installed
//     (Busselton Jetty, Jetty timeline; Wikipedia: sculpture reef from 2023)
//   - the Ballaarat was built in 1871 at the Victoria Foundry in Ballarat,
//     Victoria; it hauled timber for the Western Australian Timber Company
//     from Yoganup towards the coast near Wonnerup until 1887; it is the
//     oldest remaining Australian built steam locomotive, restored in 2017
//     and on display at the visitor centre on the Busselton foreshore
//     (Ballaarat (locomotive), Wikipedia)
//
// Real people are only mentioned, never voiced. Kez, Dot, Ray and M are
// made up.
import { line, say, quiz, dash, steady, choice, compose } from './compose.js'

const RESULTS = {
  success: line('jt-kez', '[excited] Full steam ahead! Ease right back now.'),
  okay: line('jt-kez', 'You got there, and that is what counts. Ease right back now.'),
  half: line('jt-kez', 'Halfway! Keep those boards thumping!'),
}
const EASY = line('jt-kez', 'Easy now. This jetty took almost a hundred years to build. No need to rush it.')
const base = { saga: 'jetty', guide: 'jt-kez', results: RESULTS, easy: EASY, difficulty: 'Steady effort' }

export const SAGA = {
  id: 'jetty',
  title: 'The Long Jetty',
  blurb: 'A green bottle in the rail at the end of the Busselton Jetty, a note signed M, and an old steam engine that has kept a secret for years.',
  note: 'Real Busselton places and true history. Kez, Dot, Ray, M and everyone with lines are made up. Stay on the boards and paths, and keep to the side when the train goes by.',
  narrator: 'jetty-narrator',
  score: 'locals',
  isNew: true,
}

export const EPISODES = [
  compose({
    ...base,
    id: 'jetty-bottle',
    episode: 1,
    next: 'Next time on The Long Jetty: where the jetty light once shone, a keeper’s story, and the girl in the sun hat.',
    title: 'Message in a Bottle',
    blurb: 'Dot finds a green bottle in the rail at the very end of the Busselton Jetty. Kez from the jetty train needs a runner to go out and get it.',
    place: { name: 'Busselton Jetty', lat: -33.6448, lng: 115.3452 },
    loop: line('jt-kez', 'A loop! Out to the end and back, just like the jetty train.'),
    early: line('jt-kez', 'Stop there, no worries. The bottle has waited this long. It will wait a bit more.'),
    open: { scene: 'bush', chapter: 'The foreshore', text: 'Busselton, just after sunrise. Geographe Bay is flat and silver, and the long jetty runs straight out to sea. Start with an easy walk or jog.' },
    steps: [
      say(null, 'This is Wadandi Boodja, Nyungar country. The Wadandi people have cared for this coast for more than forty thousand years.'),
      say('jt-kez', '[excited] Morning, Runner! Kez here, in your earbuds. I drive the little train out along the jetty. I am taking it out early today, with Dot’s coffee.'),
      say('jt-kez', '[curious] Dot just rang from the Underwater Observatory, right out at the end. She found a glass bottle tucked in the rail. With a note inside. Want to go and see?'),
      quiz('jt-kez', 'Warm up. About how long is the Busselton Jetty?', ['About 1.8 kilometres', 'About 180 metres', 'About 18 kilometres'], 'One thousand, eight hundred and forty one metres. The longest timber piled jetty in the Southern Hemisphere.'),
      dash(30, 'Onto the jetty! Pick it up for 30 seconds over the water!', { chapter: 'The jetty', fx: 'whoosh' }),
      say(null, 'The boards thump under your feet. The bay slaps at the piles below. Behind you, the town gets smaller with every stride.', { spatial: 'jetty-gulls' }),
      quiz('jt-kez', 'Work on this jetty began in which year?', ['1864', '1964', '1914'], 'The first bit, about 176 metres, opened the next year. Then it kept on growing for almost a hundred years.'),
      say('jt-kez', '[laughs] It grew because the sand kept drifting in. Ships needed deeper water, so the town kept building further out. Bit by bit, out to sea.'),
      say(null, 'A bell rings behind you. Keep to the side, Runner. The little train rolls past on its narrow track, empty seats and all. Kez waves from the cab.', { spatial: 'jetty-train' }),
      quiz('jt-kez', 'In its working days, about how many ships called at this jetty?', ['About 5000', 'About 50', 'About 500,000'], 'In a hundred years as a port. The last one sailed in 1971, and the port closed the next year.'),
      say('jt-dot', 'Hello! Dot here, from the observatory. You made it to the end. Here it is. A little green bottle, corked tight, tucked into the rail by the stairs.', { chapter: 'The observatory' }),
      say('jt-dot', '[curious] The note says: I waved off the last ship from here. Then I counted every pile on the walk home. Start where the iron horse rests. Love, M.'),
      quiz('jt-dot', 'Our observatory goes how far below the sea?', ['About 8 metres', 'About 80 metres', 'About 1 metre'], 'Eight metres down, with eleven windows. Over three hundred kinds of sea life have been spotted out here.'),
      say('jt-kez', '[excited] An iron horse! That is an old name for a steam engine. And there is one resting on the foreshore. The Ballaarat. Head back to shore, Runner.'),
      steady('Settle into an easy pace for the long run back. Count the lamp posts if you like. M counted the piles.', { chapter: 'The long way back' }),
      quiz('jt-kez', 'This area was first called the Vasse. Who was it named after?', ['A French sailor', 'A local farmer', 'A ship’s cat'], 'Thomas Vasse, from a French expedition, was lost overboard off this coast. The name stayed.'),
      choice('jt-kez', 'way', 'Nearly back on shore. Along the foreshore path, or down on the sand by the water?',
        { label: 'The foreshore path', line: 'The path! Nice and smooth.', dash: 'Along the foreshore path! Pick it up for 30 seconds!', after: 'Along the path, the grass is still wet and sprinklers tick. A dog walker waves. Ahead, under a shelter, sits a small black engine.' },
        { label: 'Down on the sand', line: 'The sand! Your shoes might get wet.', dash: 'Along the sand! Pick it up for 30 seconds by the water!', after: 'On the sand, tiny waves fizz at your feet. A pelican drifts past, very pleased with itself. Up on the grass, a small black engine waits.' },
        'The foreshore path, then. Go!'),
      say('jt-ray', 'G’day. Ray. I polish the old girl on Tuesdays. You are here about a bottle? [laughs] I have waited a long time for somebody to ask me that.', { chapter: 'The iron horse' }),
      quiz('jt-ray', 'The Ballaarat was built in 1871. Where?', ['Ballarat, Victoria', 'Busselton', 'London'], 'Built at a foundry over east, then sent here to haul timber. The oldest Australian built steam engine still around.'),
      say('jt-ray', '[sighs] Years ago a lady gave me an envelope. She said, one day someone will find my bottle. Give them this. So here you go. It is yours now.'),
      dash(45, 'One more push along the foreshore! Pick it up for 45 seconds!', { chapter: 'The envelope', fx: 'whoosh' }),
      say(null, 'Inside the envelope is an old photo. A girl in a sun hat, waving from the jetty as a ship pulls away. On the back, in pencil: 1971.', { fx: 'found' }),
      say('jt-kez', '[whispers] There is more. A riddle. Where the jetty light once shone, ask for the keeper. Runner, I think M is telling us her story.'),
      steady('Cool down with an easy jog or a walk along the foreshore as the town wakes up.', { chapter: 'Morning' }),
      quiz('jt-kez', 'Last one. In 2023, what was placed on the sea floor near the jetty?', ['Underwater sculptures', 'An old tram', 'A pirate ship'], 'Thirteen of them, by twelve local artists. The fish swim right through the art.'),
      say('jt-kez', '[laughs] Dot just rang. I left her coffee on the train, and it came all the way back with me. Come back soon, Runner. M has more to tell us.'),
    ],
    finale: 'Message in a Bottle is done. A green bottle, an iron horse, and a girl waving from the jetty in 1971. Who is M? Thanks, Runner.',
  }),
]

export const CHAIN = ['jetty-bottle']

export const CAST = {
  'jetty-narrator': { name: 'Narrator', voiceId: 'oKDz3nEzNfwKIVvUwPs0', pitch: 0.9, rate: 0.98 }, // Peter Michael
  'jt-kez': { name: 'Kez', voiceId: 'ytY8mE6mqKdU3kR6tnVd', pitch: 1.0, rate: 1.03, radio: true }, // Jess, in your earbuds
  'jt-dot': { name: 'Dot', voiceId: 'Y7xQSS5ZtS4xv4VJotWd', pitch: 1.02, rate: 1.0 }, // Christine, the observatory guide
  'jt-ray': { name: 'Ray', voiceId: 'YLbQE9U7P1K6rBNJWNSv', pitch: 0.95, rate: 0.97 }, // Jimbo, polishes the engine
}

export const LOOK = { accent: '#4FC3C7', deep: '#0A2230', tag: 'Jetty mystery' }

export const LIBRARY = { ambience: {}, sfx: {} }
