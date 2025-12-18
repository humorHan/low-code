<template>
  <div class="editor-left">
    <h4>组件库</h4>
    <div class="component-list">
      <div class="component" draggable="true">
        <div
          v-for="componentName in componentList"
          :key="componentName"
          class="component-item"
          draggable="true"
          :data-component-name="componentName"
          @dragstart="handleDragStart"
          @dragend="handleDragEnd"
        >
          {{ componentSchemas[componentName].title }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useLowcodeStore } from '@/store/lowcode'
import { computed } from 'vue'

// 引入Pinia状态
const store = useLowcodeStore()

// 计算属性
const componentList = computed(() => store.componentList)
const componentSchemas = computed(() => store.componentSchemas)

// 开始拖拽组件
const handleDragStart = (e) => {
  // 设置拖拽组件名
  e.dataTransfer.setData('componentName', e.target.dataset.componentName)
  // 自定义拖拽样式
  e.target.style.opacity = '0.5'
}

// 拖拽组件结束
const handleDragEnd = (e) => {
  e.target.style.opacity = '1'
}
</script>

<style scoped>
.editor-left {
  width: 220px;
  background: #f5f5f5;
  padding: 10px;

  > h4 {
    margin-top: 10px;
  }
}

.component-list {
  margin-top: 10px;
}

.component-item {
  font-size: 12px;
  font-weight: bold;
  color: #555;
  padding: 8px;
  background: #fff;
  border: 1px solid #e6e6e6;
  border-radius: 4px;
  margin-bottom: 8px;
  cursor: move;
}

.ghost {
  opacity: 0.5;
}
</style>
