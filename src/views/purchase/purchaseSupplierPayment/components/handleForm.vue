
<template>
    <Form label-position="top" :rules="rules" @register ="formRegister" :schema="formSchema" />
</template>
 
<script setup lang="tsx">
import { Form, FormSchema } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { PropType, reactive, watch, ref, unref } from 'vue'
import { PurchaseSupplierPaymentInfo } from '@/api/purchase/purchaseSupplierPayment/types'
import { useValidator } from '@/hooks/web/useValidator'
 
const { required } = useValidator()
 
const props = defineProps({
  currentRow: {
    type: Object as PropType<PurchaseSupplierPaymentInfo>,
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
    field: 'PaymentMethod',
    label: '收款方式(非现金)',
     component: 'Input'
  },
  {
    field: 'BankBranchPlatform',
    label: '支行/平台',
     component: 'Input'
  },
  {
    field: 'SwiftCode',
    label: '银行国际代码',
     component: 'Input'
  },
  {
    field: 'AccountNumber',
    label: '账户',
     component: 'Input'
  },
  {
    field: 'AccountName',
    label: '账户名',
     component: 'Input'
  },
  {
    field: 'PayeeName',
    label: '收款人',
     component: 'Input'
  },
  {
    field: 'PayeeCompany',
    label: '收款公司',
     component: 'Input'
  },
  {
    field: 'Status',
    label: '状态(可用/不可用)',
        component: 'RadioGroup',
        componentProps: { options: [] },
        optionApi: async () => { }
  },
  {
    field: 'IsDefault',
    label: '是否默认账号',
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
    PaymentMethod: [required()],
    AccountNumber: [required()],
    AccountName: [required()],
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

