// Music and voice during a recording: starts Spotify on the Start tap,
// says "Let's go" once GPS locks, then speaks the announcer's lines as the
// run goes, lowering or pausing the music around each one. Lines and the
// small control sounds share one queue so they never overlap. With a story
// mission on, the mission's lines go first in the queue and the coach's
// regular updates shrink to the headline while the mission is talking.
// The thriller series (Ember Run, The Night Job) also bring a cast of voices,
// made ahead of the run, and a soundscape: scene sounds, a score that follows
// the surges, and effects before some lines.
import { track } from '../analytics.js'
import { watch, ref } from 'vue'
import { rec } from '../recorder.js'
import { audio } from './settings.js'
import { createAnnouncer } from './announcer.js'
import { testLog, logTest, clearNowSound } from './testLog.js'
import { inCrew, voteAndWait, sendProgress, crewLine, crew } from '../groupRun.js'
import { speak, speakAs, prepareLines, forgetLines, unlock, hush, setRunSession, asAnnouncement, runSessionKind, reclaimSpeaker, setPrivateLines } from './voice.js'
import { enqueue, clear } from './queue.js'
import { isIOSApp } from '../native.js'
import * as sfx from './sfx.js'
import * as spotify from './spotify.js'
import { api } from '../api/index.js'
import { store } from '../store.js'
import { nextSession, toISO, trainingPaces, DEFAULT_5K_S } from '../coach/index.js'
import { createMission, missionById, recordTry, sagaById, CHAINS } from '../missions/index.js'
import { personalise, wordsFrom } from '../missions/local.js'
import { CAST, stripTags } from '../missions/cast.js'
import { createSoundscape, intensityFor, STINGS } from './soundscape.js'
import { MADE_SCORE } from '../storyMaker/core.js'
import { listenFor, stopListening as stopMic, canListen, primeListening, optionsPrompt } from './listen.js'
import { loadBuffer, createRunMusic } from './recorded.js'
import { CHASE_TRACK, THEME_TRACK, AMBIENCE } from './library.js'

let stopWatch = null
let announcer = null
let lastStatus = 'idle'
let loopWasReady = false
let mission = null
let missionSpokeAt = -Infinity
let scape = null // the thriller soundscape, when one is playing
let narrator = null // who reads lines with no speaker
let level = 0 // the score's intensity
let episode = null // the thriller episode's title and teaser lines
let runMusic = null // Foothold's own music, when Spotify isn't playing
let keepAwake = 0 // wakes the sound if the phone pauses it mid run
let runPaces = null
let probe = null // asks the record screen's map what's around you
let probedAt = -Infinity

/** The record screen hands over a way to ask its map what's nearby (surroundings.js). */
export function setSurroundingsProbe(fn) { probe = fn }

/** What the Record screen's mission strip shows (null with no mission). */
export const missionLive = ref(null)

const MISSION_SFX = { 'surge-start': 'surge', 'surge-end': 'surgeDone', chapter: 'chapter', finale: 'quest' }
// The regular update's first sentence ("2 kilometres."), for when the mission has the floor
const headline = (line) => (line.match(/^[^.]*\./) || [line])[0]

// The height now, smoothed over the last few GPS fixes (phone GPS heights wobble by metres)
function smoothAlt() {
  const alts = []
  for (let i = rec.points.length - 1; i >= 0 && alts.length < 15; i--) if (Number.isFinite(rec.points[i].alt)) alts.push(rec.points[i].alt)
  if (alts.length < 5) return null
  alts.sort((a, b) => a - b)
  return alts[Math.floor(alts.length / 2)]
}

/** Have the voice coach say a line (if the voice is on), ducking the music like any update. */
export function coachSays(text) { say(text) }

function say(text) {
  if (!text || !audio.voice) return
  enqueue(() => spotify.aroundSpeech(() => talking(() => speak(text, { coachVoice: audio.coachVoice, voiceName: audio.voiceName })), { how: audio.music, duckTo: audio.duckTo }))
}

// The soundscape dips while anyone talks
async function talking(fn) {
  const s = scape
  const m = runMusic
  s?.duck(true)
  m?.duck(true)
  try { await fn() } finally { s?.duck(false); m?.duck(false) }
}

const spotifyOn = () => audio.spotifyAutoplay && spotify.isLinked()

