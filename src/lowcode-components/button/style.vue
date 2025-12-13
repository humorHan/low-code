<template>
  <div class="button-style-config">
    <el-form label-width="80px">
      <el-form-item label="字体大小">
        <el-input v-model="styleSchema.fontSize"> </el-input>
      </el-form-item>
      <el-form-item label="背景颜色">
        <el-color-picker v-model="styleSchema.backgroundColor" />
      </el-form-item>
      <el-form-item label="文字颜色">
        <el-color-picker v-model="styleSchema.color" />
      </el-form-item>
      <el-form-item label="内边距">
        <el-input v-model="styleSchema.padding" />
      </el-form-item>
      <el-form-item label="圆角">
        <el-input v-model="styleSchema.borderRadius">
          <template #suffix>px</template>
        </el-input>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({ schema: { type: Object, required: true } })
const emit = defineEmits(['update:style'])

// const styleSchema = ref({ ...(props.schema || {}) })

const styleSchema = computed({
  get: () => props.schema,
  set: () => {
    handleChange()
  },
})

const handleChange = () => {
  emit('update:style', { ...styleSchema.value })
}
</script>
