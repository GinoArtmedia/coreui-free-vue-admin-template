import axios from 'axios'

const INDEX_URL = '/ashia/index.php'
const APP_VERSION = window.APP_VERSION // siempre definida

/**
 * callBackend:
 * Envia una petición POST a ace_starter usando la convención clásica:
 *
 *  c = controlador (string)
 *  m = método dentro del controlador (string)
 *  p = parámetros (array u objeto)
 */
export async function callBackend({ c, m, p = null } = {}) {
  if (!c || typeof c !== 'string') throw new Error("callBackend: parámetro 'c' string obligatorio")
  if (!m || typeof m !== 'string') throw new Error("callBackend: parámetro 'm' string obligatorio")

  const form = new URLSearchParams()

  // Controlador y método siempre requeridos
  form.append('c', c)
  form.append('m', m)

  // Parámetros p[]
  if (p) {
    if (Array.isArray(p)) {
      p.forEach((value, index) => {
        form.append(`p[${index}]`, value ?? '')
      })
    } else if (typeof p === 'object') {
      Object.entries(p).forEach(([key, value]) => {
        form.append(`p[${key}]`, value ?? '')
      })
    }
  }

  // Adjuntamos la versión
  form.append('v', APP_VERSION)

  const response = await axios.post(INDEX_URL, form, {
    headers: { 'X-Requested-With': 'XMLHttpRequest' },
  })

  return response.data
}
