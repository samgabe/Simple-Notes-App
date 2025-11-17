<script setup>
defineProps({
  title: String,
  body: String
})
</script>

<template>
  <div class="p-4 bg-white dark:bg-gray-800 shadow rounded-xl">
    <h2 class="text-lg font-bold">{{ title }}</h2>
    <p class="text-gray-600 dark:text-gray-300">{{ body }}</p>
  </div>
</template>