/** Foothold's own tracks for a run without Spotify (and without a thriller score). */
function startRunMusic() {
  if (!audio.runMusic || spotifyOn()) return null
  const ctx = sfx.context()
  const out = sfx.musicOut()
  if (!ctx || !out) return null
  const m = createRunMusic(ctx, out)
  m.start()
  return m
}

/**
 * A mission line: plain text (the coach voice) or { text, who, fx }. A sound
 * effect plays first, and radio characters get a squelch either side.
 */
function sayLine(line) {
  if (!line) return
  if (typeof line === 'string' && !narrator) return say(line)
  const { text, who: w, fx } = typeof line === 'string' ? { text: line } : line
  const who = w || narrator
  const s = scape
  // Alongside Spotify the run's sound mode follows the silent switch, so a
  // line's effect plays inside the voice's announcement, which doesn't
  if (fx && s && s.canSting(fx)) enqueue(() => (runSessionKind() === 'ambient' ? asAnnouncement(() => s.sting(fx)) : s.sting(fx)))
  if (!text || !audio.voice) return
  const radio = CAST[who]?.radio && s
  const play = async () => {
    if (radio) { await s.sting('squelch', { radio: true }); s.radio(stripTags(text).length / 13) } // static and crackle under the line
    await talking(() => speakAs(text, who, { coachVoice: audio.coachVoice, voiceName: audio.voiceName }))
    if (radio) await s.sting('squelch', { radio: true })
  }
  // alongside Spotify, the radio sounds share the voice's announcement (see above)
  enqueue(() => spotify.aroundSpeech(() => (radio && runSessionKind() === 'ambient' ? asAnnouncement(play) : play()), { how: audio.music, duckTo: audio.duckTo }))
}

/** Every effect an episode's beats and answers can call for. Pure. */
export function beatFx(script) {
  const out = []
  const add = (l) => { if (l && typeof l === 'object' && l.fx) out.push(l.fx) }
  for (const b of script?.beats || []) {
    if (b.fx) out.push(b.fx)
    for (const k of ['right', 'wrong', 'timeout', 'success', 'okay', 'half', 'say']) add(b[k])
    for (const o of b.options || []) add(o.say)
  }
  return [...new Set(out)]
}

/** The title card, "Previously on" and "Next time on" lines for a thriller episode. */
export function episodeLines(script, saga) {
  if (!saga?.narrator || !script.episode) return { title: null, previously: null, next: null }
  return {
    title: `${saga.title}. Episode ${script.episode}. ${script.title}.`,
    previously: script.previously || null,
    next: script.next || null,
  }
}

/** Every line a mission can say, with its speaker, to get ready before the run. */
export function missionLines(script, narratorKey, saga = null) {
  const out = []
  const ep = episodeLines(script, saga)
  for (const l of [ep.title, ep.previously, ep.next]) if (l) out.push({ text: l, who: narratorKey })
  const add = (l, who) => {
    if (!l || typeof l === 'function') return // worked out live (a game show score), so not made ahead
    if (typeof l === 'string') out.push({ text: l, who: who || narratorKey })
    else out.push({ text: l.text, who: l.who || who || narratorKey })
  }
  add(script.loop)
  add(script.early)
  for (const h of script.hillLines || []) add(h, script.host)
  for (const b of script.beats.filter((x) => x.options)) {
    out.push({ text: optionsPrompt(b.options), who: narratorKey })
    for (const o of b.options) add(o.say, b.who)
    for (const k of ['right', 'wrong', 'timeout']) add(b[k], b.who)
  }

  for (const b of script.beats) {
    add(b.say, b.who)
    for (const k of ['success', 'okay', 'half', 'ten', 'done', 'easyNudge']) add(b[k], b.who)
  }
  const seen = new Set()
  return out.filter((l) => l.who && !seen.has(l.who + l.text) && seen.add(l.who + l.text))
}

