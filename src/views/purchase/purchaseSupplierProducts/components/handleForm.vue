
<template>
    <Form label-position="top" :rules="rules" @register ="formRegister" :schema="formSchema" />
</template>
 
<script setup lang="tsx">
import { Form, FormSchema } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { PropType, reactive, watch, ref, unref } from 'vue'
import { PurchaseSupplierProductsInfo } from '@/api/purchase/purchaseSupplierProducts/types'
import { useValidator } from '@/hooks/web/useValidator'
 
const { required } = useValidator()
 
const props = defineProps({
  currentRow: {
    type: Object as PropType<PurchaseSupplierProductsInfo>,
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
    label: '供应商id',
     component: 'Input'
  },
  {
    field: 'ProductId',
    label: '产品id',
     component: 'Input'
  },
  {
    field: 'IsDefaultSupplier',
    label: '默认供应商',
      component: 'Switch',
      componentProps: {
        options: [
          { label: '启用', value: 1 },
          { label: '禁用', value: 0 }
        ]
      },
  },
  {
    field: 'SupplierShopNo',
    label: '供应商品号',
     component: 'Input'
  },
  {
    field: 'SupplierProductUrl',
    label: '供应商产品地址',
     component: 'Input'
  },
  {
    field: 'WarehouseSku',
    label: '仓库Sku',
     component: 'Input'
  },
  {
    field: 'TaxInclusivePrice',
    label: '含税单价',
     component: 'Input'
  },
  {
    field: 'TaxExclusivePrice',
    label: '不含税单价',
     component: 'Input'
  },
  {
    field: 'TaxRate',
    label: '税率',
     component: 'Input'
  },
  {
    field: 'ReferencePurchasePrice',
    label: '采购参考价',
     component: 'Input'
  },
  {
    field: 'CurrencyType',
    label: '币种',
     component: 'Input'
  },
  {
    field: 'HaveExpiry',
    label: '是否有有效期',
     component: 'Input'
  },
  {
    field: 'ExpiryDate',
    label: '有效期至',
        component: 'DatePicker',
        componentProps: { type: 'date' }
  },
  {
    field: 'LeadTimeDays',
    label: '交付天数',
     component: 'Input'
  },
  {
    field: 'MinOrderQuantity',
    label: '最低采购量',
     component: 'Input'
  },
  {
    field: 'PurchaseUnit',
    label: '采购单位',
     component: 'Input'
  },
  {
    field: 'DefaultBuyer',
    label: '默认采购员',
     component: 'Input'
  },
  {
    field: '仓库sku标准系数',
    label: '仓库Sku标准系数',
     component: 'Input'
  },
  {
    field: 'PlatformSkuRatio',
    label: '1688产品标准系数',
     component: 'Input'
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
        formData.IsDefaultSupplier = formData.IsDefaultSupplier ? 1 : 0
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
        setValues({ IsDefaultSupplier: currentRow.IsDefaultSupplier == 1 })
  },
  { deep: true, immediate: true }
)
 
defineExpose({ 
  submit,
  setValues
})
</script>

