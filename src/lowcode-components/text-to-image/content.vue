<template>
  <div class="button-content-config">
    <el-form label-width="70px">
      <el-form-item label="内容文本">
        <el-input type="textarea" v-model="contentSchema.text" :rows="10" />
      </el-form-item>

      <el-form-item label="导出">
        <el-button size="small" @click="exportPng">导出图片</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import html2canvas from 'html2canvas'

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

const exportPng = () => {
  const exportDoms = document.querySelectorAll('.notes-container')

  exportDoms.forEach((dom, index) => {
    html2canvas(dom, {
      useCORS: true, // 解决跨域图片问题
      scale: 2, // 放大2倍，让图片更清晰
      logging: false, // 关闭日志输出
    })
      .then((canvas) => {
        // 将canvas转换为图片链接
        const imgUrl = canvas.toDataURL('image/png')

        // 创建下载链接并触发下载
        const link = document.createElement('a')
        link.href = imgUrl
        link.download = `${index}.png`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
      })
      .catch((error) => {
        console.error('导出失败：', error)
        alert('图片导出失败，请检查控制台信息')
      })
  })
}
</script>
