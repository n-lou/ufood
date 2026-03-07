<script setup>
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
      @click.stop="emit('rename', favorite)"
    >
      rename
    </button>
    <button
      class="btn btn-ghost btn-xs text-red-500 hover:text-red-700 p-1 ml-1 shrink-0"
      @click.stop="emit('delete', favorite.id)"
    >
      🗑️
    </button>
  </div>
</template>

<style scoped></style>
