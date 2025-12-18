import { markRaw } from 'vue'
import IndexComponent from './index.vue'
import StyleComponent from './style.vue'
import ContentComponent from './content.vue'

// TODO 补充ts
export default {
  name: 'text-to-image',
  title: '文本生成图片',
  w: 14,
  h: 56,
  index: {
    component: markRaw(IndexComponent),
    props: {}, // 组件基础props
  },
  style: {
    component: markRaw(StyleComponent),
    props: {
      // 默认样式配置
      backgroundColor: '#ffffff',
      headerColor: '#b8860b',
      color: '#333333',
      fontSize: '24px',
      letterSpacing: '2px',
      fontFamily: 'kaiti',
      lineHeight: '1.5',
      padding: '8px 16px',
    },
  },
  content: {
    component: markRaw(ContentComponent),
    props: {
      // 默认内容配置
      text: 'Hello, World!',
    },
  },
}
