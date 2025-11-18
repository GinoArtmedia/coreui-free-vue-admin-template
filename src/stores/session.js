import { defineStore } from 'pinia'
import axios from 'axios'

const APP_VERSION = window.APP_VERSION || 'V_DEVELOPMENT'
const INDEX_URL = '/ashia/index.php'

export const useSessionStore = defineStore('session', {
  state: () => ({
    user: null,
    loading: false,
    error: null,
  }),

  actions: {
    /**
     * LOGIN: valida credenciales en plugin_login->check_login()
     * y luego carga los datos de sesión reales con session_data().
     */
    async login(username, password) {
      this.loading = true
      this.error = null

      try {
        // 1️⃣ Llamada de login clásico (ace_starter->check_login())
        const form = new URLSearchParams()
        form.append('user', username)
        form.append('pass', password)
        if (APP_VERSION) {
          form.append('v', APP_VERSION)
        }

        const res = await axios.post(INDEX_URL, form, {
          headers: { 'X-Requested-With': 'XMLHttpRequest' },
        })

        const data = res.data || {}

        if (!data.logged) {
          this.error = data.error || 'Credenciales inválidas'
          this.user = null
          return false
        }

        // 2️⃣ Cargar datos de sesión reales desde plugin_login->session_data()
        const ok = await this.loadSessionData()
        if (!ok) {
          this.error = 'No se ha podido obtener la sesión tras el login'
          return false
        }

        return true
      } catch (e) {
        this.error = e.message
        this.user = null
        return false
      } finally {
        this.loading = false
      }
    },

    /**
     * loadSessionData(): obtiene la información de sesión
     * desde plugin_login->session_data()
     */
    async loadSessionData() {
      this.loading = true
      this.error = null

      try {
        const form = new URLSearchParams()
        form.append('c', 'login')
        form.append('m', 'session_data')
        if (APP_VERSION) {
          form.append('v', APP_VERSION)
        }

        const res = await axios.post(INDEX_URL, form, {
          headers: { 'X-Requested-With': 'XMLHttpRequest' },
        })

        const data = res.data || {}

        if (!data.logged) {
          this.user = null
          return false
        }

        this.user = data.user || null
        return !!this.user
      } catch (e) {
        this.user = null
        return false
      } finally {
        this.loading = false
      }
    },

    /**
     * logout(): cierra sesión vía plugin_login->logout()
     */
    async logout() {
      try {
        const form = new URLSearchParams()
        form.append('c', 'login')
        form.append('m', 'logout')
        if (APP_VERSION) {
          form.append('v', APP_VERSION)
        }

        await axios.post(INDEX_URL, form, {
          headers: { 'X-Requested-With': 'XMLHttpRequest' },
        })
      } catch (e) {
        // ignoramos errores de logout
      } finally {
        this.user = null
        this.error = null
      }
    },
  },
})
