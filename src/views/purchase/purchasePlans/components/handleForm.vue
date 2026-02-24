
<template>
    <Form label-position="top" :rules="rules" @register ="formRegister" :schema="formSchema" />
</template>
 
<script setup lang="tsx">
import { Form, FormSchema } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { PropType, reactive, watch, ref, unref } from 'vue'
import { PurchasePlansInfo } from '@/api/purchase/purchasePlans/types'
import { useValidator } from '@/hooks/web/useValidator'
 
const { required } = useValidator()
 
const props = defineProps({
  currentRow: {
    type: Object as PropType<PurchasePlansInfo>,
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
    field: 'PoNumber',
    label: '采购单号',
     component: 'Input'
  },
  {
    field: 'PoType',
    label: '采购单类型',
     component: 'Input'
  },
  {
    field: 'WarehouseCode',
    label: '采购仓库',
     component: 'Input'
  },
  {
    field: 'WarehouseName',
    label: '采购仓库名称',
     component: 'Input'
  },
  {
    field: 'SupplierName',
    label: '供应商名称',
     component: 'Input'
  },
  {
    field: 'SupplierCode',
    label: '供应商编号',
     component: 'Input'
  },
  {
    field: 'SubtotalAmount',
    label: '应付金额(SKU不含税+运费)',
     component: 'Input'
  },
  {
    field: 'PayableAmount',
    label: '应付金额（SKU含税+运费）',
     component: 'Input'
  },
  {
    field: 'TaxAmount',
    label: '税费',
     component: 'Input'
  },
  {
    field: 'ShippingFee',
    label: '运费',
     component: 'Input'
  },
  {
    field: 'TotalAmount',
    label: '总金额',
     component: 'Input'
  },
  {
    field: 'ActualPayment',
    label: '总实际支付金额',
     component: 'Input'
  },
  {
    field: 'ExpectedDeliveryDate',
    label: '预计到货时间',
        component: 'DatePicker',
        componentProps: { type: 'date' }
  },
  {
    field: 'ExpectedFactoryDate',
    label: '预计出厂时间',
        component: 'DatePicker',
        componentProps: { type: 'date' }
  },
  {
    field: 'CurrentFollower',
    label: '当前跟单员',
     component: 'Input'
  },
  {
    field: 'ReceiverId',
    label: '收件人',
     component: 'Input'
  },
  {
    field: 'ApproveId',
    label: '审批人',
     component: 'Input'
  },
  {
    field: 'ApproveTime',
    label: '审批时间',
        component: 'DatePicker',
        componentProps: { type: 'date' }
  },
  {
    field: 'ReApprove',
    label: '复审员',
     component: 'Input'
  },
  {
    field: 'BuyerId',
    label: '采购员',
     component: 'Input'
  },
  {
    field: 'ReplenishmentMethod',
    label: '补货方式',
     component: 'Input'
  },
  {
    field: 'Status',
    label: '采购单状态',
        component: 'RadioGroup',
        componentProps: { options: [] },
        optionApi: async () => { }
  },
  {
    field: 'Is1688Order',
    label: '是否1688采购单',
      component: 'Switch',
      componentProps: {
        options: [
          { label: '启用', value: 1 },
          { label: '禁用', value: 0 }
        ]
      },
  },
  {
    field: 'PaymentStatus',
    label: '付款状态',
        component: 'RadioGroup',
        componentProps: { options: [] },
        optionApi: async () => { }
  },
  {
    field: 'PaymentMethod',
    label: '支付方式',
     component: 'Input'
  },
  {
    field: 'PaymentAccount',
    label: '支付账号',
     component: 'Input'
  },
  {
    field: 'PaymentCycleType',
    label: '支付周期类型',
     component: 'Input'
  },
  {
    field: 'CollectType',
    label: '收款方式',
     component: 'Input'
  },
  {
    field: 'CollectAccount',
    label: '收款账户名',
     component: 'Input'
  },
  {
    field: 'TransportPaymentMethod',
    label: '运输支付方式',
     component: 'Input'
  },
  {
    field: 'TransportResponsibleParty',
    label: '运输承担方',
     component: 'Input'
  },
  {
    field: 'OrganizationId',
    label: '绑定组织机构',
     component: 'Input'
  },
  {
    field: 'ReplenishmentPo',
    label: '补货采购主单',
     component: 'Input'
  },
  {
    field: 'ReferenceNumber',
    label: '参考号',
     component: 'Input'
  },
  {
    field: 'WebOrderNumber',
    label: '网采单号',
     component: 'Input'
  },
  {
    field: 'TrackingNumber',
    label: '跟踪号',
     component: 'Input'
  },
  {
    field: 'ShippingMethod',
    label: '供应商货运方式',
     component: 'Input'
  },
  {
    field: 'TransitWarehouseCode',
    label: '中转仓库代码',
     component: 'Input'
  },
  {
    field: 'TransitWarehouse',
    label: '中转仓库',
     component: 'Input'
  },
  {
    field: 'Remark',
    label: '采购单备注',
     component: 'Input'
  },
  {
    field: 'InboundId',
    label: '入库单id',
     component: 'Input'
  },
  {
    field: 'InboundNo',
    label: '入库单号',
     component: 'Input'
  },
  {
    field: 'Version',
    label: '数据版本号',
     component: 'Input'
  },
  {
    field: 'Creator',
    label: '创建人',
     component: 'Input'
  },
  {
    field: 'Updator',
    label: '修改人',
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
        formData.Is1688Order = formData.Is1688Order ? 1 : 0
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
        setValues({ Is1688Order: currentRow.Is1688Order == 1 })
  },
  { deep: true, immediate: true }
)
 
defineExpose({ 
  submit,
  setValues
})
</script>

