<script setup>
defineProps(['pictures'])

const handleScroll = (event, slideNum) => {
  event.preventDefault() // Prevents the page from jumping to the anchor link

  const slide = document.getElementById(`slide${slideNum}`)
  if (slide) {
    slide.scrollIntoView({
      behavior: 'smooth', // Makes the transition smooth
      block: 'nearest', // Aligns the element at the nearest vertical position, preventing vertical jump
      inline: 'center', // Aligns the element in the center of the viewport horizontally
    })
  }
}
</script>

<template>
  <div>
    <div class="carousel h-fit w-full rounded-lg">
      <template v-for="(picture, index) in pictures" :key="index">
        <div :id="`slide${index + 1}`" class="carousel-item relative h-fit w-full">
          <img :src="picture" class="aspect-video w-full object-cover" />
          <div
            class="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between"
          >
            <a
              href="#"
              @click="handleScroll($event, index === 0 ? pictures.length : index)"
              class="btn btn-circle"
              >&lt;</a
            >
            <a
              href="#"
              @click="handleScroll($event, index === pictures.length - 1 ? 1 : index + 2)"
              class="btn btn-circle"
              >&gt;</a
            >
          </div>
        </div>
      </template>
    </div>
    <!-- Dots under -->
    <!-- <div class="flex w-full justify-center gap-2 py-2">
      <template v-for="(picture, index) in pictures" :key="index">
        <a
          href="#"
          @click="handleScroll($event, index + 1)"
          class="btn btn-xs btn-circle btn-outline w-2 h-2"
        ></a>
      </template>
    </div> -->
  </div>
</template>
