import { ref } from 'vue'
import { addUserVisitForRestaurant } from '@/services/visits.service'
import ModalAddVisit from '@/components/restaurant/modalAddVisit.vue'
import { userStore } from '@/stores/userStore'

export function useModalAddVisit() {
  const userId = userStore.getUserId()

  const isAddVisitModalOpen = ref(false)
  const addVisitRestaurantId = ref(null)
  const addVisitRestaurantName = ref(null)
  const addVisitVisit = ref(null)

  const openAddVisitModal = (data) => {
    isAddVisitModalOpen.value = true
    addVisitRestaurantId.value = data.restaurantId
    addVisitRestaurantName.value = data.restaurantName
    addVisitVisit.value = data.visit
  }

  const closeAddVisitModal = () => {
    isAddVisitModalOpen.value = false
  }

  const submit = async (formData) => {
    try {
      const result = await addUserVisitForRestaurant(userId, addVisitRestaurantId.value, {
        date: formData.date,
        rating: formData.rating,
        comment: formData.comment,
      })
      closeAddVisitModal()

      return result
    } catch (error) {
      return {
        error: error.response.data.message,
      }
    }
  }

  return {
    isAddVisitModalOpen,
    addVisitRestaurantId,
    addVisitRestaurantName,
    openAddVisitModal,
    closeAddVisitModal,
    addVisitVisit,
    ModalAddVisit,
    submit,
  }
}