// ---- questions: read the options out, listen for an answer, or take a tap ----
function askAloud() {
  const v = mission?.view().ask
  if (!v) return
  if (scape) enqueue(() => scape?.sting('question'))
  else sfx.cue('loopReady')
  sayLine(narrator ? { text: optionsPrompt(v.options), who: narrator } : optionsPrompt(v.options))
  if (!audio.answerByVoice || !canListen() || pageHidden()) return // locked: no mic (it would switch the phone to record mode and stop the sound)
  enqueue(async () => {
    const now = mission?.view().ask
    if (!now) return // answered with a tap while the options were read
    const s = scape
    s?.duck(true)
    sfx.play('kudos', { wait: false }) // a little blip: the microphone is open, say your answer
    micOpen = true // hands off the phone's sound until the answer is in (see shouldWake)
    let key = null
    try {
      key = await listenFor(now.options, { timeoutMs: testLog.on ? 10000 : Math.max(5000, (now.remainingS - 1) * 1000) }) // an admin play through: 10 seconds to say it
    } finally {
      micOpen = false
    }
    await afterListening()
    scape?.duck(false)
    if (key) applyAnswer(key)
  })
}

function answered(events) {
  const show = mission?.script.scored
  for (const e of events) {
    // game show: the till rings for points from sprints and hills
    if (show && scape && (e.type === 'climb' || (e.type === 'surge-end' && e.points))) { enqueue(() => scape?.sting('cash')); continue }
    if (e.type === 'surge-end' && inCrew()) crewSurge()
    if (e.type !== 'answer') continue
    if (e.kind === 'choice') { if (scape) enqueue(() => scape?.sting('impact')); if (inCrew()) crewChoice(e.key); continue }
    if (scape) enqueue(() => scape?.sting(e.right ? (show ? 'cash' : 'correct') : (show ? 'bonk' : 'downer')))
    if (scape && show && e.right) enqueue(() => scape?.sting('applause')) // the crowd only claps when it's earned
    else sfx.cue(e.right ? 'surgeDone' : 'chapter')
  }
}

// ---- group runs: the crew votes on each choice, and the most votes wins ----
function crewChoice(mine) {
  const m = mission
  const made = m?.summary().choices.at(-1)
  if (!made) return
  voteAndWait(made.id, mine).then((pick) => {
    if (!pick || mission !== m) return
    const opt = m.overrideChoice(made.id, pick)
    if (!opt) return
    sayLine(`Your crew voted. The story goes with ${opt.label}.`)
    missionLive.value = m.view()
  })
}

function crewSurge() {
  const done = mission?.summary().surgesDone || 0
  sendProgress({ surges: done })
  // now and then, how the crew is going
  if (done % 2 === 0) {
    const line = crewLine(crew.group, done)
    if (line) sayLine(line)
  }
}

function applyAnswer(key) {
  if (!mission) return
  const out = mission.answer(key)
  answered(out.events)
  for (const line of out.lines) sayLine(line)
  missionLive.value = mission.view()
}

/** A tap on one of the answers on screen. */
export function answerMission(key) {
  stopMic()
  applyAnswer(key)
}

// iPhone app: after the microphone listens, put Foothold's sound back and
// start the effects and the story's soundscape fresh, where it was.
let scapeSaga = null
let scapeScene = null
async function afterListening({ force = false } = {}) {
  // The microphone switched the phone's sound off. Take it back straight away,
  // even if the phone was locked while it listened: the phone's own player
  // (nativeSound.js) can play from the background, so waiting left runs silent.
  if (pageHidden()) { await reclaimSpeaker(); return } // the web effects wake again on onVisible
  if (!(await reclaimSpeaker()) && !force) return
  const had = !!scape
  scape?.stop(0)
  sfx.rebuildContext()
  await sfx.resume()
  if (had && scapeSaga) {
    scape = startScape(scapeSaga)
    if (scapeScene) scape?.setScene(scapeScene)
    scape?.setIntensity(level)
  }
}

// During a run, any tap wakes the effects (iPhone may only let sound restart
// from a touch), and coming back to the app starts them fresh if needed.
// ---- the game show's ad breaks: a clock ticks all the way through, and the
// last ten seconds count down with a beep each second (louder for 3, 2, 1).
// Timed here, every quarter second, so the beats land on the second even
// when GPS updates are slow. Surges marked clock: true only.
let sprintClock = null
export function clockSound(left) {
  if (left <= 0) return null
  if (left <= 3) return 'countfinal'
  if (left <= 10) return 'countbeep'
  return 'tick'
}
function watchSprint() {
  clearInterval(sprintClock)
  let endsAt = 0
  let last = null
  sprintClock = setInterval(() => {
    const v = mission?.view()
    const on = v?.kind === 'surge' && v.clock && v.remainingS != null && !v.paused
    if (!on) { endsAt = 0; last = null; return }
    if (!endsAt) endsAt = Date.now() + v.remainingS * 1000
    const left = Math.ceil((endsAt - Date.now()) / 1000)
    if (left === last) return
    last = left
    const name = clockSound(left)
    if (!name) return
    if (scape) scape.sting(name)
    else if (name !== 'tick') sfx.play('kudos', { wait: false }) // no story sound: just the countdown blips
  }, 250)
}

