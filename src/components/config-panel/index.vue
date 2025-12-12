<template>
  <div class="config-panel">
    <h3>组件配置</h3>
    <div v-if="!selectedComponent">请选择画布中的组件</div>
    <div v-else>
      <!-- 内容配置 -->
      <div class="config-section">
        <h4>内容配置</h4>
        <component :is="contentComponent" v-model="componentProps" />
      </div>
      <!-- 样式配置 -->
      <div class="config-section">
        <h4>样式配置</h4>
        <component :is="styleComponent" v-model="componentProps" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, defineProps, defineAsyncComponent } from 'vue'
import { componentSchema } from '@/config/componentSchema'

// 接收父组件参数
const props = defineProps({
  selectedComponentId: { type: String, default: '' },
  getSelectedComponent: { type: Function, required: true },
  updateComponentProps: { type: Function, required: true },
})

// 选中的组件信息
const selectedComponent = ref(null)
// 组件属性
const componentProps = ref({})
// 配置组件
const contentComponent = ref(null)
const styleComponent = ref(null)

// 监听选中组件变化
watch(
  () => props.selectedComponentId,
  async (id) => {
    if (!id) {
      selectedComponent.value = null
      return
    }
    // 获取选中组件信息
    selectedComponent.value = props.getSelectedComponent(id)
    if (!selectedComponent.value) return

    // 初始化属性
    componentProps.value = { ...selectedComponent.value.props }

    // 加载配置组件
    const { type } = selectedComponent.value
    contentComponent.value = defineAsyncComponent(componentSchema[type].content)
    styleComponent.value = defineAsyncComponent(componentSchema[type].style)
  },
  { immediate: true },
)

// 监听属性变化，同步到画布
watch(
  componentProps,
  (newProps) => {
    if (selectedComponent.value) {
      props.updateComponentProps(selectedComponent.value.i, newProps)
    }
  },
  { deep: true },
)
</script>

<style scoped>
.config-panel {
  width: 300px;
  padding: 10px;
  background: #f5f5f5;
  border-left: 1px solid #e5e5e5;
  height: 100vh;
  overflow-y: auto;
}
.config-section {
  background: #fff;
  padding: 12px;
  border-radius: 4px;
  margin-bottom: 10px;
  border: 1px solid #e5e5e5;
}
.config-section h4 {
  margin: 0 0 8px 0;
  padding-bottom: 8px;
  border-bottom: 1px solid #f0f0f0;
  font-size: 14px;
  color: #666;
}
</style>
