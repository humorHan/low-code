<template>
  <div class="lowcode-editor">
    <!-- 左侧：组件列表 -->
    <ComponentList />

    <!-- 中间：画布 -->
    <Canvas />

    <!-- 右侧：配置面板 -->
    <ConfigPanel />
  </div>
</template>

<script setup>
import ComponentList from '@/components/component-list/index.vue'
import Canvas from '@/components/canvas/index.vue'
import ConfigPanel from '@/components/config-panel/index.vue'
</script>

<style lang="scss" scoped>
.lowcode-editor {
  display: flex;
  height: 100vh;
  gap: 10px;
  box-sizing: border-box;
}
</style>
