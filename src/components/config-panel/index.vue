<template>
  <div class="editor-right">
    <div v-if="activeComponentId" class="config-panel">
      <!-- 当前选中的组件信息 -->
      <div class="config-header">
        选中组件：
        <div class="title">title: {{ componentSchemas[activeComponentName].title }}</div>
        <div class="name">name: {{ componentSchemas[activeComponentName].name }}</div>
      </div>
      <el-tabs v-model="activeTab" class="tabs">
        <el-tab-pane name="style" label="样式配置">
          <!-- 样式配置 -->
          <div class="config-section">
            <component
              :is="componentSchemas[activeComponentName].style.component"
              :schema="componentsData[activeComponentId].style"
              @update:style="updateStyle"
            />
          </div>
        </el-tab-pane>
        <el-tab-pane name="content" label="内容配置">
          <!-- 内容配置 -->
          <div class="config-section">
            <component
              :is="componentSchemas[activeComponentName].content.component"
              :schema="componentsData[activeComponentId].content"
              @update:content="updateContent"
            />
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>
    <div v-else class="empty-config">请选中画布中的组件进行配置</div>
  </div>
</template>

<script setup>
import { useLowcodeStore } from '@/store/lowcode'
import { ref, computed } from 'vue'

// 引入Pinia状态
const store = useLowcodeStore()

const activeTab = ref('style')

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

<style lang="scss" scoped>
.editor-right {
  width: 280px;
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
  display: flex;
  gap: 8px;
  flex-direction: column;

  .title,
  .name {
    color: #666;
    font-size: 12px;
    font-weight: normal;
  }
  .title {
    margin-top: 4px;
  }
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

.h4 {
  margin-bottom: 16px;
}

.tabs {
  background-color: #fff;
  border-radius: 4px;

  :deep() .el-tabs__item {
    padding: 0 10px;
  }

  :deep() .el-tabs__nav-scroll {
    padding: 0 8px;
  }
}
</style>
