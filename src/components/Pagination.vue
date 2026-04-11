<script setup>
import { onMounted, ref } from 'vue'
const moreToLoad = ref(true)
let pageLoaded = 0
const props = defineProps({
  loadMore: {
    type: Function,
    default: () => {},
    required: true,
  },
  viewMoreText: {
    type: String,
    default: 'Load more',
  },
  pageSize: {
    type: Number,
    default: 1,
  },
})

onMounted(() => {
  pageLoaded = 0
  onLoadMore()
})

const onLoadMore = async () => {
  let matched = 0
  let lastLoadCount = 0
  do {
    var loadResponse = await props.loadMore(pageLoaded++, props.pageSize)
    matched += loadResponse.nMatch
    lastLoadCount = loadResponse.nLoad
  } while (lastLoadCount > 0 && matched < props.pageSize)
  if (lastLoadCount === 0) moreToLoad.value = false
}
const forceLoadMore = async () => {
  await onLoadMore()
}

defineExpose({
  moreToLoad,
  forceLoadMore,
})
</script>

<template>
  <div class="w-full flex-col flex gap-4" data-testid="pagination">
    <slot />
    <button
      v-if="moreToLoad"
      class="w-full btn m-1 btn-primary btn-soft"
      @mousedown.prevent
      @click="onLoadMore"
    >
      {{ props.viewMoreText }}
    </button>
  </div>
</template>
