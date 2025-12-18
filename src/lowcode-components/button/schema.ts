import { markRaw } from 'vue'
import IndexComponent from './index.vue'
import StyleComponent from './style.vue'
import ContentComponent from './content.vue'

export default {
  name: 'button',
  title: '按钮',
  index: {
    component: markRaw(IndexComponent),
    props: {}, // 组件基础props
  },
  style: {
    component: markRaw(StyleComponent),
    props: {
      // 默认样式配置
      backgroundColor: '#409eff',
      color: '#fff',
      fontSize: '12px',
      padding: '8px 16px',
      borderRadius: 4,
    },
  },
  content: {
    component: markRaw(ContentComponent),
    props: {
      // 默认内容配置
      text: '默认按钮',
    },
  },
}
