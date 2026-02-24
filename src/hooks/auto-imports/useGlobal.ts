/**
 * @Description: 获取全局属性
 * @Date 2025-07-22
 * @Author Yang
 */
import type { ComponentInternalInstance } from 'vue'

export default function useGlobal() {
  const { appContext } = getCurrentInstance() as ComponentInternalInstance
  return appContext.config.globalProperties
}
