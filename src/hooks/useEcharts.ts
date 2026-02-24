/**
 * @Description: ECharts 用于图表，提供主题模式和 ECharts 实例
 * @Date 2025-07-22
 * @Author Yang
 */

import useEcharts from '@mineadmin/echarts'
import { useColorMode } from '@vueuse/core'

const colorMode = useColorMode()

function themeMode() {
  return colorMode.value === 'dark' ? 'mineDark' : 'default'
}

export {
  themeMode,
  useEcharts,
}
