/**
 * @Description 用户搜索表单配置
 * @Date 2025-07-22
 * @Author Yang
 */
import type { MaSearchItem } from '@mineadmin/search'
import MaDictSelect from '@/components/ma-dict-picker/ma-dict-select.vue'

export default function getSearchItems(): MaSearchItem[] {
  return [
    {
      label: () => '用户名',
      prop: 'username',
      render: 'input',
    },
    {
      label: () => '昵称',
      prop: 'nickname',
      render: 'input',
    },
    {
      label: () => '手机号',
      prop: 'phone',
      render: 'input',
    },
    {
      label: () => '邮箱',
      prop: 'email',
      render: 'input',
    },
    {
      label: () => '状态',
      prop: 'status',
      render: () => MaDictSelect,
      renderProps: {
        clearable: true,
        placeholder: '',
        dictName: 'system-status',
      },
    },
  ]
}
