import { createRouter, createWebHistory } from 'vue-router'
import PathView from '../views/Path.vue'
import KonektivitasView from '../views/Konektivitas.vue'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        // Otomatis arahkan halaman awal (/) ke /path
        { path: '/', redirect: '/path' },
        { path: '/path', component: PathView },
        { path: '/konektivitas', component: KonektivitasView }
    ]
})

export default router
