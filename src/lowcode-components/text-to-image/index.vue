<template>
  <div class="notes-container">
    <!-- 顶部导航栏 -->
    <header class="notes-header">
      <div class="header-left">
        <span class="back-icon">←</span>
        <span>Notes</span>
      </div>
      <div class="header-right">
        <span class="share-icon">📤</span>
        <span class="emoji-icon">...</span>
      </div>
    </header>
    <!-- 可编辑内容区域，使用Vue的v-model绑定编辑内容 -->
    <div
      class="notes-content"
      contenteditable="true"
      spellcheck="false"
      v-bind="props.schema.style"
      v-html="props.schema.content.text"
    ></div>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps({ schema: { type: Object, required: true } })
</script>

<style lang="scss" scoped>
/* 全局样式适配Vue的scoped，保留原有逻辑 */
.notes-container {
  width: 100vw; /* 手机宽度满屏 */
  height: 100%; /* 9:16比例：100 / 9 * 16 = 177.78 */
  margin: 0 auto; /* 水平居中 */
  background-color: v-bind('props.schema.style.backgroundColor');
  position: relative;
  overflow: hidden;
}

/* 顶部导航栏 */
.notes-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 22px;
  color: v-bind('props.schema.style.headerColor');
  font-size: 18px;
  font-weight: 500;
}

/* 导航左侧（返回+Notes） */
.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.back-icon {
  font-size: 20px;
  font-weight: bold;
  cursor: pointer; /* 增加鼠标交互提示 */
}

/* 导航右侧（分享+表情） */
.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
  font-size: 22px;
}

.share-icon,
.emoji-icon {
  cursor: pointer;
}

.emoji-icon {
  margin-top: -12px;
}

/* 可编辑内容区域（带圆点网格） */
.notes-content {
  height: calc(100% - 62px); /* 减去导航栏高度 */
  overflow-y: auto;
  padding: v-bind('props.schema.style.padding');
  font-size: v-bind('props.schema.style.fontSize');
  line-height: v-bind('props.schema.style.lineHeight');
  color: v-bind('props.schema.style.color');
  letter-spacing: v-bind('props.schema.style.letterSpacing');
  font-family: v-bind('props.schema.style.fontFamily');
  background-image: radial-gradient(#d9d9d9 1px, transparent 1px);
  background-size: 30px 30px; /* 圆点间距 */
  background-position: 15px 15px; /* 圆点偏移居中 */
  background-repeat: repeat;
}
</style>
