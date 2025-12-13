import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router/index'
import './style/common.scss'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

import { GridLayout, GridItem } from 'grid-layout-plus'

const app = createApp(App)

// 3. 全局注册
app.component('GridLayout', GridLayout)
app.component('GridItem', GridItem)

app.use(router)
app.use(createPinia())
app.use(ElementPlus)

app.mount('#app')
