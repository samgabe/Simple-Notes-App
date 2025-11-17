import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Createnote from '../views/Createnote.vue'
import Settings from '../views/Settings.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/Createnote', name: 'Createnote', component: Createnote },
  { path: '/Settings', name: 'Settings', component: Settings  },
]

export const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
