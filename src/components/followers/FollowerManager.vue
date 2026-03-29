<script setup>
import { ref } from 'vue'
import FollowerList from './FollowerList.vue'

const props = defineProps({
  followers: {
    type: Array,
    default: () => [],
  },
  following: {
    type: Array,
    default: () => [],
  },
})

const followerModalRef = ref(null)

const openFollowerModal = () => {
  followerModalRef.value?.showModal()
}

defineExpose({ openFollowerModal })
</script>

<template>
  <dialog ref="followerModalRef" class="modal">
    <div
      class="modal-box w-full max-w-lg bg-base-100 shadow-2xl rounded-2xl overflow-hidden border border-base-200 p-0"
    >
      <header class="flex items-center justify-between px-8 py-6 w-full border-b border-base-200">
        <div class="flex flex-col">
          <h1 class="text-xl font-bold text-base-content tracking-tight">Network</h1>
        </div>
        <form method="dialog">
          <button class="btn btn-ghost btn-circle btn-sm text-base-content/40 hover:text-error">
            ✕
          </button>
        </form>
      </header>

      <div class="p-8">
        <FollowerList :followers="props.followers" :following="props.following" />
      </div>
    </div>
    <form method="dialog" class="modal-backdrop">
      <button>close</button>
    </form>
  </dialog>
</template>
