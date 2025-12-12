<template>
  <div
    class="text-component"
    :style="{
      fontSize: fontSize,
      color: color,
      textAlign: textAlign,
    }"
  >
    {{ content }}
    123123123123123
  </div>
</template>

<script setup>
const props = defineProps({
  content: { type: String, default: '' },
  fontSize: { type: String, default: '16px' },
  color: { type: String, default: '#333' },
  textAlign: {
    type: String,
    default: 'left',
    validator: (v) => ['left', 'center', 'right'].includes(v),
  },
})
</script>

<style scoped>
.text-component {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
}
</style>
