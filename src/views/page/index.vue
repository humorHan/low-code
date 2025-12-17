<template>
  <div class="lowcode-editor">
    <!-- 顶部 Header -->
    <Header />

    <div class="content-container">
      <!-- 左侧：组件列表 -->
      <ComponentList />

      <!-- 中间：画布 -->
      <Canvas />

      <!-- 右侧：配置面板 -->
      <ConfigPanel />
    </div>
  </div>
</template>

<script lang="ts" setup>
import Header from '@/components/header/index.vue'
import ComponentList from '@/components/component-list/index.vue'
import Canvas from '@/components/canvas/index.vue'
import ConfigPanel from '@/components/config-panel/index.vue'
</script>

<style lang="scss" scoped>
.lowcode-editor {
  box-sizing: border-box;

  .content-container {
    display: flex;
    height: 100vh;
    gap: 12px;
    box-sizing: border-box;
  }
}
</style>
