<template>
  <Transition
    enter-active-class="transform transition ease-out duration-200"
    enter-from-class="translate-x-full opacity-0"
    enter-to-class="translate-x-0 opacity-100"
    leave-active-class="transform transition ease-in duration-200"
    leave-from-class="translate-x-0 opacity-100"
    leave-to-class="translate-x-full opacity-0"
  >
    <div
      v-if="visible"
      role="alert"
      class="fixed inset-x-0 top-4 z-50 flex justify-end px-4 sm:px-6"
    >
      <div
        class="flex max-w-sm items-start gap-3 rounded-lg border border-base-300 bg-base-100 px-4 py-3 shadow-lg"
        :class="alertClass"
      >
        <span class="text-sm font-medium">{{ message }}</span>
        <button
          v-if="dismissible"
          type="button"
          class="ml-2 inline-flex h-6 w-6 items-center justify-center rounded-full text-base-content/60 hover:text-base-content/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-base-100"
          aria-label="Close"
          @click="close"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  // Error message to display in the toast
  message: {
    type: String,
    default: '',
  },
  // Whether the toast can be closed by the user
  dismissible: {
    type: Boolean,
    default: true,
  },
  // Controls visibility from the parent (e.g. via toastStore.show)
  show: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close'])

const visible = ref(props.show)

watch(
  () => props.show,
  (val) => {
    visible.value = val
  },
)

watch(
  () => props.message,
  (val) => {
    if (val) visible.value = true
  },
)

const alertClass = computed(() => 'bg-error text-error-content')

function close() {
  visible.value = false
  emit('close')
}
</script>
