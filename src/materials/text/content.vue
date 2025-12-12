<template>
  <div class="text-content-config">
    <div class="config-item">
      <label>文本内容：</label>
      <input
        type="text"
        v-model="modelValue.content"
        placeholder="请输入文本"
      />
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
.config-item input {
  padding: 6px 8px;
  border: 1px solid #e5e5e5;
  border-radius: 4px;
  font-size: 14px;
}
.config-item input:focus {
  outline: none;
  border-color: #409eff;
}
</style>
