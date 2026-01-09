import { createApp } from 'vue'

import App from './App.vue'
import Route from './router/Router'
//element-plus
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

const app = createApp(App)
app.use(Route)
app.use(ElementPlus)
app.mount('#app')
