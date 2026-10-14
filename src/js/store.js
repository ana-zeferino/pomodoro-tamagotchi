// Persistência em localStorage + sistema de eventos interno
const PREFIX = 'pomotama_'
const listeners = {}

export const store = {
  get(key, defaultValue) {
    const raw = localStorage.getItem(PREFIX + key)
    return raw !== null ? JSON.parse(raw) : defaultValue
  },

  set(key, value) {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  },

  // Pub/sub leve para comunicação entre módulos sem acoplamento
  on(event, fn) {
    if (!listeners[event]) listeners[event] = []
    listeners[event].push(fn)
  },

  notify(event, data) {
    listeners[event]?.forEach(fn => fn(data))
  },
}
