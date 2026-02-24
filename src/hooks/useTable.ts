/**
 * @Description: 表格钩子，使用 MaTable 组件
 * @Date 2025-07-22
 * @Author Yang
 */

import { useTable as useMaTable } from '@mineadmin/table'
import type { MaTableExpose } from '@mineadmin/table'

export default function useTable(refName: string): Promise<MaTableExpose> {
  return useMaTable(refName)
}
