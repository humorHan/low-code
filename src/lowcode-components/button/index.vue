<template>
  <button class="custom-button" :style="props.schema.style">
    {{ props.schema.content.text }}
  </button>
</template>

<script lang="ts" setup>
const props = defineProps({ schema: { type: Object, required: true } })
</script>

<style lang="scss" scoped>
.custom-button {
  border: none;
  cursor: pointer;
  outline: none;
}
</style>
