<template>
  <div>
    <h2>Ajouter une visite</h2>
    <form>
      <div>
        <label for="date">Date</label>
        <input type="date" id="date" v-model="date" />
      </div>
    </form>
    <button @click="addVisit">Ajouter</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const date = ref('')
const rating = ref(0)
const comment = ref('')
const emit = defineEmits(['addVisit'])

const addVisit = () => {
  console.log(date.value)
  emit('addVisit', { date: date.value, rating: rating.value, comment: comment.value })
}
</script>
