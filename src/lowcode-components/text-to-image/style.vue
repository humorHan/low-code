<template>
  <div class="style-config-container">
    <el-form label-width="70px">
      <!-- 背景颜色 -->
      <el-form-item label="背景颜色">
        <el-color-picker v-model="styleSchema.backgroundColor" show-alpha />
      </el-form-item>

      <!-- 头部颜色 -->
      <el-form-item label="头部颜色">
        <el-color-picker v-model="styleSchema.headerColor" show-alpha />
      </el-form-item>

      <!-- 文字颜色 -->
      <el-form-item label="文字颜色">
        <el-color-picker v-model="styleSchema.color" show-alpha />
      </el-form-item>

      <!-- 字体大小 -->
      <el-form-item label="字体大小">
        <el-input v-model="styleSchema.fontSize" placeholder="例如：12px"> </el-input>
      </el-form-item>

      <!-- 行高 -->
      <el-form-item label="行高">
        <el-input v-model="styleSchema.lineHeight" placeholder="例如：1.5 或 24px" />
      </el-form-item>

      <!-- 字距 -->
      <el-form-item label="字距">
        <el-input v-model="styleSchema.letterSpacing" placeholder="例如：1px" />
      </el-form-item>

      <!-- 字体 -->
      <el-form-item label="字体">
        <el-input v-model="styleSchema.fontFamily" placeholder="例如：kaiti" />
      </el-form-item>

      <!-- 内边距 -->
      <el-form-item label="内边距">
        <el-input v-model="styleSchema.padding" placeholder="例如：8px 16px" />
      </el-form-item>
    </el-form>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

// 定义props，接收外部传入的schema配置
const props = defineProps({
  schema: {
    type: Object,
    required: true,
    default: () => ({
      backgroundColor: '#ffffff',
      headerColor: '#b8860b',
      color: '#333333',
      fontSize: '12px',
      lineHeight: '1.5',
      padding: '8px 16px',
      borderRadius: 4,
    }),
  },
})

// 定义事件，向父组件传递更新后的样式
const emit = defineEmits(['update:style'])

// 核心优化：计算属性正确实现set逻辑
const styleSchema = computed({
  // get方法：返回props中的schema（解构避免直接修改props）
  get: () => props.schema,
  // set方法：接收新值，触发事件传递更新
  set: () => {
    handleChange()
  },
})

// 统一的变更处理方法
const handleChange = () => {
  // 传递最新的样式配置给父组件
  emit('update:style', { ...styleSchema.value })
}
</script>

<style scoped>
.style-config-container {
  border-radius: 8px;
}

.el-form-item {
  margin-bottom: 16px;
}

.el-input {
  width: 200px;
}
</style>
