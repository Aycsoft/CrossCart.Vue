/**
 *
 * @Author Yang
 */
import type { MaFormItem } from '@mineadmin/form'
import type { UserVo } from '~/business/api/user.ts'
import MaUploadImage from '@/components/ma-upload-image/index.vue'
import MaDictRadio from '@/components/ma-dict-picker/ma-dict-radio.vue'

export default function getFormItems(formType: 'add' | 'edit' = 'add', model: UserVo): MaFormItem[] {
  if (formType === 'add') {
    model.statusCode = 1
  }

  return [
    {
      label: () => '头像',
      prop: 'Avatar',
      render: () => MaUploadImage,
    },
    {
      label: () => '用户名',
      prop: 'UserName',
      render: 'input',
      cols: { md: 12, xs: 24 },
      renderProps: {
        placeholder: '请输入用户名',
      },
      itemProps: {
        rules: [{ required: true }],
      },
    },
    {
      label: () => '昵称',
      prop: 'DisplayName',
      render: 'input',
      cols: { md: 12, xs: 24 },
      renderProps: {
        placeholder: '请输入昵称',
      },
      itemProps: {
        rules: [{ required: true }],
      },
    },
    {
      label: () => '手机',
      prop: 'Phone',
      render: 'input',
      cols: { md: 12, xs: 24 },
      renderProps: {
        placeholder: '请输入手机号码',
      },
    },
    {
      label: () => '角色名称',
      prop: 'user_type',
      cols: { md: 12, xs: 24 },
      render: () => MaDictRadio,
      renderProps: {
        renderMode: 'button',
        placeholder: t('form.pleaseInput', { msg: t('baseUserManage.userType') }),
        dictName: 'base-userType',
      },
    },
    {
      label: () => t('crud.remark'),
      prop: 'remark',
      render: 'input',
      renderProps: {
        placeholder: t('form.pleaseInput', { msg: t('crud.remark') }),
        type: 'textarea',
      },
    },
    {
      label: () => t('crud.status'),
      prop: 'status',
      render: () => MaDictRadio,
      renderProps: {
        placeholder: t('form.pleaseInput', { msg: t('crud.status') }),
        dictName: 'system-status',
      },
    },
  ]
}
