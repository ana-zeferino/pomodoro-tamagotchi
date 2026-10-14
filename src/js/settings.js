import { store } from './store.js'

const DEFAULTS = {
  focusMinutes:      25,
  shortBreakMinutes:  5,
  longBreakMinutes:  15,
  volume:           0.3,
}

export const settings = {
  get focusMinutes()      { return store.get('cfg_focus',      DEFAULTS.focusMinutes) },
  get shortBreakMinutes() { return store.get('cfg_short',      DEFAULTS.shortBreakMinutes) },
  get longBreakMinutes()  { return store.get('cfg_long',       DEFAULTS.longBreakMinutes) },
  get volume()            { return store.get('cfg_volume',     DEFAULTS.volume) },

  set focusMinutes(v)      { store.set('cfg_focus',  clamp(v, 1, 60)) },
  set shortBreakMinutes(v) { store.set('cfg_short',  clamp(v, 1, 30)) },
  set longBreakMinutes(v)  { store.set('cfg_long',   clamp(v, 1, 60)) },
  set volume(v)            { store.set('cfg_volume', clamp(v, 0, 1)) },
}

function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v))
}
