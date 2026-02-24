/**
 *
 * @Author Yang
 */
import type { MaProTableColumns, MaProTableExpose } from '@mineadmin/pro-table'
import type { UserVo } from '~/business/api/user.ts'
import type { UseDialogExpose } from '@/hooks/useDialog.ts'

import defaultAvatar from '@/assets/images/defaultAvatar.jpg'
import { ElTag } from 'element-plus'
import { useMessage } from '@/hooks/useMessage.ts'
import { deleteByIds } from '~/business/api/user.ts'
import { ResultCode } from '@/utils/ResultCode.ts'
import hasAuth from '@/utils/permission/hasAuth.ts'

export default function getTableColumns(dialog: UseDialogExpose, formRef: any): MaProTableColumns[] {
  const dictStore = useDictStore()
  const msg = useMessage()

  const showBtn = (auth: string | string[], row: UserVo) => {
    return hasAuth(auth) && row.id !== 1
  }

  return [
    // 多选列
    {
      type: 'selection', showOverflowTooltip: false, label: () => '多选',
      cellRender: ({ row }): any => row.id === 1 ? '-' : undefined,
      selectable: (row: UserVo) => ![1].includes(row.id as number),
    },
    // 索引序号列
    { type: 'index' },
    // 普通列
    {
      label: () => '头像', prop: 'avatar', width: '120px',
      cellRender: ({ row }) => (
        <div class="flex-center">
          <el-avatar src={(row.avatar === '' || !row.avatar) ? defaultAvatar : row.avatar} alt={row.username} />
        </div>
      ),
    },
    { label: () => '用户名', prop: 'username' },
    { label: () => '昵称', prop: 'nickname' },
    {
      label: () => '用户类型', prop: 'user_type',
      cellRender: ({ row }) => (
        <ElTag type={dictStore.t('base-userType', row.user_type, 'color')}>
          {(dictStore.t('base-userType', row.user_type, 'i18n'))}
        </ElTag>
      ),
    },
    { label: () => '手机', prop: 'phone' },
    { label: () => '邮箱', prop: 'email' },
    {
      label: () => '状态', prop: 'status',
      cellRender: ({ row }) => (
        <ElTag type={dictStore.t('system-status', row.status, 'color')}>
          {dictStore.t('system-status', row.status, 'i18n')}
        </ElTag>
      ),
    },
    // 操作列
    {
      type: 'operation',
      label: () => '操作',
      operationConfigure: {
        actions: [
          {
            name: 'edit',
            icon: 'material-symbols:person-edit',
            show: ({ row }) => showBtn('permission:user:update', row),
            text: () => '编辑',
            onClick: ({ row }) => {
              dialog.setTitle('编辑')
              dialog.open({ formType: 'edit', data: row })
            },
          },
          {
            name: 'del',
            show: ({ row }) => showBtn('permission:user:delete', row),
            icon: 'mdi:delete',
            text: () => '删除',
            onClick: ({ row }, proxy: MaProTableExpose) => {
              msg.delConfirm('是否确认删除').then(async () => {
                const response = await deleteByIds([row.id])
                if (response.Status === ResultCode.SUCCESS) {
                  msg.success('删除成功')
                  proxy.refresh()
                }
              })
            },
          },
          {
            name: 'noAllowSuperAdmin',
            show: ({ row }) => row.id == '1',
            disabled: () => true,
            text: () => '超管不可修改',
          },
        ],
      },
    },
  ]
}
