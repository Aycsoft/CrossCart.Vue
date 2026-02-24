/**
 * @Description: 表单钩子，使用 MaForm 组件
 * @Date 2025-07-22
 * @Author Yang
 */

import { useForm as useMaForm } from '@mineadmin/form'
import type { MaFormExpose } from '@mineadmin/form'

export default function useForm(refName: string): Promise<MaFormExpose> {
  return useMaForm(refName)
}
