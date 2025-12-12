import { createApp } from 'vue'
import App from './App.vue'
import router from './router/index'
// 1. 导入Grid组件

import { GridLayout, GridItem } from 'grid-layout-plus'

const app = createApp(App)

// 3. 全局注册
app.component('GridLayout', GridLayout)
app.component('GridItem', GridItem)
app.use(router)

console.log('已注册组件：', app.component('GridLayout'))

app.mount('#app')
