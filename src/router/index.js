import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import Materi from '../views/Materi.vue'
import Path from '../views/Path.vue'
import Konektivitas from '../views/Konektivitas.vue'
import Latihan from '../views/Latihan.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView
  },
  {
    path: '/materi',
    component: Materi,
    redirect: '/materi/path',
    children: [
      {
        path: 'path',
        name: 'Path',
        component: Path,
        meta: { title: 'Path & Lintasan Graf' }
      },
      {
        path: 'konektivitas',
        name: 'Konektivitas',
        component: Konektivitas,
        meta: { title: 'Konektivitas Graf' }
      },
      {
        path: 'latihan',
        name: 'Latihan',
        component: Latihan,
        meta: { title: 'Contoh Soal, Simulasi & Kuis' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
