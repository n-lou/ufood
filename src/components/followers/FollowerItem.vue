<script setup>
defineProps({
  user: {
    type: Object,
    required: true,
  },
  isFollowing: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['follow', 'unfollow'])
</script>

<template>
  <div class="flex items-center justify-between group py-2">
    <div class="flex items-center gap-4">
      <div class="avatar shrink-0">
        <div
          class="w-12 h-12 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2 overflow-hidden shadow-sm"
        >
          <img
            :src="
              user.avatar ||
              'https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp'
            "
            :alt="user.name"
            class="w-full h-full object-cover"
            referrerpolicy="no-referrer"
          />
        </div>
      </div>
      <div class="flex flex-col min-w-0">
        <span class="text-sm font-semibold text-base-content truncate">{{ user.name }}</span>
        <span class="text-xs text-base-content/60 truncate">{{ user.handle }}</span>
      </div>
    </div>
    <button
      v-if="!isFollowing"
      class="btn btn-outline btn-primary btn-sm rounded-xl px-4 normal-case font-bold transition-all active:scale-95"
      @click="emit('follow', user)"
    >
      Follow back
    </button>
    <button
      v-else
      class="btn btn-outline btn-sm rounded-xl px-4 normal-case font-bold transition-all active:scale-95"
      @click="emit('unfollow', user)"
    >
      Following
    </button>
  </div>
</template>
