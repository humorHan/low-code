<template>
  <button class="custom-button" :style="schema.style">
    {{ schema.content.text }}
  </button>
</template>

<script setup>
const props = defineProps({ schema: { type: Object, required: true } })
</script>

<style scoped>
.custom-button {
  border: none;
  cursor: pointer;
  outline: none;
}
</style>
