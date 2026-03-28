<script setup>
import { ref, computed, onMounted } from 'vue'
import FollowerItem from './FollowerItem.vue'
import { getFollowersAndFollowing, followUser, unfollowUser } from '@/services/users.service.js'
import { userStore } from '@/stores/userStore'

const activeTab = ref('followers')
const isLoading = ref(false)

const followers = computed(() => userStore.followers || [])
const following = computed(() => userStore.following || [])
const userId = computed(() => userStore.user?.id)

const loadFollows = async () => {
  if (!userId.value) return
  isLoading.value = true
  try {
    const res = await getFollowersAndFollowing(userId.value)
    userStore.setFollowersAndFollowing(res.data)
  } catch (error) {
    console.error('Failed to load followers/following:', error)
  } finally {
    isLoading.value = false
  }
}

const onFollow = async (user) => {
  await followUser(user.id)
  await loadFollows()
}

const onUnfollow = async (user) => {
  await unfollowUser(user.id)
  await loadFollows()
}

onMounted(loadFollows)
</script>

<template>
  <div class="flex flex-col gap-6 w-full">
    <div role="tablist" class="tabs tabs-bordered w-full">
      <button
        role="tab"
        class="tab flex-1 transition-all"
        :class="{ 'tab-active font-bold text-primary': activeTab === 'followers' }"
        @click="activeTab = 'followers'"
      >
        Followers
      </button>
      <button
        role="tab"
        class="tab flex-1 transition-all"
        :class="{ 'tab-active font-bold text-primary': activeTab === 'following' }"
        @click="activeTab = 'following'"
      >
        Following
      </button>
    </div>

    <div class="max-h-[50vh] overflow-y-auto px-2">
      <div v-if="isLoading" class="py-8 text-center text-base-content/50">Loading...</div>

      <template v-else>
        <div v-if="activeTab === 'followers'">
          <div v-if="followers.length > 0" class="space-y-2">
            <FollowerItem
              v-for="follower in followers"
              :key="follower.id"
              :user="follower"
              :isFollowing="false"
              @follow="onFollow"
            />
          </div>
          <div v-else class="flex flex-col items-center justify-center py-12 text-base-content/40">
            <p class="text-sm font-medium italic">You don't have any followers yet!</p>
          </div>
        </div>

        <div v-else>
          <div v-if="following.length > 0" class="space-y-2">
            <FollowerItem
              v-for="user in following"
              :key="user.id"
              :user="user"
              :isFollowing="true"
              @unfollow="onUnfollow"
            />
          </div>
          <div v-else class="flex flex-col items-center justify-center py-12 text-base-content/40">
            <p class="text-sm font-medium italic">You are not following anyone yet!</p>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>