// While the microphone is open the iPhone is in record mode and pauses web
// sound. Waking the sound then would switch the phone back to playback and
// cut the microphone off mid answer, so nothing wakes it until the answer is in.
// The same goes for a locked phone or another app in front: iOS won't let a
// hidden app start sound, so rebuilding it then left the run silent. The
// sound comes back by itself, or when the app is in front again (onVisible).
let micOpen = false
const pageHidden = () => typeof document !== 'undefined' && document.visibilityState === 'hidden'
export function shouldWake({ mic = micOpen, state = sfx.sound.state, hidden = pageHidden() } = {}) {
  return !mic && !hidden && state !== 'running' && state !== 'none'
}
const onTouch = () => { if (!micOpen) sfx.resume() }
const onVisible = () => { if (document.visibilityState === 'visible' && shouldWake() && isIOSApp()) afterListening({ force: true }) }
function wakeOnTouch(on) {
  if (typeof document === 'undefined') return
  document[on ? 'addEventListener' : 'removeEventListener']('pointerdown', onTouch, { capture: true, passive: true })
  document[on ? 'addEventListener' : 'removeEventListener']('visibilitychange', onVisible)
}

function startScape(saga) {
  scapeSaga = saga
  if (!saga?.score || !audio.sfx || !audio.storySound) return null
  const ctx = sfx.context()
  const out = sfx.musicOut()
  if (!ctx || !out) return null
  // your own Spotify music takes the place of the score
  const music = !spotifyOn()
  const recorded = { ambience: (n) => loadBuffer(ctx, 'ambience', n), track: (id) => loadBuffer(ctx, 'track', id), sfx: (id) => loadBuffer(ctx, 'sfx', id) }
  const s = createSoundscape(ctx, out, { score: saga.score, music, seed: Date.now() % 9973, recorded, chase: music ? CHASE_TRACK[saga.id] : null, theme: music ? THEME_TRACK[saga.id] : null })
  s.start()
  return s
}

// Names from around you for stories on your own streets, from your position
// rounded to about a kilometre. Plain words if it takes more than 4 seconds.
let localWords = null
async function nearbyWords() {
  const here = rec.points.at(-1) || (store.located ? store.centre : null)
  if (!here) return wordsFrom({})
  const near = await Promise.race([api.nearby(here).catch(() => ({})), new Promise((r) => setTimeout(() => r({}), 4000))])
  return wordsFrom(near)
}

// Today's planned session, so the coach can say if an easy run is too quick
async function todaysTarget() {
  try {
    const { plan } = await api.plan()
    const s = plan ? nextSession(plan, toISO(Date.now())) : null
    const paces = plan?.fitness?.paces || trainingPaces(DEFAULT_5K_S)
    return { paces, target: s && s.date === toISO(Date.now()) ? { type: s.type, paceRange: s.paceRange } : null }
  } catch { return { paces: trainingPaces(DEFAULT_5K_S), target: null } }
}

/**
 * Start a mission's story and sound (at the start of a run, or straight after
 * the last episode when you say yes to the next one).
 */
