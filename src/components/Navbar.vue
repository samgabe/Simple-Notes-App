<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <nav class="flex gap-6 bg-gray-100 dark:bg-gray-800 p-4 shadow">
    <button @click="router.push('/')" class="hover:underline">Home</button>
    <button @click="router.push('/create')" class="hover:underline">Create Note</button>
    <button @click="router.push('/settings')" class="hover:underline">Settings</button>
  </nav>
</template>
