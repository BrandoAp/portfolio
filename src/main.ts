import { createApp } from 'vue'
import App from './App.vue'
import { createAppRouter } from './router'
import './styles/main.css'

const router = createAppRouter()
const app = createApp(App).use(router)

// El HTML estático se ve hasta que la página está lista, y se reemplaza de una vez. No se hidrata
// porque el idioma guardado y el ancla de la URL pueden diferir de lo que se generó al compilar.
router.isReady().then(() => app.mount('#app'))
