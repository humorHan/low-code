<template>
  <div class="component-list">
    <h3>组件库</h3>
    <div
      class="component-item"
      v-for="component in componentList"
      :key="component.type"
      draggable="true"
      @dragstart="handleDragStart(component.type)"
    >
      {{ component.name }}
    </div>
  </div>
</template>

<script setup>
import { componentList } from '@/config/componentSchema'

// 拖拽开始：传递组件类型
const handleDragStart = (type) => {
  event.dataTransfer.setData('componentType', type)
}
</script>

<style scoped>
.component-list {
  width: 200px;
  padding: 10px;
  background: #f5f5f5;
  border-right: 1px solid #e5e5e5;
  height: 100vh;
  overflow-y: auto;
}
.component-item {
  padding: 8px 12px;
  background: #fff;
  border: 1px solid #e5e5e5;
  border-radius: 4px;
  margin-bottom: 8px;
  cursor: move;
  transition: all 0.2s;
}
.component-item:hover {
  border-color: #409eff;
  box-shadow: 0 0 4px rgba(64, 158, 255, 0.4);
}
</style>
