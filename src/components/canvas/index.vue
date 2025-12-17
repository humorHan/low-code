<template>
  <div class="canvas-container">
    <div class="grid-container" @dragover.prevent="handleCanvasDragOver" @drop="handleCanvasDrop">
      <GridLayout
        v-model:layout="gridLayout"
        :col-num="colNum"
        :row-height="rowHeight"
        :is-draggable="true"
        :is-resizable="true"
        :is-mirrored="false"
        :margin="margin"
        class="grid-layout"
      >
        <GridItem
          v-for="item in gridLayout"
          :key="item.id"
          :x="item.x"
          :y="item.y"
          :w="item.w"
          :h="item.h"
          :min-w="1"
          :min-h="1"
          :i="item.id"
          :id="item.id"
          @resize="handleResize"
          @click="selectComponent(item.id)"
          :class="{
            'grid-item': true,
            'grid-item-active': item.id === store.activeComponentId,
          }"
        >
          <!-- 动态渲染组件 -->
          <component
            :is="componentSchemas[item.componentName].index.component"
            :component-id="item.id"
            :schema="{
              style: componentsData[item.id]?.style,
              content: componentsData[item.id]?.content,
            }"
          />
          <div class="delete-btn" @click="deleteComponent">删除</div>
        </GridItem>
      </GridLayout>
    </div>
  </div>
</template>

<script setup>
import { useLowcodeStore } from '@/store/lowcode'
import { GridItem } from 'grid-layout-plus'
import { storeToRefs } from 'pinia'
import { computed, ref } from 'vue'

// 引入Pinia状态
const store = useLowcodeStore()

const colNum = ref(24)
const rowHeight = ref(1)
const margin = ref([12, 12])

const { gridLayout } = storeToRefs(store)

const componentSchemas = computed(() => store.componentSchemas)
const componentsData = computed(() => store.componentsData)

// 选中组件
const selectComponent = (id) => {
  store.selectComponent(id)
}

// 画布允许拖放（必须阻止默认行为）
const handleCanvasDragOver = (e) => {
  e.preventDefault() // 关键：阻止默认才能触发drop事件
  e.dataTransfer.dropEffect = 'copy' // 显示复制样式光标
}

// 拖放到画布（核心：添加组件到画布）
const handleCanvasDrop = (e) => {
  e.preventDefault()
  const componentName = e.dataTransfer.getData('componentName')
  if (!componentName) {
    return
  }

  store.addComponentToCanvas(componentName)
}

const handleResize = (id, newH, newW) => {
  // 这里可以更新store中的组件尺寸信息
  store.componentResize(id, newW, newH)
}

const deleteComponent = (e) => {
  e.stopPropagation()
  const componentId = e.target.closest('.grid-item').getAttribute('id')
  store.deleteComponentFromCanvas(componentId)
}
</script>

<style lang="scss" scoped>
.canvas-container {
  flex: 1;
  background: #f9f9f9;
  border-radius: 4px;
  overflow: auto;

  .grid-container {
    width: 100%;
    height: 100%;
  }
}

.grid-layout {
  width: 100%;
}

.grid-item {
  background: #fff;
  border: 1px solid #ddd;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 2px;
  overflow: hidden;

  .delete-btn {
    display: none;
    position: absolute;
    font-size: 12px;
    line-height: 12px;
    right: 0;
    top: 0;
    height: 14px;
    cursor: pointer;
    padding: 1px 2px;
    background-color: rgb(248, 120, 120);
    color: #fff;
    border-radius: 2px;
    animation: all 3s ease-in-out;
  }

  &:hover {
    .delete-btn {
      display: block;
    }
  }

  &.grid-item-active {
    border: 1px solid #409eff;
  }
}
</style>
