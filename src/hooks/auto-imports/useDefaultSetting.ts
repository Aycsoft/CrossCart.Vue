/**
 * @Description: 获取默认系统设置
 * @Date 2025-07-22
 * @Author Yang
 */
import type { SystemSettings } from '#/global'

export default function useDefaultSetting(): SystemSettings.all {
  return inject('defaultSetting') as SystemSettings.all
}
