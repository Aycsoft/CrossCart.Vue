
<template>
    <Form label-position="top" :rules="rules" @register ="formRegister" :schema="formSchema" />
</template>
 
<script setup lang="tsx">
import { Form, FormSchema } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { PropType, reactive, watch, ref, unref } from 'vue'
import { PurchaseSupplierContactsInfo } from '@/api/purchase/purchaseSupplierContacts/types'
import { useValidator } from '@/hooks/web/useValidator'
 
const { required } = useValidator()
 
const props = defineProps({
  currentRow: {
    type: Object as PropType<PurchaseSupplierContactsInfo>,
    default: () => undefined
  },
  actionType: {
    type: String,
    default: ''
  }
})

// 合并schema
const formSchema = reactive<FormSchema[]>([
  {
    field: 'SupplierId',
    label: '供应商ID',
     component: 'Input'
  },
  {
    field: 'ContactPerson',
    label: '联系人',
     component: 'Input'
  },
  {
    field: 'PhoneNumber',
    label: '联系电话',
     component: 'Input'
  },
  {
    field: 'Fax',
    label: 'FAX',
     component: 'Input'
  },
  {
    field: 'ChineseAddress',
    label: '中文联系地址',
     component: 'Input'
  },
  {
    field: 'EnglishAddress',
    label: '英文联系地址',
     component: 'Input'
  },
  {
    field: 'ReturnAddress',
    label: '退货地址',
     component: 'Input'
  },
  {
    field: 'Email',
    label: '联系邮箱',
     component: 'Input'
  },
  {
    field: 'Qq',
    label: 'QQ',
     component: 'Input'
  },
  {
    field: 'Wechat',
    label: '微信',
     component: 'Input'
  },
  {
    field: 'Wangwang',
    label: '旺旺',
     component: 'Input'
  },
  {
    field: 'Skype',
    label: 'Skype',
     component: 'Input'
  },
  {
    field: 'IsDefault',
    label: '是否默认联系方式',
      component: 'Switch',
      componentProps: {
        options: [
          { label: '启用', value: 1 },
          { label: '禁用', value: 0 }
        ]
      },
  },
])


// 校验规则
const rules = reactive({
    Id: [required()],
    SupplierId: [required()],
})
 
const { formRegister, formMethods } = useForm()
const { setValues, getFormData, getElFormExpose, setProps } = formMethods
 
// 提交表单
const submit = async () => {
  const elForm = await getElFormExpose()
  const valid = await elForm?.validate().catch(() => {})
  if (valid) {
    const formData = await getFormData()
        formData.IsDefault = formData.IsDefault ? 1 : 0
   // 可根据需要格式化时间字段
    return formData
  }
}
 
 
// 监听currentRow变化，设置表单初始值和只读状态
watch(
  () => props.currentRow,
  (currentRow) => {
    if (props.actionType == 'detail') {
      setProps({ disabled: true })
    }
    if (!currentRow) return
    setValues(currentRow)
        setValues({ IsDefault: currentRow.IsDefault == 1 })
  },
  { deep: true, immediate: true }
)
 
defineExpose({ 
  submit,
  setValues
})
</script>

