
<template>
    <Form label-position="top" :rules="rules" @register ="formRegister" :schema="formSchema" />
</template>
 
<script setup lang="tsx">
import { Form, FormSchema } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { PropType, reactive, watch, ref, unref } from 'vue'
import { PurchaseSuppliersInfo } from '@/api/purchase/purchaseSuppliers/types'
import { useValidator } from '@/hooks/web/useValidator'
 
const { required } = useValidator()
 
const props = defineProps({
  currentRow: {
    type: Object as PropType<PurchaseSuppliersInfo>,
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
    field: 'SupplierCode',
    label: '供应商代码',
     component: 'Input'
  },
  {
    field: 'SupplierName',
    label: '供应商名称',
     component: 'Input'
  },
  {
    field: 'EnglishName',
    label: '供应商英文名',
     component: 'Input'
  },
  {
    field: 'ProductGrade',
    label: '产品等级',
     component: 'Input'
  },
  {
    field: 'SupplierType',
    label: '供应商类型',
     component: 'Input'
  },
  {
    field: 'CooperationType',
    label: '合作类型',
     component: 'Input'
  },
  {
    field: 'MainCategory',
    label: '主营品类',
     component: 'Input'
  },
  {
    field: 'OrganizationId',
    label: '绑定组织机构ID',
     component: 'Input'
  },
  {
    field: 'WebsiteUrl',
    label: '店铺网址',
     component: 'Input'
  },
  {
    field: 'Province',
    label: '省份',
     component: 'Input'
  },
  {
    field: 'City',
    label: '城市',
     component: 'Input'
  },
  {
    field: 'StreetAddress',
    label: '街道地址',
     component: 'Input'
  },
  {
    field: 'Notes',
    label: '备注',
     component: 'Input'
  },
  {
    field: 'DefaultPurchaser',
    label: '默认采购员',
     component: 'Input'
  },
  {
    field: 'DeveloperId',
    label: '供应商开发人ID',
     component: 'Input'
  },
  {
    field: 'AffiliatedPurchaserId',
    label: '附属采购员ID',
     component: 'Input'
  },
  {
    field: 'DefaultFollowerId',
    label: '默认跟单员ID',
     component: 'Input'
  },
  {
    field: 'IsOnlineSupplier',
    label: '是否网采供应商',
      component: 'Switch',
      componentProps: {
        options: [
          { label: '启用', value: 1 },
          { label: '禁用', value: 0 }
        ]
      },
  },
  {
    field: 'BringNotesToPurchase',
    label: '备注随供应商带出至采购备注',
     component: 'Input'
  },
  {
    field: 'QcDefectiveHandling',
    label: 'QC不良品处理方式',
     component: 'Input'
  },
  {
    field: 'TaxId',
    label: '供应商税号',
     component: 'Input'
  },
  {
    field: 'PaymentMethod',
    label: '结算方式',
     component: 'Input'
  },
  {
    field: 'PaymentCycleType',
    label: '支付周期类型',
     component: 'Input'
  },
  {
    field: 'DefaultTransportMethod',
    label: '默认运输方式',
     component: 'Input'
  },
  {
    field: 'TransportResponsibleParty',
    label: '运输承担方',
     component: 'Input'
  },
  {
    field: 'DefaultPaymentMethod',
    label: '默认收款方式',
     component: 'Input'
  },
  {
    field: 'ContractNotes',
    label: '合同注意事项',
     component: 'Input'
  },
])


// 校验规则
const rules = reactive({
    Id: [required()],
    SupplierName: [required()],
})
 
const { formRegister, formMethods } = useForm()
const { setValues, getFormData, getElFormExpose, setProps } = formMethods
 
// 提交表单
const submit = async () => {
  const elForm = await getElFormExpose()
  const valid = await elForm?.validate().catch(() => {})
  if (valid) {
    const formData = await getFormData()
        formData.IsOnlineSupplier = formData.IsOnlineSupplier ? 1 : 0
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
        setValues({ IsOnlineSupplier: currentRow.IsOnlineSupplier == 1 })
  },
  { deep: true, immediate: true }
)
 
defineExpose({ 
  submit,
  setValues
})
</script>

