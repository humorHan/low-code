<template>
  <div class="button-content-config">
    <el-form label-width="80px">
      <el-form-item label="按钮文本">
        <el-input v-model="contentSchema.text" />
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({ schema: { type: Object, required: true } })
const emit = defineEmits(['update:content'])

const contentSchema = computed({
  get: () => props.schema,
  set: () => {
    handleChange()
  },
})

// 触发props更新
const handleChange = () => {
  emit('update:content', { ...contentSchema.value })
}
</script>
