import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router' // 1. Impor router

const app = createApp(App)

app.use(router) // 2. Gunakan router
app.mount('#app')
