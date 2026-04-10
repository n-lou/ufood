<script setup>
import { userStore } from '@/stores/userStore.js'
import { useRoute } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()
const isOtherUser = computed(
  () => String(route.params.id) !== String(userStore.userId) && userStore.userId !== null,
)

defineProps({
  favorite: { type: Object, required: true },
})
const emit = defineEmits(['open', 'rename', 'delete'])
</script>

<template>
  <div class="flex items-center justify-between w-full pr-1">
    <a class="text-primary flex-1 overflow-hidden min-w-0" @click="emit('open', favorite)">{{
      favorite.title
    }}</a>
    <button
      class="btn btn-ghost btn-xs text-primary hover:text-primary-focus p-1 ml-1 shrink-0"
      v-if="!isOtherUser"
      @click.stop="emit('rename', favorite)"
    >
      rename
    </button>
    <button
      class="btn btn-ghost btn-xs text-red-500 hover:text-red-700 p-1 ml-1 shrink-0"
      v-if="!isOtherUser"
      @click.stop="emit('delete', favorite.id)"
    >
      🗑️
    </button>
  </div>
</template>
