
<template>
    <Form label-position="top" :rules="rules" @register ="formRegister" :schema="formSchema" />
</template>
 
<script setup lang="tsx">
import { Form, FormSchema } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { PropType, reactive, watch, ref, unref } from 'vue'
import { PurchasePlansChangeDetailInfo } from '@/api/purchase/purchasePlansChangeDetail/types'
import { useValidator } from '@/hooks/web/useValidator'
 
const { required } = useValidator()
 
const props = defineProps({
  currentRow: {
    type: Object as PropType<PurchasePlansChangeDetailInfo>,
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
    field: 'PlanChangeId',
    label: '计划变更id',
     component: 'Input'
  },
  {
    field: 'PurchasePlanDetailId',
    label: '采购计划详情id',
     component: 'Input'
  },
  {
    field: 'QuantityBefore',
    label: '采购数量变化前',
     component: 'Input'
  },
  {
    field: 'QuantityAfter',
    label: '采购数量变化后',
     component: 'Input'
  },
  {
    field: 'GiftQuantityBefore',
    label: '赠品数量变化前',
     component: 'Input'
  },
  {
    field: 'GiftQuantityAfter',
    label: '赠品数量变化后',
     component: 'Input'
  },
  {
    field: 'UnitPriceTaxInclusiveBefore',
    label: '单价(含税)变化前',
     component: 'Input'
  },
  {
    field: 'UnitPriceTaxInclusiveAfter',
    label: '单价(含税)变化后',
     component: 'Input'
  },
  {
    field: 'UnitPriceTaxExclusiveBefore',
    label: '单价(不含税)变化前',
     component: 'Input'
  },
  {
    field: 'UnitPriceTaxExclusiveAfter',
    label: '单价(不含税)变化后',
     component: 'Input'
  },
  {
    field: 'ProductAmountBefore',
    label: '商品金额变化前',
     component: 'Input'
  },
  {
    field: 'ProductAmountAfter',
    label: '商品金额变化后',
     component: 'Input'
  },
])


// 校验规则
const rules = reactive({
    Id: [required()],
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