function startMission(script) {
  // Stories on your own streets: fill in the real names (missions/local.js)
  if (script?.local) script = personalise(script, localWords || wordsFrom({}))
  setPrivateLines(!!script?.local) // lines naming places near you aren't kept on the server
  mission = script ? createMission(script, { paces: runPaces }) : null
  if (script) track('story_started', { mission: script.id, saga: script.saga || '', crew: inCrew() })
  const saga = script ? sagaById(script.saga) : null
  narrator = saga?.narrator || null
  level = 0
  episode = null
  missionOffer.value = null
  if (narrator) {
    prepareLines(missionLines(script, narrator, saga)) // in the background
    scapeScene = null
    scape = startScape(saga)
    // get the episode's recorded scenes ready while the title music plays
    const ctx = sfx.context()
    if (scape && ctx) for (const n of new Set(script.beats.map((b) => b.scene).filter((x) => x && AMBIENCE[x]))) loadBuffer(ctx, 'ambience', n)
    scape?.preload([...beatFx(script), ...script.beats.flatMap((b) => [b.spatial, b.scene]).filter(Boolean)]) // and its recorded cues and passing sounds
    episode = episodeLines(script, saga)
    // the cold open: title music, the episode's title, and what happened last time
    const s = scape
    if (s) enqueue(() => s.intro())
    sayLine(episode.title)
    sayLine(episode.previously)
  } else if (script?.beats.some((b) => b.scene)) {
    // a coach led story with places of its own: their sound, but no score
    scapeScene = null
    scape = startScape({ ...saga, score: saga?.score || 'none' })
    scape?.preload(script.beats.flatMap((b) => [b.spatial, b.scene]).filter(Boolean))
  }
  missionLive.value = mission ? mission.view() : null
}

// ---- after an episode: offer the next one ----
/** The offer on screen: { kind: 'next', question, options, remainingS, waitS } or null. */
export const missionOffer = ref(null)
const OFFER_S = 25
let offerTimer = 0
let nextScript = null

/** The episode after this one in its series, if there is one. */
export function nextEpisode(id) {
  for (const chain of Object.values(CHAINS)) {
    const i = chain.indexOf(id)
    if (i >= 0 && i < chain.length - 1) return missionById(chain[i + 1])
  }
  return null
}

function offerNext(script) {
  const next = nextEpisode(script.id)
  if (!next) return
  nextScript = next
  const ep = next.episode ? `episode ${next.episode}, ${next.title}` : next.title
  enqueue(async () => {
    if (!mission || mission.script.id !== script.id) return
    missionOffer.value = { kind: 'next', question: `Up next: ${next.title}. Keep going?`, options: [{ key: 'A', label: 'Yes, play it' }, { key: 'B', label: 'No thanks' }], remainingS: OFFER_S, waitS: OFFER_S }
    clearInterval(offerTimer)
    offerTimer = setInterval(() => {
      const o = missionOffer.value
      if (!o) return clearInterval(offerTimer)
      if (o.remainingS <= 1) { answerOffer('B', { quiet: true }); return }
      missionOffer.value = { ...o, remainingS: o.remainingS - 1 }
    }, 1000)
  })
  const ask = `Want to go straight into ${ep}? Say yes or no.`
  sayLine(narrator ? { text: ask, who: narrator } : ask)
  if (!audio.answerByVoice || !canListen() || pageHidden()) return // locked: no mic (it would switch the phone to record mode and stop the sound)
  enqueue(async () => {
    if (!missionOffer.value) return
    sfx.play('kudos', { wait: false })
    const key = await listenFor(missionOffer.value.options, { timeoutMs: Math.max(5000, (missionOffer.value.remainingS - 1) * 1000) })
    await afterListening()
    if (key && missionOffer.value) answerOffer(key)
  })
}

/** Yes (A) starts the next episode now, without stopping the run; no (B) carries on. */
export function answerOffer(key, { quiet = false } = {}) {
  if (!missionOffer.value) return
  clearInterval(offerTimer)
  stopMic()
  missionOffer.value = null
  if (key !== 'A' || !nextScript) {
    if (!quiet) say('No worries. Enjoy the rest of your run.')
    return
  }
  // close this episode (it counts, and unlocks the next), then on with the next
  const done = mission?.finish()
  if (done?.summary && done.summary.clockS >= 60) recordTry(done.summary)
  scape?.stop(2)
  scape = null
  runMusic?.stop(2)
  runMusic = null
  startMission(nextScript)
  if (!scape) runMusic = startRunMusic()
  nextScript = null
}

/** Call from the Start button tap (phones only allow sound after a tap). */
/** True when the run's music couldn't start because Spotify was asleep on this phone. */
export const musicWaiting = ref(false)

// A step that may hang on a phone (the iPhone sound mode, a slow network):
// carry on after ms with 'late' rather than wait for ever. Never throws.
const within = (p, ms) => Promise.race([Promise.resolve(p).catch(() => null), new Promise((r) => setTimeout(() => r('late'), ms))])

