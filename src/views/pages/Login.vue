<template>
  <div class="wrapper min-vh-100 d-flex flex-row align-items-center">
    <CContainer>
      <CRow class="justify-content-center">
        <CCol :md="8">
          <CCardGroup>
            <CCard class="p-4">
              <CCardBody>
                <CForm @submit.prevent="handleSubmit">
                  <h1>Login</h1>
                  <p class="text-body-secondary">
                    Introduzca sus credenciales para acceder a ASHIA
                  </p>

                  <CInputGroup class="mb-3">
                    <CInputGroupText>
                      <CIcon icon="cil-user" />
                    </CInputGroupText>
                    <CFormInput v-model="username" placeholder="Usuario" autocomplete="username" />
                  </CInputGroup>

                  <CInputGroup class="mb-4">
                    <CInputGroupText>
                      <CIcon icon="cil-lock-locked" />
                    </CInputGroupText>
                    <CFormInput
                      v-model="password"
                      type="password"
                      placeholder="Contraseña"
                      autocomplete="current-password"
                    />
                  </CInputGroup>

                  <CRow>
                    <CCol :xs="6">
                      <CButton type="submit" color="primary" class="px-4" :disabled="submitting">
                        {{ submitting ? 'Entrando...' : 'Entrar' }}
                      </CButton>
                    </CCol>
                    <CCol :xs="6" class="text-right">
                      <!-- Opcional: recuperar contraseña, etc. -->
                      <CButton color="link" class="px-0" disabled> ¿Olvidó su contraseña? </CButton>
                    </CCol>
                  </CRow>

                  <CAlert v-if="errorMessage" color="danger" class="mt-3">
                    {{ errorMessage }}
                  </CAlert>
                </CForm>
              </CCardBody>
            </CCard>

            <CCard class="text-white bg-primary py-5" style="width: 44%">
              <CCardBody class="text-center">
                <div>
                  <h2>ASHIA</h2>
                  <p>Sistema de ayuda a la codificación y análisis de información asistencial.</p>
                  <CButton color="light" variant="outline" class="mt-3" disabled>
                    Acceso restringido
                  </CButton>
                </div>
              </CCardBody>
            </CCard>
          </CCardGroup>
        </CCol>
      </CRow>
    </CContainer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useSessionStore } from '@/stores/session'

const router = useRouter()
const session = useSessionStore()

const username = ref('')
const password = ref('')
const submitting = ref(false)
const errorMessage = ref('')

const handleSubmit = async () => {
  errorMessage.value = ''
  submitting.value = true

  try {
    const ok = await session.login(username.value, password.value)

    if (ok) {
      // Ajusta la ruta si usas otra principal
      router.push('/dashboard')
    } else errorMessage.value = session.error || 'Credenciales inválidas'
  } catch (e) {
    console.error(e)
    errorMessage.value = 'Error al conectar con el servidor'
  } finally {
    submitting.value = false
  }
}
</script>
