
<template>
    <Form label-position="top" :rules="rules" @register ="formRegister" :schema="formSchema" />
</template>
 
<script setup lang="tsx">
import { Form, FormSchema } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { PropType, reactive, watch, ref, unref } from 'vue'
import { PurchaseProductQuotationsInfo } from '@/api/purchase/purchaseProductQuotations/types'
import { useValidator } from '@/hooks/web/useValidator'
 
const { required } = useValidator()
 
const props = defineProps({
  currentRow: {
    type: Object as PropType<PurchaseProductQuotationsInfo>,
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
    field: 'MinOrderQuantity',
    label: '最低采购量',
     component: 'Input'
  },
  {
    field: 'MaxOrderQuantity',
    label: '最高采购量',
     component: 'Input'
  },
  {
    field: 'TaxExclusivePrice',
    label: '不含税单价',
     component: 'Input'
  },
  {
    field: 'TaxInclusivePrice',
    label: '含税单价',
     component: 'Input'
  },
  {
    field: 'ExpiryDate',
    label: '',
     component: 'Input'
  },
  {
    field: 'HaveExpiry',
    label: '是否有有效期',
     component: 'Input'
  },
  {
    field: 'SupplierProductId',
    label: '供应商产品ID',
     component: 'Input'
  },
])


// 校验规则
const rules = reactive({
    Id: [required()],
    SupplierProductId: [required()],
})
 
const { formRegister, formMethods } = useForm()
const { setValues, getFormData, getElFormExpose, setProps } = formMethods
 
// 提交表单
const submit = async () => {
  const elForm = await getElFormExpose()
  const valid = await elForm?.validate().catch(() => {})
  if (valid) {
    const formData = await getFormData()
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
  },
  { deep: true, immediate: true }
)
 
defineExpose({ 
  submit,
  setValues
})
</script>

