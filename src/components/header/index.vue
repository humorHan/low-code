<template>
  <header class="header">
    <!-- 左侧logo/标题 -->
    <div class="header-left">
      <h1 class="header-title">低代码编辑器</h1>
    </div>

    <!-- 右侧预留区（可扩展保存/预览等功能） -->
    <div class="header-right">
      <el-button type="primary">保存</el-button>
      <el-button style="margin-left: 8px">预览</el-button>
    </div>
  </header>
</template>

<script setup lang="ts"></script>

<style lang="scss" scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 48px;
  padding: 0 20px;
  background: #fff;
  border-bottom: 1px solid #e5e7eb;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
  box-sizing: border-box;

  &-left {
    .header-title {
      margin: 0;
      font-size: 18px;
      font-weight: 600;
      color: #1f2937;
    }
  }

  &-center {
    .canvas-mode-group {
      el-radio {
        margin-right: 16px;
        font-size: 14px;

        &:last-child {
          margin-right: 0;
        }
      }
    }
  }

  &-right {
    el-button {
      font-size: 12px;
    }
  }
}
</style>
