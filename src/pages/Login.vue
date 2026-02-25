<template>
  <div class="flex flex-col items-center justify-center h-screen gap-6">
    <img src="@/assets/ufood.svg" alt="Logo" class="w-40 h-40 object-contain" />
    <p class="text-lg text-gray-600">{{ subtitle }}</p>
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

      <div v-if="isSignupSuccess" class="alert alert-success py-2 px-4 mb-4 shadow-md">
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
      <span
        v-if="!isPasswordValid && isLogin"
        class="label label-text-alt text-error font-semibold"
      >
        Please enter your password.
      </span>

      <!-- Error message for password too short -->
      <span
        v-if="!isPasswordValid && !isLogin"
        class="label label-text-alt text-error font-semibold"
      >
        Password must be at least 8 characters long.
      </span>

      <!-- Error message for passwords don't match -->
      <span v-if="!isPasswordConfirmValid" class="label label-text-alt text-error font-semibold">
        Passwords do not match.
      </span>

      <!-- Error message for login failure -->
      <span v-if="isLoginError" class="label label-text-alt text-error font-semibold">
        Invalid email or password.
      </span>

      <!-- Error message for sign up failure -->
      <span v-if="isSignupError" class="label label-text-alt text-error font-semibold">
        Email already in use or server error. Please try again.
      </span>

      <button class="btn btn-primary w-full mt-4" @click="formSubmit">{{ btnText }}</button>

      <p class="text-sm text-gray-500 mt-2">
        {{ subText }}
        <a @click="switchSignUp()" href="#" class="text-primary hover:underline">
          {{ linkBtnText }}</a
        >
      </p>
      <p v-if="isLogin" class="text-sm text-gray-500 mt-1">
        Just browsing?
        <RouterLink to="/" class="text-primary hover:underline">Continue as guest</RouterLink>
      </p>
    </fieldset>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { login, signup } from '@/services/auth.service.js'
import { useRouter } from 'vue-router'
import Cookies from 'js-cookie'
import { CircleCheck } from 'lucide-vue-next'

//Router instance for navigation after login/signup
const router = useRouter()

//State to toggle between login and signup
const isLogin = ref(true)
//Text under the logo
const subtitle = computed(() =>
  isLogin.value ? 'Please log in to continue' : 'Create an account to get started',
)
//Text in the fieldset legend
const legendText = computed(() => (isLogin.value ? 'Login' : 'Sign Up'))
//Text in the submit button
const btnText = computed(() => (isLogin.value ? 'Log in' : 'Sign Up'))
//Text in the link button
const linkBtnText = computed(() => (isLogin.value ? 'Sign Up' : 'Log in'))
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
const isSignupError = ref(false)
const isSignupSuccess = ref(false)

//Loading state for login/signup process
const isLoading = ref(false)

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

// Function to switch between login and signup modes
const switchSignUp = () => {
  isLogin.value = !isLogin.value
  form.value = { name: '', email: '', password: '', passwordConfirm: '' }
  isEmailValid.value = true
  isPasswordValid.value = true
  isPasswordConfirmValid.value = true
  isNameValid.value = true

  isLoginError.value = false
  isSignupError.value = false
}

// Function to handle form submission for both login and signup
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
      handleSignup()
    }
  }
}

// Functions to handle login and signup processes
const handleLogin = async () => {
  try {
    isLoading.value = true
    const response = await login(form.value)
    isLoginError.value = false
    setTokenAndRedirect(response.data.token)
  } catch {
    isLoginError.value = true
  } finally {
    isLoading.value = false
  }
}

const handleSignup = async () => {
  try {
    isLoading.value = true
    await signup(form.value)
    isSignupError.value = false
    isSignupSuccess.value = true
    switchSignUp()
  } catch {
    isSignupError.value = true
  } finally {
    isLoading.value = false
  }
}

//Function to add token to cookies and redirect to home page after successful login/signup
const setTokenAndRedirect = (token) => {
  Cookies.set('auth_token', token, { expires: 7, sameSite: 'strict' })
  router.push({ name: 'Home' })
}
</script>
