<script setup>
import { ref } from 'vue'
import FollowerItem from './FollowerItem.vue'
import { followUser, unfollowUser } from '@/services/users.service.js'
import { userStore } from '@/stores/userStore'

defineProps({
  followers: { type: Array, default: () => [] },
  following: { type: Array, default: () => [] },
})

const activeTab = ref('followers')

const amIFollowing = (id) => {
  return userStore.following.some((u) => u.id === id)
}

const handleFollowAction = async (targetUser) => {
  try {
    if (amIFollowing(targetUser.id)) {
      await unfollowUser(targetUser.id)
      userStore.removeFollowing(targetUser.id)
    } else {
      await followUser(targetUser.id)
      userStore.addFollowing(targetUser)
    }
  } catch (error) {
    console.error('Error on following action:', error)
  }
}
</script>

<template>
  <div class="flex flex-col gap-6 w-full">
    <div role="tablist" class="tabs tabs-bordered w-full">
      <button
        role="tab"
        class="tab flex-1"
        :class="{ 'tab-active font-bold text-primary': activeTab === 'followers' }"
        @click="activeTab = 'followers'"
      >
        Followers ({{ followers.length }})
      </button>
      <button
        role="tab"
        class="tab flex-1"
        :class="{ 'tab-active font-bold text-primary': activeTab === 'following' }"
        @click="activeTab = 'following'"
      >
        Following ({{ following.length }})
      </button>
    </div>

    <div class="max-h-[50vh] overflow-y-auto px-2">
      <div v-if="activeTab === 'followers'">
        <div v-if="followers.length > 0" class="space-y-3">
          <FollowerItem
            v-for="person in followers"
            :key="person.id"
            :user="person"
            :isFollowing="amIFollowing(person.id)"
            :isSelf="person.id === userStore.userId"
            @toggle-follow="handleFollowAction(person)"
          />
        </div>
        <div v-else class="text-center py-10 opacity-50 italic">You don't have any followers.</div>
      </div>

      <div v-else>
        <div v-if="following.length > 0" class="space-y-3">
          <FollowerItem
            v-for="person in following"
            :key="person.id"
            :user="person"
            :isFollowing="amIFollowing(person.id)"
            :isSelf="person.id === userStore.userId"
            @toggle-follow="handleFollowAction(person)"
          />
        </div>
        <div v-else class="text-center py-10 opacity-50 italic">You're following no one yet!</div>
      </div>
    </div>
  </div>
</template>
