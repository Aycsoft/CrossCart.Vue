
<template>
    <Form label-position="top" :rules="rules" @register ="formRegister" :schema="formSchema" />
</template>
 
<script setup lang="tsx">
import { Form, FormSchema } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { PropType, reactive, watch, ref, unref } from 'vue'
import { PurchasePlansChangeInfo } from '@/api/purchase/purchasePlansChange/types'
import { useValidator } from '@/hooks/web/useValidator'
 
const { required } = useValidator()
 
const props = defineProps({
  currentRow: {
    type: Object as PropType<PurchasePlansChangeInfo>,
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
    field: 'ChangeNo',
    label: '变更单号',
     component: 'Input'
  },
  {
    field: 'Remark',
    label: '备注',
     component: 'Input'
  },
  {
    field: 'PurchaseNo',
    label: '采购单号',
     component: 'Input'
  },
  {
    field: 'PurchaseId',
    label: '采购单号id',
     component: 'Input'
  },
  {
    field: 'SupplierName',
    label: '供应商名称',
     component: 'Input'
  },
  {
    field: 'PurchaseWarehouseCode',
    label: '采购仓库代码',
     component: 'Input'
  },
  {
    field: 'PurchaseWarehouseName',
    label: '采购仓库名称',
     component: 'Input'
  },
  {
    field: 'TransitWarehouseCode',
    label: '中转仓代码',
     component: 'Input'
  },
  {
    field: 'TransitWarehouseName',
    label: '中转仓名称',
     component: 'Input'
  },
  {
    field: 'TotalAmountBefore',
    label: '总金额变化钱',
     component: 'Input'
  },
  {
    field: 'TotalAmountAfter',
    label: '总金额变化后',
     component: 'Input'
  },
  {
    field: 'TaxableAmountBefore',
    label: '商品金额(含税)变化前',
     component: 'Input'
  },
  {
    field: 'TaxableAmountAfter',
    label: '商品金额(含税)变化后',
     component: 'Input'
  },
  {
    field: 'TaxFreeAmountBefore',
    label: '商品金额(不含税)变化前',
     component: 'Input'
  },
  {
    field: 'TaxFreeAmountAfter',
    label: '商品金额(不含税)变化后',
     component: 'Input'
  },
  {
    field: 'TotalQuantityBefore',
    label: '总采购数量变化前',
     component: 'Input'
  },
  {
    field: 'TotalQuantityAfter',
    label: '总采购数量变化后',
     component: 'Input'
  },
  {
    field: 'GiftQuantityBefore',
    label: '总赠品数量变化前',
     component: 'Input'
  },
  {
    field: 'GiftQuantityAfter',
    label: '总赠品数量变化后',
     component: 'Input'
  },
  {
    field: 'LogisticsFeeBefore',
    label: '物流费变化前',
     component: 'Input'
  },
  {
    field: 'LogisticsFeeAfter',
    label: '物流费变化后',
     component: 'Input'
  },
  {
    field: 'DiscountAmountBefor',
    label: '优惠金额变化前',
     component: 'Input'
  },
  {
    field: 'DiscountAmountAfter',
    label: '优惠金额变化后',
     component: 'Input'
  },
  {
    field: 'TaxAmountBefore',
    label: '税额变化前',
     component: 'Input'
  },
  {
    field: 'TaxAmountAfter',
    label: '税额变化后',
     component: 'Input'
  },
  {
    field: 'PrepaymentRatioBefore',
    label: '预付比例变化前',
     component: 'Input'
  },
  {
    field: 'PrepaymentRatioAfter',
    label: '预付比例变化后',
     component: 'Input'
  },
  {
    field: 'BuyerId',
    label: '采购员id',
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

