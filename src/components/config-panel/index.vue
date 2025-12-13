<template>
  <div class="editor-right">
    <h4>配置面板</h4>
    <div v-if="activeComponentId" class="config-panel">
      <!-- 当前选中的组件信息 -->
      <div class="config-header">选中组件：{{ componentSchemas[activeComponentName].label }}</div>

      <!-- 样式配置 -->
      <div class="config-section">
        <h4>样式配置</h4>
        <component
          :is="componentSchemas[activeComponentName].style.component"
          :schema="componentsData[activeComponentId].style"
          @update:style="updateStyle"
        />
      </div>

      <!-- 内容配置 -->
      <div class="config-section">
        <h4>内容配置</h4>
        <component
          :is="componentSchemas[activeComponentName].content.component"
          :schema="componentsData[activeComponentId].content"
          @update:content="updateContent"
        />
      </div>
    </div>
    <div v-else class="empty-config">请选中画布中的组件进行配置</div>
  </div>
</template>

<script setup>
import { useLowcodeStore } from '@/store/lowcode'
import { computed } from 'vue'

// 引入Pinia状态
const store = useLowcodeStore()

// 计算属性
const activeComponentId = computed(() => store.activeComponentId)
const activeComponentName = computed(() => {
  const item = store.gridLayout.find((i) => i.id === activeComponentId.value)
  return item?.componentName
})
const componentSchemas = computed(() => store.componentSchemas)
const componentsData = computed(() => store.componentsData)

// 更新样式配置
const updateStyle = (props) => {
  store.updateComponentConfig(activeComponentId.value, 'style', props)
}

// 更新内容配置
const updateContent = (props) => {
  store.updateComponentConfig(activeComponentId.value, 'content', props)
}
</script>

<style scoped>
.editor-right {
  width: 260px;
  background: #f5f5f5;
  padding: 10px;

  > h4 {
    margin-top: 10px;
  }
}

.config-panel {
  margin-top: 10px;
}

.config-header {
  padding: 8px;
  background: #fff;
  border-radius: 4px;
  margin-bottom: 10px;
  font-weight: bold;
}

.config-section {
  background: #fff;
  padding: 10px;
  border-radius: 4px;
  margin-bottom: 10px;
}

.empty-config {
  margin-top: 10px;
  padding: 20px;
  text-align: center;
  color: #999;
}
</style>
