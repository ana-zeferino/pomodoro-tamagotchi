import { settings } from './settings.js'

const BASE = './assets/sounds/'

const sounds = {
  alarm:     new Audio(BASE + 'alarm.mp3'),
  break_end: new Audio(BASE + 'break_end.mp3'),
  click:     new Audio(BASE + 'click.wav'),
  evolve:    new Audio(BASE + 'evolve.mp3'),
}

Object.values(sounds).forEach(a => a.load())

function play(name) {
  const audio = sounds[name]
  if (!audio) return
  audio.volume = settings.volume
  audio.currentTime = 0
  audio.play().catch(() => {})
}

export const audio = {
  alarm:    () => play('alarm'),
  breakEnd: () => play('break_end'),
  click:    () => play('click'),
  evolve:   () => play('evolve'),

  setVolume(v) {
    settings.volume = v
    Object.values(sounds).forEach(a => { a.volume = v })
  },
}