export async function beginRun(mode, { onError = () => {}, missionId = null, walk = null } = {}) {
  endRun()
  unlock()
  clearNowSound()
  // a mission that asks questions: ask for the microphone now, inside the tap
  const asks = missionId && missionById(missionId)?.beats.some((b) => b.options)
  if (asks && audio.answerByVoice && canListen()) primeListening()
  // One sound mode for the whole run: playback (ignores the silent switch) on
  // our own, or ambient alongside Spotify. Then the same tap wakes the sound.
  const session = setRunSession(audio.spotifyAutoplay && spotify.isLinked() ? 'ambient' : 'playback', { fresh: true })
  sfx.resume()
  // the iPhone app sets its own mode first, then the run's sounds start
  if ((await within(session, 3000)) === 'late') logTest('Problem', 'The sound mode took over 3 seconds to set. Carrying on')
  else logTest('Start', 'Sound mode set')
  // iPhone pauses web sound when the mic opens or a call comes in: wake it again
  clearInterval(keepAwake)
  wakeOnTouch(false)
  watchSprint()
  // If the phone stops the effects mid run (a notification, Siri, a call),
  // wake them; if they stay stopped, start them fresh (iPhone app). A tap
  // anywhere, or coming back to the app, wakes them too.
  let quiet = 0
  keepAwake = setInterval(() => {
    if (!shouldWake()) { quiet = 0; return }
    sfx.resume()
    if (++quiet >= 2 && isIOSApp()) { quiet = 0; afterListening({ force: true }) }
  }, 2000)
  wakeOnTouch(true)
  sfx.cue('start')
  if (audio.spotifyAutoplay && spotify.isLinked()) {
    musicWaiting.value = false
    spotify.startMusic({ context: audio.spotifyContext, shuffle: audio.shuffle }).catch((e) => {
      if (e.asleep) musicWaiting.value = true // the Play music button starts it, opening Spotify only then
      else onError(e.message)
    })
  }
  const today = await within(todaysTarget(), 5000)
  if (today === 'late') logTest('Problem', 'Today’s plan took over 5 seconds to load. Carrying on without it')
  const { paces, target } = today && today !== 'late' ? today : { paces: trainingPaces(DEFAULT_5K_S), target: null }
  runPaces = paces
  const script = missionId ? missionById(missionId) : null
  if (script?.local) {
    const words = await within(nearbyWords(), 5000)
    localWords = words && words !== 'late' ? words : null
  }
  startMission(script)
  if (script) logTest('Start', `Story loaded: ${script.title}`)
  // a Story Maker story plays like a mission, moving by place (storyMaker/walk.js)
  if (walk) {
    mission = walk
    setPrivateLines(!walk.shared) // lines naming places near you are only kept once the story is shared
    track('story_started', { mission: 'made', saga: 'storymaker', crew: false })
    // a made story gets a score too, picked by its mood, with its own cold open
    scapeScene = null
    scape = startScape({ id: 'storymaker', score: MADE_SCORE[walk.mood] || 'ember' })
    const s = scape
    if (s) enqueue(() => s.intro())
  }
  // no thriller score: Foothold's own tracks, unless Spotify is playing yours
  if (!scape) runMusic = startRunMusic()
  missionSpokeAt = -Infinity
  missionLive.value = mission ? mission.view() : null
  // the mission is the encouragement, so the coach's cheers step aside
  announcer = createAnnouncer(mission ? { ...audio, cheer: 'off' } : audio, { mode, target })
  lastStatus = rec.status
  loopWasReady = false
  stopWatch = watch(
    () => [rec.status, rec.elapsedS, rec.distanceM],
    ([status]) => {
      if (!announcer) return
      if (status !== lastStatus) {
        if (status === 'recording' && lastStatus === 'acquiring') say(announcer.start())
        else if (status === 'paused') { mission?.pause({ elapsedS: rec.elapsedS, distanceM: rec.distanceM }); sfx.cue('pause'); say(announcer.pause()) }
        else if (status === 'recording' && lastStatus === 'paused') { mission?.resume(); sfx.cue('resume'); say(announcer.resume()) }
        lastStatus = status
      }
      if (status === 'recording') {
        // A gentle double ping the moment the loop can close (same rule as the Record screen's hint)
        const ready = rec.distanceM > 400 && rec.toStartM != null && rec.toStartM <= 30
        if (ready && !loopWasReady) sfx.cue('loopReady')
        if (ready) loopWasReady = true
        else if (rec.toStartM == null || rec.toStartM > 60) loopWasReady = false // only ping again after heading away
        const last = rec.points[rec.points.length - 1]
        const live = { elapsedS: rec.elapsedS, distanceM: rec.distanceM, paceSPerKm: rec.paceSPerKm, toStartM: rec.toStartM, altM: smoothAlt(), here: last ? { lat: last.lat, lng: last.lng } : null, accuracyM: rec.accuracy }
        let loopSaid = false
        // every 20 seconds or so, what's around you (a park, a main road, shops)
        if (scape && probe && rec.elapsedS - probedAt >= 20) {
          probedAt = rec.elapsedS
          const near = probe(rec.points[rec.points.length - 1])
          if (near) scape.setSurroundings(near)
        }
        if (mission) {
          const out = mission.update(live)
          for (const e of out.events) {
            if (e.type === 'loop') loopSaid = true
            if (e.type === 'scene') { scapeScene = e.scene; scape?.setScene(e.scene) }
            if (e.type === 'spatial') scape?.spatial(e.name)
            if (scape) {
              level = intensityFor(e.type, level)
              scape.setIntensity(level)
            }
            // the thrillers' score marks chapters and endings itself
            if (MISSION_SFX[e.type] && !(narrator && ['chapter', 'finale'].includes(e.type))) sfx.cue(MISSION_SFX[e.type])
          }
          for (const line of out.lines) sayLine(line)
          if (out.events.some((e) => e.type === 'ask')) askAloud()
          answered(out.events)
          // the end of an episode: the end theme, then a teaser for the next one
          if (out.events.some((e) => e.type === 'finale')) {
            const s = scape
            if (s && (narrator || mission.script.made)) enqueue(() => s.outro())
            if (narrator) sayLine(episode?.next)
            offerNext(mission.script) // and ask if they'd like to keep going
          }
          if (out.lines.length) missionSpokeAt = rec.elapsedS
        }
        const busy = mission && (mission.view().kind === 'surge' || rec.elapsedS - missionSpokeAt < 20)
        for (const line of announcer.update(live)) {
          if (loopSaid && /^(About|Your loop)/.test(line)) continue // the mission just said it
          say(busy ? headline(line) : line)
        }
      }
      if (mission) missionLive.value = mission.view()
    },
  )
}

