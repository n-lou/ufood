/* import { computed } from 'vue'
import { addUserVisitForRestaurant } from '@/services/visits.service'
import ModalAddVisit from '@/components/restaurant/modalAddVisit.vue' */

export function useModalAddVisit(restaurantId, userId, date, rating, comment) {
  /* const userId = userStore.getUserId() */
  console.log(restaurantId, userId, date, rating, comment)
  /* const submit = async () => {
        if (isUpdate.value) {
            return { 
                result: await updateBoard(board.id, form.value.name, form.value.description) 
            }
        } else {
            return {
                result: await createBoard(form.value.name, form.value.description, userId)
            }
        }
    } */

  return {
    /* isUpdate,
        submit */
  }
}
