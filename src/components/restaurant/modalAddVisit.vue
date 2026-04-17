<script setup>
import { ref, watch, computed } from 'vue'

const date = ref('')

const todayStr = computed(() => {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
})

const isDateNotInFuture = computed(() => {
  if (!date.value) return false
  return date.value <= todayStr.value
})
const rating = ref(0)
const comment = ref('')

const emit = defineEmits(['addVisit', 'close'])

const props = defineProps({
  isAddVisitModalOpen: {
    type: Boolean,
    required: true,
  },
  addVisitRestaurantId: {
    type: String,
    required: true,
  },
  addVisitRestaurantName: {
    type: String,
    required: true,
  },
  addVisitVisit: {
    type: Object,
    required: false,
  },
})

watch(
  () => [props.isAddVisitModalOpen, props.addVisitVisit],
  ([isOpen, visit]) => {
    if (isOpen && visit) {
      date.value = visit.date ? new Date(visit.date).toISOString().split('T')[0] : ''
      rating.value = visit.rating || 0
      comment.value = visit.comment || ''
    } else if (isOpen && !visit) {
      date.value = ''
      rating.value = 0
      comment.value = ''
    }
  },
  { immediate: true },
)

const addVisit = () => {
  if (!isDateNotInFuture.value) return
  emit('addVisit', {
    date: date.value,
    rating: rating.value,
    comment: comment.value,
  })
}

const closeAddVisitModal = () => {
  emit('close')
}
</script>

<template>
  <dialog class="modal" :class="{ 'modal-open': isAddVisitModalOpen }">
    <div class="modal-box animate-fade-in">
      <h2 class="text-2xl font-bold">
        {{ addVisitVisit ? 'Visit for' : 'Add a visit for' }} {{ addVisitRestaurantName }}
      </h2>
      <form @submit.prevent="addVisit">
        <div>
          <label for="date" class="text-primary">Date</label>
          <input
            type="date"
            id="date"
            v-model="date"
            class="input input-bordered w-full"
            :max="todayStr"
            :disabled="!!addVisitVisit"
          />
        </div>
        <div>
          <label for="rating" class="text-primary">Rating</label>
          <div class="badge badge-lg badge-outline badge-accent flex gap-1 items-center">
            <div class="rating rating-sm items-center">
              <input
                type="radio"
                name="rating-5"
                class="rating-hidden cursor-default pointer-events-none w-0"
                :checked="rating === 0"
                disabled
              />

              <input
                v-for="n in 5"
                :key="n"
                :value="n"
                v-model="rating"
                type="radio"
                name="rating-5"
                class="mask mask-star bg-warning cursor-default"
                :disabled="!!addVisitVisit"
              />
            </div>
          </div>
        </div>
        <div>
          <label for="comment" class="text-primary">Comment</label>
          <input
            type="text"
            id="comment"
            v-model="comment"
            class="input input-bordered w-full"
            :disabled="!!addVisitVisit"
          />
        </div>
        <button
          type="submit"
          class="btn btn-primary mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
          :disabled="!date || rating === 0 || !isDateNotInFuture"
          :hidden="addVisitVisit"
        >
          Add
        </button>
      </form>

      <div class="modal-action">
        <button class="btn" @click="closeAddVisitModal">Close</button>
      </div>
    </div>
  </dialog>
</template>