/**
 * Say the wrap-up line and stop listening. Music keeps playing for the
 * cool-down. Returns the mission's summary, if a mission was on.
 */
export function finishRun({ elapsedS, distanceM }) {
  if (announcer) sfx.cue('finish')
  let summary = null
  stopMic()
  if (mission) {
    const out = mission.finish()
    summary = out.summary
    for (const line of out.lines) sayLine(line)
    if (summary.clockS >= 60 && !summary.made) recordTry(summary) // any real try unlocks the next mission
    track('story_finished', { mission: summary.id || '', completed: !!summary.completed, minutes: Math.round(summary.clockS / 60) })
    if (inCrew()) sendProgress({ surges: summary.surgesDone, done: !!summary.completed, final: true })
  }
  if (announcer && distanceM > 50) say(announcer.finish({ elapsedS, distanceM }))
  const s = scape
  if (s) enqueue(() => s.stop(5)) // fades out after the last word
  scape = null
  const m = runMusic
  if (m) enqueue(() => m.stop(6))
  runMusic = null
  clearInterval(sprintClock)
  enqueue(async () => { clearInterval(keepAwake); wakeOnTouch(false); setRunSession(null) }) // after the last word
  stopListening()
  return summary
}

function stopListening() {
  clearInterval(offerTimer)
  missionOffer.value = null
  nextScript = null
  stopWatch?.()
  stopWatch = null
  announcer = null
  mission = null
  narrator = null
  missionLive.value = null
}

/** Leaving or discarding: stop talking straight away. */
export function endRun() {
  clearInterval(keepAwake)
  clearInterval(sprintClock)
  wakeOnTouch(false)
  setRunSession(null)
  stopMic()
  runMusic?.stop(0.6)
  runMusic = null
  scape?.stop(0.6)
  scape = null
  forgetLines()
  stopListening()
  hush()
  clear()
}
