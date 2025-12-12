<template>
  <div class="grid-layout-container" @dragover.prevent @drop="handleDrop">
    <GridLayout
      v-model:layout="layout"
      :col-num="12"
      :row-height="30"
      :is-draggable="true"
      :is-resizable="true"
      :margin="[10, 10]"
      :use-css-transforms="true"
    >
      <GridItem
        v-for="item in layout"
        :key="item.i"
        :x="item.x"
        :y="item.y"
        :w="item.w"
        :h="item.h"
        :i="item.i"
        @click="handleItemClick(item.i)"
      >
        123123
        <component :is="getComponentInstance(item.type)" v-bind="item.props" />
      </GridItem>
    </GridLayout>
  </div>
</template>

<script setup>
import { ref, defineProps, defineExpose } from 'vue'
import { componentSchema } from '@/config/componentSchema'

// 接收父组件参数
const props = defineProps({
  selectedComponentId: { type: String, default: '' },
  updateSelectedComponent: { type: Function, required: true },
})

// 画布布局数据
const layout = ref([])
// 组件实例缓存
const componentInstances = ref({})

// 加载组件实例
const getComponentInstance = async (type) => {
  debugger
  if (!componentInstances.value[type]) {
    const comp = await componentSchema[type].index()
    componentInstances.value[type] = comp.default
  }
  return componentInstances.value[type]
}

// 处理组件拖拽放下
const handleDrop = (e) => {
  const componentType = e.dataTransfer.getData('componentType')
  if (!componentType) return

  // 生成唯一ID
  const id = `comp-${Date.now()}-${Math.floor(Math.random() * 1000)}`
  // 添加新组件到布局
  layout.value.push({
    i: id,
    x: 0,
    y: layout.value.length,
    w: 4,
    h: 2,
    type: componentType,
    props: { ...componentSchema[componentType].defaultProps },
  })
  // 选中新组件
  props.updateSelectedComponent(id)
}

// 点击组件选中
const handleItemClick = (id) => {
  props.updateSelectedComponent(id)
}

// 更新组件属性（供父组件调用）
const updateProps = (id, newProps) => {
  const index = layout.value.findIndex((item) => item.i === id)
  if (index !== -1) {
    layout.value[index].props = { ...layout.value[index].props, ...newProps }
  }
}

// 暴露方法给父组件
defineExpose({ layout, updateProps })
</script>

<style scoped>
.grid-layout-container {
  flex: 1;
  padding: 10px;
  background: #f9f9f9;
  height: 100vh;
  overflow-y: auto;
}
:deep(.vue-grid-item) {
  border: 1px solid #e5e5e5;
  border-radius: 4px;
  cursor: move;
}
:deep(.vue-grid-item:hover) {
  border-color: #409eff;
}
</style>
