import { markRaw } from 'vue'
import { defineStore } from 'pinia'
// 导入内置组件
import { ButtonIndex, ButtonStyle, ButtonContent } from '@/lowcode-components/button/index'

export const useLowcodeStore = defineStore('lowcode', {
  state: () => ({
    // 所有组件的Schema配置（统一格式）
    componentSchemas: {
      button: {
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
      },
    },
    // 画布布局（grid-layout-plus格式）
    gridLayout: [],
    // 画布组件的具体数据（key: 组件ID, value: 配置）
    componentsData: {},
    // 当前选中的组件ID
    activeComponentId: null,
    // 左侧组件列表
    componentList: ['button'],
  }),
  actions: {
    // 从画布删除组件
    deleteComponentFromCanvas(id: string) {
      // 删除布局项
      this.gridLayout = this.gridLayout.filter((item) => item.id !== id)
      // 删除组件数据
      delete this.componentsData[id]
      // 如果删除的是选中组件，清空选中状态
      if (this.activeComponentId === id) {
        this.activeComponentId = null
      }
    },
    // 添加组件到画布
    addComponentToCanvas(componentName: string) {
      const id = `comp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
      const schema = this.componentSchemas[componentName]

      const w = schema.w || 6 // 默认宽度
      const h = schema.h || 6 // 默认高度

      // 添加布局项
      this.gridLayout.push({
        id,
        x: 0,
        y: this.gridLayout.length * 2, // 垂直排列
        w,
        h,
        i: id,
        componentName,
      })

      // 初始化组件数据
      this.componentsData[id] = {
        index: { ...schema.index.props },
        style: { ...schema.style.props },
        content: { ...schema.content.props },
      }

      // 选中刚添加的组件
      this.selectComponent(id)
    },
    // 更新组件配置
    updateComponentConfig(id, type, props) {
      if (this.componentsData[id]) {
        this.componentsData[id][type] = { ...this.componentsData[id][type], ...props }
      }
    },
    // 选中组件
    selectComponent(id) {
      this.activeComponentId = id
    },
    // 组件调整大小
    componentResize(id, newW, newH) {
      this.gridLayout = this.gridLayout.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            w: newW,
            h: newH,
          }
        }
        return item
      })
    },
    // 清空选中
    clearSelect() {
      this.activeComponentId = null
    },
  },
})
