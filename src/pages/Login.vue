<template>
  <div class="flex flex-col items-center justify-center h-screen gap-6">
    <img src="@/assets/ufood.svg" alt="Logo" class="w-40 h-40 object-contain" />
    <p class="text-lg text-gray-600">{{ subtitle }}</p>
    <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
      <legend class="fieldset-legend">{{ legendText }}</legend>

      <input
        v-if="!isLogin"
        type="text"
        required
        class="input"
        :class="{ 'input-error': !isNameValid }"
        placeholder="Name"
        v-model="form.name"
      />
      <label v-if="!isNameValid" class="label">
        <span class="label-text-alt text-error font-semibold"> Please enter your name. </span>
      </label>

      <input
        type="email"
        class="input"
        :class="{ 'input-error': !isEmailValid }"
        placeholder="Email"
        v-model="form.email"
      />
      <label v-if="!isEmailValid" class="label">
        <span class="label-text-alt text-error font-semibold">
          Please enter a valid email address.
        </span>
      </label>

      <input
        type="password"
        class="input"
        :class="{ 'input-error': !isPasswordValid || !isPasswordConfirmValid }"
        placeholder="Password"
        v-model="form.password"
      />

      <input
        v-if="!isLogin"
        type="password"
        class="input"
        :class="{ 'input-error': !isPasswordValid || !isPasswordConfirmValid }"
        placeholder="Confirm your password"
        v-model="form.passwordConfirm"
      />
      <label v-if="!isPasswordValid && isLogin" class="label">
        <span class="label-text-alt text-error font-semibold"> Please enter your password. </span>
      </label>
      <label v-if="!isPasswordValid && !isLogin" class="label">
        <span class="label-text-alt text-error font-semibold">
          Password must be at least 8 characters long.
        </span>
      </label>
      <label v-if="!isPasswordConfirmValid" class="label">
        <span class="label-text-alt text-error font-semibold"> Passwords do not match. </span>
      </label>

      <button class="btn btn-primary w-full mt-4" @click="formSubmit">{{ btnText }}</button>

      <p class="text-sm text-gray-500 mt-2">
        {{ subText }}
        <a @click="switchRegister()" href="#" class="text-primary hover:underline">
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

//Form data
const form = ref({
  name: '',
  email: '',
  password: '',
  passwordConfirm: '',
})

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

const switchRegister = () => {
  isLogin.value = !isLogin.value
  // Reset form and validation states when switching
  form.value = { name: '', email: '', password: '', passwordConfirm: '' }
  isEmailValid.value = true
  isPasswordValid.value = true
  isPasswordConfirmValid.value = true
  isNameValid.value = true
}

const formSubmit = () => {
  validateEmail()
  validatePassword()
  if (isLogin.value) {
    if (isEmailValid.value && isPasswordValid.value) {
      // Proceed with login
      console.log('Logging in with', form.value)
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
      // Proceed with signup
      console.log('Signing up with', form.value)
    }
  }
}
</script>
