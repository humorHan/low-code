// src/shims-vue.d.ts
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  // 匹配 Vue 组件的类型，避免 any 隐式类型
  const component: DefineComponent<{}, {}, any>
  export default component
}
