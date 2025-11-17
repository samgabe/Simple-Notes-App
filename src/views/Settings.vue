<script setup>
import { ref } from 'vue'

const dark = ref(false)

const toggleDark = () => {
  dark.value = !dark.value

  if (dark.value) {
    document.documentElement.classList.add("dark")
  } else {
    document.documentElement.classList.remove("dark")
  }
}
</script>

<template>
  <div class="mt-10 space-y-4">
    <button 
      @click="toggleDark"
      class="px-4 py-2 bg-blue-500 text-white rounded"
    >
      Dark Mode: {{ dark ? "On" : "Off" }}
    </button>
  </div>
</template>
