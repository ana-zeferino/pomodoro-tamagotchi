import { Timer, STATE } from './timer.js'
import { Pet } from './pet.js'
import { store } from './store.js'
import { audio } from './audio.js'
import { settings } from './settings.js'

// ── Elementos ─────────────────────────────────────────────────────────────────
const canvas      = document.getElementById('screen')
const ctx         = canvas.getContext('2d')
const btnAction   = document.getElementById('btn-action')
const btnSkip     = document.getElementById('btn-skip')
const notif       = document.getElementById('notification')
const notifMsg    = document.getElementById('notification-msg')
const notifBtn    = document.getElementById('notification-btn')
const settingsPanel     = document.getElementById('settings-panel')
const valFocus    = document.getElementById('val-focus')
const valShort    = document.getElementById('val-short')
const valLong     = document.getElementById('val-long')
const volumeSlider = document.getElementById('volume-slider')

// ── Instâncias ────────────────────────────────────────────────────────────────
const pet = new Pet(store)

const timer = new Timer({
  onTick() {
    drawScreen()
  },

  onStateChange(state) {
    updateButtons(state)
    drawScreen()

    if (state === STATE.RUNNING)          pet.onTimerRunning()
    else if (state === STATE.PAUSED)      pet.onTimerPaused()
    else if (state === STATE.BREAK)       pet.onBreakRunning()
    else if (state === STATE.IDLE)        pet.onIdle()
  },

  onSessionComplete() {
    audio.alarm()
    pet.onSessionComplete()
    showNotification(
      'Sessão completa!\nHora de descansar 🎉',
      'Iniciar pausa',
      () => timer.startBreak()
    )
  },

  onBreakComplete() {
    audio.breakEnd()
    pet.onBreakComplete()
    showNotification(
      'Pausa acabou!\nHora de focar 💪',
      'Iniciar sessão',
      () => { hideNotification(); timer.startSession() },
      true // urgente — pisca
    )
  },
})

// ── Notificação ───────────────────────────────────────────────────────────────
function showNotification(msg, btnLabel, onConfirm, urgent = false) {
  notifMsg.textContent = msg
  notifBtn.textContent = btnLabel
  notif.className = urgent ? 'urgent' : ''
  notifBtn.onclick = () => { hideNotification(); onConfirm() }
  canvas.style.display = 'none'
}

function hideNotification() {
  notif.classList.add('hidden')
  canvas.style.display = 'block'
}

// Começa escondida
notif.classList.add('hidden')

// ── Settings: abrir/fechar ────────────────────────────────────────────────────
function openSettings() {
  valFocus.textContent  = settings.focusMinutes
  valShort.textContent  = settings.shortBreakMinutes
  valLong.textContent   = settings.longBreakMinutes
  volumeSlider.value    = Math.round(settings.volume * 100)
  settingsPanel.classList.remove('hidden')
}

function closeSettings() {
  settingsPanel.classList.add('hidden')
}

// Steppers de tempo
document.querySelectorAll('.step-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    audio.click()
    const key   = btn.dataset.key
    const delta = parseInt(btn.dataset.delta)
    if (key === 'focus') {
      settings.focusMinutes += delta
      valFocus.textContent = settings.focusMinutes
    } else if (key === 'short') {
      settings.shortBreakMinutes += delta
      valShort.textContent = settings.shortBreakMinutes
    } else if (key === 'long') {
      settings.longBreakMinutes += delta
      valLong.textContent = settings.longBreakMinutes
    }
    // Atualiza o timer se estiver idle
    if (timer.state === STATE.IDLE) drawScreen()
  })
})

// Slider de volume
volumeSlider.addEventListener('input', () => {
  audio.setVolume(volumeSlider.value / 100)
})

// Reset do pet (com confirmação)
document.getElementById('btn-reset-pet').addEventListener('click', () => {
  audio.click()
  if (!confirm('Resetar o pet? Ele volta a ser um ovo e perde todo o progresso.')) return
  timer.reset()
  pet.reset()
  closeSettings()
  drawScreen()
})

document.getElementById('btn-close-settings').addEventListener('click', () => {
  audio.click()
  closeSettings()
})

// ── Botões ────────────────────────────────────────────────────────────────────
document.getElementById('btn-settings').addEventListener('click', () => {
  audio.click()
  openSettings()
})

btnAction.addEventListener('click', () => {
  audio.click()
  if (timer.state === STATE.IDLE) {
    timer.startSession()
  } else {
    timer.pauseResume()
  }
})

btnSkip.addEventListener('click', () => {
  audio.click()
  const result = timer.skip()
  // Esconde antes: se o pet morrer, a notificação de morte deve continuar visível
  hideNotification()
  if (result === 'abandoned') pet.onSessionAbandoned()
})

// ── Botões: aparência por estado ──────────────────────────────────────────────
function updateButtons(state) {
  const isNotify = state === STATE.BREAK_NOTIFY || state === STATE.BREAK_END_NOTIFY

  btnAction.textContent = state === STATE.RUNNING ? '⏸' : '▶'
  btnAction.disabled    = isNotify
  btnSkip.disabled      = state === STATE.IDLE || isNotify
}

// ── Canvas: renderiza tela do device ─────────────────────────────────────────
function drawScreen() {
  const W = canvas.width, H = canvas.height

  // Limpa o canvas (transparente — fundo vem do screen_bg.png via CSS)
  ctx.clearRect(0, 0, W, H)

  // Pet (emoji placeholder — substituir por spritesheet)
  ctx.font = '40px serif'
  ctx.textAlign = 'center'
  ctx.fillText(pet.emoji, W / 2, 65)

  // Timer
  ctx.fillStyle = '#000'
  ctx.font = 'bold 13px monospace'
  ctx.textAlign = 'center'
  ctx.fillText(timer.formattedTime, W / 2, 103)

  // Tipo de sessão
  ctx.font = 'bold 7px monospace'
  ctx.fillStyle = timer.isBreak ? '#1a5c1a' : '#4a1a7a'
  const label = timer.isBreak ? 'PAUSA' : 'FOCO'
  ctx.fillText(label, W / 2, 117)

  // Happiness
  ctx.font = '10px serif'
  ctx.fillStyle = '#c084c8'
  ctx.fillText(pet.happinessHearts, W / 2, 133)
}

// Estado inicial
updateButtons(STATE.IDLE)
document.fonts.ready.then(() => drawScreen())

store.on('petEvolved', ({ stage }) => {
  audio.evolve()
  showNotification(`Evoluiu! 🎊\nEstágio ${stage}`, 'Incrível!', () => {})
})

store.on('petDied', () => {
  timer.reset()
  drawScreen()
  showNotification(
    'Seu pet morreu... 💀\nEle volta ao início.',
    'Recomeçar',
    () => { pet.reset(); drawScreen() }
  )
})
