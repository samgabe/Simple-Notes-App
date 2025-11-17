<script setup>
import { ref } from 'vue'
import NoteCard from '../components/NoteCard.vue'

// In a real app, use Pinia or API.
// Here we store notes locally for learning.
const notes = ref([
  { id: 1, title: "Shopping List", body: "Milk, bread, eggs" },
  { id: 2, title: "Ideas", body: "Build a Vue project" }
])
</script>

<template>
  <div class="grid gap-4 mt-6">
    <NoteCard 
      v-for="note in notes" 
      :key="note.id" 
      :title="note.title" 
      :body="note.body" 
    />
  </div>
</template>
