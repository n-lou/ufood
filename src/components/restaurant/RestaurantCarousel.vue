<script setup>
defineProps(['pictures'])
</script>

<template>
  <div class="carousel h-fit w-full rounded-lg">
    <template v-for="(picture, index) in pictures" :key="index">
      <div :id="`slide${index + 1}`" class="carousel-item relative h-fit w-full">
        <img :src="picture" class="aspect-video w-full object-cover" />
        <div
          class="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between"
        >
          <a :href="`#slide${index === 0 ? pictures.length : index}`" class="btn btn-circle"
            >&lt;</a
          >
          <a :href="`#slide${index === pictures.length - 1 ? 1 : index + 2}`" class="btn btn-circle"
            >&gt;</a
          >
        </div>
      </div>
    </template>
  </div>
</template>
