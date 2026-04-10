<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  user: {
    type: Object,
    required: true,
  },
  isFollowing: {
    type: Boolean,
    default: false,
  },
  isSelf: {
    type: Boolean,
    default: false,
  },
})

const router = useRouter()

const goToProfile = () => {
  router.push(`/user/${props.user.id}`)
}

const emit = defineEmits(['toggle-follow'])

const clickFollowButton = (event) => {
  event.stopPropagation()
  emit('toggle-follow')
}
</script>

<template>
  <div class="flex items-center justify-between group py-2 cursor-pointer" @click="goToProfile">
    <div class="flex items-center gap-4">
      <div class="avatar shrink-0">
        <div
          class="w-12 h-12 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2 overflow-hidden shadow-sm"
        >
          <img
            :src="
              props.user.avatar ||
              'https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp'
            "
            :alt="props.user.name"
            class="w-full h-full object-cover"
            referrerpolicy="no-referrer"
          />
        </div>
      </div>
      <div class="flex flex-col min-w-0">
        <span class="text-sm font-semibold text-base-content truncate">{{ props.user.name }}</span>
        <span class="text-xs text-base-content/60 truncate"
          >@{{ props.user.handle || props.user.name.replace(/\s+/g, '').toLowerCase() }}</span
        >
      </div>
    </div>

    <div v-if="!props.isSelf">
      <button
        v-if="!props.isFollowing"
        class="btn btn-primary btn-sm rounded-xl px-4 normal-case font-bold transition-all active:scale-95"
        @click="clickFollowButton"
      >
        Follow
      </button>

      <button
        v-else
        class="btn btn-outline btn-sm rounded-xl px-4 normal-case font-bold transition-all active:scale-95 hover:btn-error hover:text-white group/btn"
        @click="clickFollowButton"
      >
        {{ !props.isFollowing ? 'Following' : 'Unfollow' }}
      </button>
    </div>
  </div>
</template>
