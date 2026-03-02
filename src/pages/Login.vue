<template>
  <div class="flex flex-col items-center justify-center h-screen gap-6">
    <img src="@/assets/ufood.svg" alt="Logo" class="w-40 h-40 object-contain" />
    <div v-if="isLoggedIn">
      <p class="text-md text-gray-600">You are currently logged in.</p>

      <RouterLink to="/" class="btn btn-primary w-full shadow-lg mt-2">
        Continue as {{ userStore.name }}
      </RouterLink>

      <div class="text-center mt-2">
        <span class="text-sm text-gray-600">Not you? </span>
        <button
          @click="handleSignOut"
          class="text-sm font-bold text-primary hover:underline transition-all cursor-pointer"
        >
          Log out
        </button>
      </div>
    </div>
    <div v-else>
      <p class="text-lg text-gray-600 text-center">{{ subtitle }}</p>
      <fieldset
        class="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4"
        :disabled="isLoading"
      >
        <legend class="fieldset-legend">{{ legendText }}</legend>

        <input
          v-if="!isLogin"
          type="text"
          class="input"
          :class="{ 'input-error': !isNameValid }"
          placeholder="Name"
          v-model="form.name"
        />
        <span v-if="!isNameValid" class="label label-text-alt text-error font-semibold">
          Please enter your name.
        </span>

        <div v-if="isRegisterSuccess" class="alert alert-success py-2 px-4 mb-4 shadow-md">
          <div class="flex items-center gap-2">
            <CircleCheck :size="50" />
            <span class="text-sm font-medium"
              >Account created successfully! Please log in to continue.</span
            >
          </div>
        </div>

        <input
          class="input"
          :class="{ 'input-error': !isEmailValid }"
          placeholder="Email"
          v-model="form.email"
        />
        <span v-if="!isEmailValid" class="labal label-text-alt text-error font-semibold">
          Please enter a valid email address.
        </span>

        <input
          type="password"
          id="password"
          name="password"
          class="input"
          :class="{ 'input-error': !isPasswordValid || !isPasswordConfirmValid }"
          placeholder="Password"
          v-model="form.password"
        />

        <input
          v-if="!isLogin"
          type="password"
          id="passwordConfirm"
          class="input"
          :class="{ 'input-error': !isPasswordValid || !isPasswordConfirmValid }"
          placeholder="Confirm your password"
          v-model="form.passwordConfirm"
        />
        <!-- Error message for empty password -->
        <ErrorMsg v-if="!isPasswordValid && isLogin"> Please enter your password. </ErrorMsg>

        <!-- Error message for password too short -->
        <ErrorMsg v-if="!isPasswordValid && !isLogin">
          Password must be at least 8 characters long.
        </ErrorMsg>

        <!-- Error message for passwords don't match -->
        <ErrorMsg v-if="!isPasswordConfirmValid"> Passwords do not match.</ErrorMsg>

        <!-- Error message for log in failure -->
        <ErrorMsg v-if="isLoginError"> Invalid email or password. Please try again. </ErrorMsg>

        <!-- Error message for register failure -->
        <ErrorMsg v-if="isRegisterError">
          Email already in use or server error. Please try again.
        </ErrorMsg>

        <button class="btn btn-primary w-full mt-4" @click="formSubmit">{{ btnText }}</button>

        <p class="text-sm text-gray-500 mt-2">
          {{ subText }}
          <a @click="switchRegister()" href="#" class="text-primary hover:underline">
            {{ linkBtnText }}</a
          >
        </p>
      </fieldset>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { login, register } from '@/services/auth.service.js'
import { useRouter } from 'vue-router'
import Cookies from 'js-cookie'
import { CircleCheck } from 'lucide-vue-next'
import { userStore } from '@/stores/userStore'
import ErrorMsg from '@/components/login/ErrorMsg.vue'

//Router instance for navigation after login/register
const router = useRouter()

//State to toggle between login and register
const isLogin = ref(true)
//Loading state for login/register process
const isLoading = ref(false)
//Computed property to check if user is logged in
const isLoggedIn = computed(() => userStore.isLoggedIn)

//Text under the logo
const subtitle = computed(() =>
  isLogin.value ? 'Please log in to continue' : 'Create an account to get started',
)
//Text in the fieldset legend
const legendText = computed(() => (isLogin.value ? 'Log in' : 'Register'))
//Text in the submit button
const btnText = computed(() => (isLogin.value ? 'Log in' : 'Register'))
//Text in the link button
const linkBtnText = computed(() => (isLogin.value ? 'Register' : 'Log in'))
//Text under the submit button
const subText = computed(() =>
  isLogin.value ? "Don't have an account? " : 'Already have an account? ',
)

//Validation states
const isEmailValid = ref(true)
const isPasswordValid = ref(true)
const isPasswordConfirmValid = ref(true)
const isNameValid = ref(true)
const isLoginError = ref(false)
const isRegisterError = ref(false)
const isRegisterSuccess = ref(false)

//Form data
const form = ref({
  name: '',
  email: '',
  password: '',
  passwordConfirm: '',
})

//Validation functions
const validateEmail = () => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  isEmailValid.value = emailRegex.test(form.value.email)
}

const validatePassword = () => {
  if (isLogin.value) {
    isPasswordValid.value = form.value.password.trim() !== ''
  } else {
    isPasswordValid.value = form.value.password.trim() !== '' && form.value.password.length >= 8
  }
}

const validatePasswordConfirm = () => {
  isPasswordConfirmValid.value =
    form.value.password.trim() !== '' && form.value.password === form.value.passwordConfirm
}

const validateName = () => {
  isNameValid.value = form.value.name.trim() !== ''
}

// Function to switch between login and register modes
const switchRegister = () => {
  isLogin.value = !isLogin.value
  form.value = { name: '', email: '', password: '', passwordConfirm: '' }
  isEmailValid.value = true
  isPasswordValid.value = true
  isPasswordConfirmValid.value = true
  isNameValid.value = true

  isLoginError.value = false
  isRegisterError.value = false
}

// Function to handle form submission for both login and register
const formSubmit = () => {
  validateEmail()
  validatePassword()
  if (isLogin.value) {
    if (isEmailValid.value && isPasswordValid.value) {
      handleLogin()
    }
  } else {
    if (isPasswordValid.value) {
      validatePasswordConfirm()
    }
    validateName()
    if (
      isEmailValid.value &&
      isPasswordValid.value &&
      isPasswordConfirmValid.value &&
      isNameValid.value
    ) {
      handleRegister()
    }
  }
}

// Functions to handle sigin and register processes
const handleLogin = async () => {
  try {
    isLoading.value = true
    const response = await login(form.value)
    isLoginError.value = false
    Cookies.set('token', response.data.token, { expires: 7, sameSite: 'strict', secure: false })
    userStore.setUser(response.data)
    router.push({ name: 'Home' })
  } catch {
    isLoginError.value = true
  } finally {
    isLoading.value = false
  }
}

const handleRegister = async () => {
  try {
    isLoading.value = true
    await register(form.value)
    isRegisterError.value = false
    isRegisterSuccess.value = true
    switchRegister()
  } catch {
    isRegisterError.value = true
  } finally {
    isLoading.value = false
  }
}

const handleSignOut = () => {
  userStore.clearUser()
  Cookies.remove('token')
  router.push({ name: 'Login' })
}
</script>
