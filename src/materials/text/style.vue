<template>
  <div class="text-style-config">
    <div class="config-item">
      <label>字体大小：</label>
      <input type="text" v-model="modelValue.fontSize" placeholder="例如：16px" />
    </div>
    <div class="config-item">
      <label>字体颜色：</label>
      <input type="color" v-model="modelValue.color" />
    </div>
    <div class="config-item">
      <label>文本对齐：</label>
      <select v-model="modelValue.textAlign">
        <option value="left">左对齐</option>
        <option value="center">居中</option>
        <option value="right">右对齐</option>
      </select>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({ modelValue: { type: Object, required: true } })
const emit = defineEmits(['update:modelValue'])
</script>

<style scoped>
.config-item {
  margin-bottom: 10px;
  display: flex;
  flex-direction: column;
}
.config-item label {
  font-size: 12px;
  color: #666;
  margin-bottom: 4px;
}
.config-item input, .config-item select {
  padding: 6px 8px;
  border: 1px solid #e5e5e5;
  border-radius: 4px;
  font-size: 14px;
}
.config-item input:focus, .config-item select:focus {
  outline: none;
  border-color: #409eff;
}
</style>
