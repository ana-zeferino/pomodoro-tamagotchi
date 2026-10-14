import { settings } from './settings.js'

// Estados possíveis do timer
export const STATE = {
  IDLE:            'IDLE',
  RUNNING:         'RUNNING',
  PAUSED:          'PAUSED',
  BREAK_NOTIFY:    'BREAK_NOTIFY',
  BREAK:           'BREAK',
  BREAK_END_NOTIFY:'BREAK_END_NOTIFY',
}

const LONG_BREAK_INTERVAL = 4

// Lê durações do settings em tempo de execução (reflete mudanças imediatas)
const duration = {
  get work()       { return settings.focusMinutes      * 60 },
  get shortBreak() { return settings.shortBreakMinutes * 60 },
  get longBreak()  { return settings.longBreakMinutes  * 60 },
}

export class Timer {
  constructor(callbacks = {}) {
    this.state        = STATE.IDLE
    this.remaining    = duration.work
    this.totalPomodoros = 0
    this._interval    = null
    this.cb           = callbacks     // { onTick, onStateChange, onSessionComplete, onBreakComplete }
  }

  // ── Ações públicas ──────────────────────────────────────────────────────────

  startSession() {
    if (this.state !== STATE.IDLE && this.state !== STATE.BREAK_END_NOTIFY) return
    this.remaining = duration.work
    this._setState(STATE.RUNNING)
    this._startTick()
  }

  pauseResume() {
    if (this.state === STATE.RUNNING) {
      this.remaining = Math.max(0, Math.ceil((this._endTime - Date.now()) / 1000))
      this._stopTick()
      this._setState(STATE.PAUSED)
    } else if (this.state === STATE.PAUSED) {
      this._setState(STATE.RUNNING)
      this._startTick()
    }
  }

  startBreak() {
    if (this.state !== STATE.BREAK_NOTIFY) return
    const isLong = this.totalPomodoros % LONG_BREAK_INTERVAL === 0
    this.remaining = isLong ? duration.longBreak : duration.shortBreak
    this._setState(STATE.BREAK)
    this._startTick()
  }

  skip() {
    const wasRunning = this.state === STATE.RUNNING || this.state === STATE.PAUSED
    const completedFraction = wasRunning
      ? 1 - this.remaining / duration.work
      : 0

    this._stopTick()
    this._setState(STATE.IDLE)
    this.remaining = duration.work

    // Só penaliza o pet se abandonou antes de 50%
    return wasRunning && completedFraction < 0.5 ? 'abandoned' : 'ok'
  }

  reset() {
    this._stopTick()
    this.remaining = duration.work
    this._setState(STATE.IDLE)
  }

  // ── Getters ─────────────────────────────────────────────────────────────────

  get formattedTime() {
    const m = Math.floor(this.remaining / 60).toString().padStart(2, '0')
    const s = (this.remaining % 60).toString().padStart(2, '0')
    return `${m}:${s}`
  }

  get isBreak() {
    return this.state === STATE.BREAK
  }

  // ── Internos ─────────────────────────────────────────────────────────────────

  _startTick() {
    this._stopTick()
    this._endTime = Date.now() + this.remaining * 1000
    this._interval = setInterval(() => this._tick(), 250)
  }

  _stopTick() {
    clearInterval(this._interval)
    this._interval = null
    this._endTime = null
  }

  _tick() {
    const now = Date.now()
    this.remaining = Math.max(0, Math.ceil((this._endTime - now) / 1000))
    this.cb.onTick?.(this.remaining, this.state)

    if (this.remaining > 0) return

    this._stopTick()

    if (this.state === STATE.RUNNING) {
      this.totalPomodoros++
      this._setState(STATE.BREAK_NOTIFY)
      this.cb.onSessionComplete?.()
    } else if (this.state === STATE.BREAK) {
      this._setState(STATE.BREAK_END_NOTIFY)
      this.cb.onBreakComplete?.()
    }
  }

  _setState(newState) {
    this.state = newState
    this.cb.onStateChange?.(newState)
  }
}
