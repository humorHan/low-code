// 组件Schema定义：管理组件类型、配置组件路径、默认属性
export const componentSchema = {
  button: {
    type: 'button',
    name: '按钮',
    index: () => import('@/materials/text/index.vue'),
    content: () => import('@/materials/text/content.vue'),
    style: () => import('@/materials/text/style.vue'),
    defaultProps: {
      text: '默认按钮',
      type: 'primary',
      size: 'medium',
      width: '100px',
      height: '40px',
      backgroundColor: '#409eff',
      color: '#fff',
    },
  },
}

// 组件列表（供左侧组件栏使用）
export const componentList = Object.values(componentSchema)
