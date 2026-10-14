export const STAGE = { EGG: 0, BABY: 1, TEEN: 2, ADULT: 3 }
export const PET_STATE = {
  IDLE:    'idle',
  FOCUSED: 'focused',
  HAPPY:   'happy',
  TIRED:   'tired',
  SAD:     'sad',
  DEAD:    'dead',
}

const STAGE_THRESHOLDS = [0, 5, 20, 50]  // pomodoros totais para cada estágio
const MAX_HAPPINESS    = 5
const MAX_ABANDON_STREAK = 3

// Emojis placeholder — serão substituídos pelos sprites PNG quando você enviar os assets
const STAGE_EMOJI = ['🥚', '🐣', '🐥', '🐔']

export class Pet {
  constructor(store) {
    this.store     = store
    this.stage          = store.get('stage',          STAGE.EGG)
    this.happiness      = store.get('happiness',      0)
    this.abandonStreak  = store.get('abandonStreak',  0)
    this.totalPomodoros = store.get('totalPomodoros', 0)
    this.state          = PET_STATE.IDLE
    this._happyTimer    = null
  }

  // ── Reações aos eventos do timer ────────────────────────────────────────────

  onTimerRunning() {
    this._setState(PET_STATE.FOCUSED)
  }

  onTimerPaused() {
    this._setState(PET_STATE.IDLE)
  }

  onSessionComplete() {
    this.totalPomodoros++
    this.happiness     = Math.min(MAX_HAPPINESS, this.happiness + 1)
    this.abandonStreak = 0
    this._checkEvolution()
    this._setState(PET_STATE.HAPPY)
    this._save()

    clearTimeout(this._happyTimer)
    this._happyTimer = setTimeout(() => this._setState(PET_STATE.TIRED), 3000)
  }

  onBreakComplete() {
    this._setState(PET_STATE.IDLE)
  }

  onSessionAbandoned() {
    if (this.happiness > 0) {
      this.happiness--
      this.abandonStreak = 0
    } else {
      this.abandonStreak++
    }

    if (this.abandonStreak >= MAX_ABANDON_STREAK) {
      this._die()
      return
    }

    this._setState(PET_STATE.SAD)
    this._save()

    clearTimeout(this._happyTimer)
    this._happyTimer = setTimeout(() => this._setState(PET_STATE.IDLE), 3000)
  }

  _die() {
    this._save()
    this._setState(PET_STATE.DEAD)
    this.store.notify('petDied', {})
  }

  onBreakRunning() {
    this._setState(PET_STATE.TIRED)
  }

  onIdle() {
    this._setState(PET_STATE.IDLE)
  }

  reset() {
    clearTimeout(this._happyTimer)
    this.stage          = STAGE.EGG
    this.happiness      = 0
    this.abandonStreak  = 0
    this.totalPomodoros = 0
    this._save()
    this._setState(PET_STATE.IDLE)
  }

  // ── Getters ─────────────────────────────────────────────────────────────────

  get emoji() {
    return STAGE_EMOJI[this.stage]
  }

  get happinessHearts() {
    return '❤️'.repeat(this.happiness) + '🖤'.repeat(MAX_HAPPINESS - this.happiness)
  }

  get isGrayscale() {
    return this.happiness === 0
  }

  get isDead() {
    return this.state === PET_STATE.DEAD
  }

  // ── Internos ─────────────────────────────────────────────────────────────────

  _setState(newState) {
    this.state = newState
    this.store.notify('petState', { state: newState, stage: this.stage })
  }

  _checkEvolution() {
    for (let s = STAGE_THRESHOLDS.length - 1; s >= 0; s--) {
      if (this.totalPomodoros >= STAGE_THRESHOLDS[s]) {
        if (s > this.stage) {
          this.stage = s
          this.store.notify('petEvolved', { stage: s })
        }
        break
      }
    }
  }

  _save() {
    this.store.set('stage',          this.stage)
    this.store.set('happiness',      this.happiness)
    this.store.set('abandonStreak',  this.abandonStreak)
    this.store.set('totalPomodoros', this.totalPomodoros)
  }
}
