import { markRaw } from 'vue'
import ButtonIndex from '@/lowcode-components/button/index.vue'
import ButtonStyle from '@/lowcode-components/button/style.vue'
import ButtonContent from '@/lowcode-components/button/content.vue'

export default {
  name: 'button',
  label: '按钮',
  index: {
    component: markRaw(ButtonIndex),
    props: {}, // 组件基础props
  },
  style: {
    component: markRaw(ButtonStyle),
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
    component: markRaw(ButtonContent),
    props: {
      // 默认内容配置
      text: '默认按钮',
    },
  },
}
