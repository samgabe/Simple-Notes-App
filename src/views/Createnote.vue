<script setup>
import { ref } from 'vue'

const title = ref("")
const body = ref("")

const saveNote = () => {
  alert(`Saved: ${title.value} - ${body.value}`)
}
</script>

<template>
  <div class="max-w-lg mx-auto mt-10 space-y-4">
    <input 
      v-model="title"
      placeholder="Title"
      class="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
    />

    <textarea 
      v-model="body"
      placeholder="Write your note..."
      class="w-full p-2 border rounded h-32 dark:bg-gray-700 dark:text-white"
    ></textarea>

    <button 
      @click="saveNote"
      class="px-4 py-2 bg-blue-500 text-white rounded"
    >
      Save Note
    </button>
  </div>
</template>
