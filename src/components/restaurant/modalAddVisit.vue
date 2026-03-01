<template>
  <!-- MODALE AJOUTER OU MODIFIER UNE LISTE -->
  <dialog class="modal" :class="{ 'modal-open': isAddVisitModalOpen }">
    <div class="modal-box animate-fade-in">
      <h2>Ajouter une visite</h2>
      <form>
        <div>
          <label for="date">Date</label>
          <input type="date" id="date" v-model="date" />
        </div>
      </form>
      <button @click="addVisit">Ajouter</button>

      <div class="modal-action">
        <button class="btn" @click="closeAddVisitModal">Fermer</button>
      </div>
    </div>
  </dialog>
</template>

<script setup>
import { ref } from 'vue'
const date = ref('')
const rating = ref(0)
const comment = ref('')
const emit = defineEmits(['addVisit', 'close'])

/* const props =  */ defineProps({
  isAddVisitModalOpen: {
    type: Boolean,
    required: true,
  },
})

const addVisit = () => {
  console.log(date.value)
  emit('addVisit', { date: date.value, rating: rating.value, comment: comment.value })
}

const closeAddVisitModal = () => {
  emit('close')
}
</script>
