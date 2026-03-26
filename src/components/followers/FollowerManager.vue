<script setup>
import { ref } from 'vue'
import { X } from 'lucide-vue-next'

const activeTab = ref('followers')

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
  <div class="min-h-screen flex items-center justify-center p-4 bg-gray-50">
    <!-- Modal Backdrop -->
    <div class="fixed inset-0 bg-black/20 backdrop-blur-sm z-0"></div>

    <!-- Social Network Modal -->
    <div
      class="relative z-10 w-full max-w-lg bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-100"
    >
      <!-- TopAppBar Navigation -->
      <header
        class="flex items-center justify-between px-8 py-6 w-full bg-white border-b border-gray-100"
      >
        <div class="flex flex-col">
          <h1 class="text-xl font-bold text-gray-900 tracking-tight">Network</h1>
          <p class="text-xs text-gray-500 font-medium">Manage your circle</p>
        </div>
        <button class="btn btn-ghost btn-circle btn-sm text-gray-400 hover:text-[#d32f2f]">
          <X :size="20" />
        </button>
      </header>

      <nav class="flex px-8 gap-8 bg-gray-50/50">
        <button
          @click="activeTab = 'followers'"
          class="py-4 text-sm font-semibold tracking-tight transition-all relative"
          :class="
            activeTab === 'followers' ? 'text-[#d32f2f]' : 'text-gray-500 hover:text-[#d32f2f]'
          "
        >
          Followers
          <div
            v-if="activeTab === 'followers'"
            class="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-[#d32f2f] rounded-full"
          ></div>
        </button>
        <button
          @click="activeTab = 'following'"
          class="py-4 text-sm font-medium tracking-tight transition-all relative"
          :class="
            activeTab === 'following' ? 'text-[#d32f2f]' : 'text-gray-500 hover:text-[#d32f2f]'
          "
        >
          Following
          <div
            v-if="activeTab === 'following'"
            class="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-[#d32f2f] rounded-full"
          ></div>
        </button>
      </nav>

      <div class="p-8 max-h-[500px] overflow-y-auto">
        <div v-if="activeTab === 'followers'" class="space-y-6">
          <div
            v-for="follower in followers"
            :key="follower.handle"
            class="flex items-center justify-between group"
          >
            <div class="flex items-center gap-4">
              <div class="relative">
                <img
                  :src="follower.avatar"
                  :alt="follower.name"
                  class="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                  referrerpolicy="no-referrer"
                />
              </div>
              <div class="flex flex-col">
                <span class="text-sm font-semibold text-gray-900">{{ follower.name }}</span>
                <span class="text-xs text-gray-500">{{ follower.handle }}</span>
              </div>
            </div>
            <button
              class="px-4 py-2 text-xs font-bold text-[#d32f2f] border border-[#d32f2f]/20 rounded-xl hover:bg-[#d32f2f]/5 transition-colors active:scale-95"
            >
              Follow back
            </button>
          </div>
        </div>
        <div v-else class="flex flex-col items-center justify-center py-12 text-gray-400">
          <p class="text-sm">You are not following anyone yet.</p>
        </div>
      </div>
    </div>
  </div>
</template>
