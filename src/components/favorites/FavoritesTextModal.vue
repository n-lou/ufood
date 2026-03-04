<script setup>
import { ref, watch } from 'vue'
const props = defineProps({
  modalTitle: { type: String, default: '' },
  modalModel: { type: String, default: '' },
  modalActionLabel: { type: String, default: '' },
})

const dialogRef = ref(null)
const emit = defineEmits(['confirm', 'update:modalModel'])
const localValue = ref(props.modalModel)
watch(
  () => props.modalModel,
  (newValue) => {
    localValue.value = newValue
  },
)

const showModal = () => dialogRef.value?.showModal()
const closeModal = () => dialogRef.value?.close()

defineExpose({ showModal, closeModal })
</script>

<template>
  <dialog ref="dialogRef" class="modal">
    <div class="modal-box">
      <h3 class="text-lg font-bold">{{ modalTitle }}</h3>
      <input
        v-model="localValue"
        type="text"
        placeholder="List name..."
        class="input input-bordered w-full mt-4"
        @keyup.enter="emit('confirm', localValue)"
      />
      <div class="modal-action">
        <form method="dialog">
          <button class="btn">Cancel</button>
        </form>
        <button type="button" class="btn btn-primary" @click="emit('confirm', localValue)">
          {{ modalActionLabel }}
        </button>
      </div>
    </div>
  </dialog>
</template>

<style scoped></style>
