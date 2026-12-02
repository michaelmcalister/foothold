// The newer mission series, each in its own file: its episodes, cast, cover
// look and recorded sound prompts (pure data, so the app and the worker can
// both use it). thrillers.js, cast.js and audio/library.js take them from
// here. A series with no episodes yet is left out.
import * as deepcover from './deepcover.js'
import * as timerunners from './timerunners.js'
import * as velocity from './velocity.js'
import * as penrith from './penrith.js'
import * as twocities from './twocities.js'
import * as bondi from './bondi.js'
import * as druitt from './druitt.js'
import * as sydney from './sydney.js'
import * as tiger from './tiger.js'
import * as mahogany from './mahogany.js'
import * as catalpa from './catalpa.js'
import * as minmin from './minmin.js'
import * as opal from './opal.js'
import * as tunnels from './tunnels.js'
import * as canberra from './canberra.js'
import * as panther from './panther.js'
import * as hawkesbury from './hawkesbury.js'
import * as nugget from './nugget.js'
import * as gathering from './gathering.js'
import * as yourpatch from './yourpatch.js'
import * as maheno from './maheno.js'
import * as staircase from './staircase.js'

import { SHEETS, applySheet } from '../sound/index.js'

const ALL = [deepcover, timerunners, velocity, penrith, twocities, bondi, druitt, sydney, tiger, mahogany, catalpa, minmin, opal, tunnels, canberra, panther, hawkesbury, nugget, gathering, yourpatch, maheno, staircase]
// each series' sound sheet (missions/sound) adds its scenes, cues and passing sounds
for (const sh of SHEETS) { const series = ALL.find((x) => x.SAGA.id === sh.series); if (series) applySheet(series, sh) }
export const SERIES = ALL.filter((s) => s.EPISODES.length)
