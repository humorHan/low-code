<template>
  <div class="lowcode-container">
    <!-- 左侧组件列表 -->
    <MaterialList />
    <!-- 中间画布 -->
    <GridLayout
      :selected-component-id="selectedComponentId"
      :update-selected-component="handleUpdateSelectedComponent"
      ref="gridLayoutRef"
    />
    <!-- 右侧配置面板 -->
    <ConfigPanel
      :selected-component-id="selectedComponentId"
      :get-selected-component="getSelectedComponent"
      :update-component-props="handleUpdateComponentProps"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import MaterialList from '@/components/material-list/index.vue'
import GridLayout from '@/components/grid-layout/index.vue'
import ConfigPanel from '@/components/config-panel/index.vue'

// 选中的组件ID
const selectedComponentId = ref('')
// 画布组件引用
const gridLayoutRef = ref(null)

// 更新选中组件
const handleUpdateSelectedComponent = (id) => {
  selectedComponentId.value = id
}

// 获取选中组件信息
const getSelectedComponent = (id) => {
  if (!gridLayoutRef.value || !id) return null
  return gridLayoutRef.value.layout.find((item) => item.i === id) || null
}

// 更新组件属性
const handleUpdateComponentProps = (id, newProps) => {
  gridLayoutRef.value?.updateProps(id, newProps)
}
</script>

<style scoped>
.lowcode-container {
  display: flex;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}
</style>
