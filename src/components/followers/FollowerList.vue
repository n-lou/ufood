<script setup>
import { ref } from 'vue'
import FollowerItem from './FollowerItem.vue'

const activeTab = ref('followers')

// Mock data
const followers = [
  {
    name: 'Alice Johnson',
    handle: '@alice_j',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBpCK_uFDQW0ZVROPNRrpRHAa83Bd1jRGgkXEfp5GOKhW7gs3F6iuB4fanvdng9v1rkTvpI2_WRLimULkI9oymRrJ-1vcmZehwRGzwCJg17jA0RP9CwqdMZXTX5YSw96gS9U2Qibw-XjklGB-WpNqUkacdl0gQfZlfhPjqbOiL-1rB_E54wdTEG6pavL4fZjBTzryzeF4lsipX8MPdUdw25brCche9CL6_eeUOWFlvvXbXc55_rksOoJA7Lf6xVUCk2zwwvC09-JUc',
  },
  {
    name: 'Marcus Chen',
    handle: '@m_chen_designs',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD7XS2EwhPKysU63hLOViVOxPcppyOCWOe84N16FXorkc9-qk7V5WawUMmrEnPqk8rO3Rp5mam72WjwY1pGHPUe3bvgojDSBymE6WqIRWdB9gnHe8iF4b3-Cn5RFM2guzNJyFMLSvpoXNN2W9DJ_W3l8XeBa2oLcN22KXFmAVGfW5LRzfqjbTaZBAJJKdLsS0PZuJoNmTytueoYtR1fR1vunN3wEcQABR280l_FIUsxX0Z7xHYQ3DQH65qH_GzhPDBETS4D9xYu7s4',
  },
  {
    name: 'Elena Rodriguez',
    handle: '@elena_rod',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBC0QjvRXdHDv_IRCMvKHFxmLFZMJL3fP5BZ0BJvDv1Pi7Im1Y5fx0fsMWC3Y9hFA3tPbMyCju3OzhThBvyOrI4q_LCyQ1n5hLF5SL6zLEzi0KgU7VnPE_RchKg7v5FfFCW-qKjp4qNyVuwStytImNog75P7tTsSpYHU7j-qeui__MWKinYsHZGcGOLkFZ46fxKoP35h-VMJ-Q8hcGSB8Iy4oFTAIoR71oT7CpK1fKaDQiTuphFkskTbcxjQUdkYxpu2N9Qkmm6XSk',
  },
  {
    name: 'Julian Vance',
    handle: '@jvance_creative',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCXTcKsgGPnpDq1JO07uO0yDpk1x723do5BxdAoZzfQtD2wDbVBCdNAH29fhAn2UDHaK_wSsUsrcJ1DLEjaD6D6tOWm6TUq6ozh8VIOcZaNJ7i5lAGDRqWJSIqT2a5lH9O92pu56vPmzdk8vO58nJxf3oQJvQagmpzq8baNRC2fyFOFD4uuvZJ4Xu4oeDKSvga7IHReh8PyQmj-dZwh0TBrtJ3aEegVkCofNTvgov1omDCOxL6OBa6zFBj-ytTUWOGf4wJuBGpYyDA',
  },
  {
    name: 'Sarah Miller',
    handle: '@sarah_m',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBYweDfAvKFcIH27WzG_rILuyLtS2-K3j0jGJKxjTne43RdWP3KE6PRAJmPWVt-FhUKu1MCyhDGJGRAvm2DC9uVH8G10yRGzmrV9kHEktNgSu_tc_7mb9wQXThmBGhePf24GjKhLMYepfiL9qSmK8uYELMJ2Hi9J1UDms3BOSyhAK79m4ayy9_6BcvclhlLkvMcQ1_4L3mh4o7q-xZoT8KCW5rGWM-He4bFL5QLbrNvUDv4dOHqMmu6r2RWGS3EtN0dKIHPGxOtkss',
  },
]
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
      <div v-if="activeTab === 'followers'" class="space-y-2">
        <FollowerItem v-for="follower in followers" :key="follower.handle" :user="follower" />
      </div>
      <div v-else class="flex flex-col items-center justify-center py-12 text-base-content/40">
        <p class="text-sm font-medium italic">You are not following anyone yet.</p>
      </div>
    </div>
  </div>
</template>
