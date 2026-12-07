import { createRouter, createWebHistory } from 'vue-router'
import PathView from '../views/Path.vue'
import KonektivitasView from '../views/Konektivitas.vue'
// Tambahkan import file materi lain dari src/views/ di sini jika sudah dibuat

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            name: 'dashboard'
            // Ditampilkan langsung oleh App.vue
        },
        {
            path: '/materi',
            component: () => import('../Materi.vue'),
            redirect: '/materi/path',
            children: [
                {
                    path: 'path',
                    name: 'materi-path',
                    component: PathView
                },
                {
                    path: 'konektivitas',
                    name: 'materi-konektivitas',
                    component: KonektivitasView
                }
                // Tambahkan child route baru di sini untuk setiap file baru di src/views/
            ]
        }
    ]
})

export default router