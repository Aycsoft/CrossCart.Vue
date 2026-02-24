
<template>
  <ContentWrap title="采购计划表">
    <Search
      :schema="allSchemas.searchSchema"
      @reset="setSearchParams"
      @search="setSearchParams"
      layout="inline"
      button-position="right"
    />
    <ElDivider />

    <div class="mb-10px">
        <Permission permission="Create">
          <BaseButton type="primary" @click="openAddDialog">新增</BaseButton>
        </Permission>
        <Permission permission="Delete">
          <BaseButton :loading="delLoading" type="danger" @click="delData()">删除</BaseButton>
        </Permission>
    </div>

    <Table
      v-model:current-page="currentPage"
      v-model:page-size="pageSize"
      showAction
      :columns="allSchemas.tableColumns"
      :data="dataList"
      :loading="loading"
      @register="tableRegister"
      @refresh="getList"
      :pagination="{ total }"
    />
  </ContentWrap>

  <Dialog v-model="dialogVisible" :title="dialogTitle">
    <handleForm
      ref="handleFormRef"
      :current-row="currentRow"
      :actionType="actionType"
    />
    <template #footer>
      <BaseButton
        v-if="actionType !== 'detail'"
        type="primary"
        :loading="saveLoading"
        @click="save"
      >
        保存
      </BaseButton>
      <BaseButton @click="dialogVisible = false">
          关闭
      </BaseButton>
    </template>
  </Dialog>
</template>

<script setup lang="tsx">
// ================== 导入 ==================
import { ref, unref, reactive } from 'vue'
import { ElDivider, ElMessage, ElTag } from 'element-plus'
import { ContentWrap } from '@/components/ContentWrap'
import { Table } from '@/components/Table'
import { Search } from '@/components/Search'
import { BaseButton } from '@/components/Button'
import Permission from '@/components/Permission/src/Permission.vue'
import handleForm from './components/handleForm.vue'
import { useTable } from '@/hooks/web/useTable'
import { CrudSchema, useCrudSchemas } from '@/hooks/web/useCrudSchemas'
import {
  getPurchasePlansListApi,
  createPurchasePlansApi,
  updatePurchasePlansApi,
  batchDeletePurchasePlansApi,

} from '@/api/purchase/purchasePlans'
import type { PurchasePlansInfo } from '@/api/purchase/purchasePlans/types'
 
// ================== 表格与分页 ==================
const { tableRegister, tableState, tableMethods } = useTable({
  fetchDataApi: async () => {
    const { pageSize, currentPage } = tableState
    const res = await getPurchasePlansListApi({
      PageIndex: unref(currentPage),
      PageSize: unref(pageSize),
      ...unref(searchParams)
    })
    return {
      list: res.Item || [],
      total: res.Total || 0
    }
  },
  fetchDelApi: async () => !!(await batchDeletePurchasePlansApi(unref(ids)))
})

const { total, loading, dataList, pageSize, currentPage } = tableState
const { getList, getElTableExpose, delList } = tableMethods
 
// ================== 自定义数据缓存 ==================
 
// ================== CRUD 配置 ==================
const crudSchemas = reactive<CrudSchema[]>([
  {
    field: 'selection',
    search: { hidden: true },
    table: { type: 'selection' }
  },
  {
    field: 'index',
    label: '序号',
    search: { hidden: true },
    table: { type: 'index' }
  },
  {
    field: 'PoNumber',
    label: '采购单号',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'PoType',
    label: '采购单类型',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'WarehouseCode',
    label: '采购仓库',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'WarehouseName',
    label: '采购仓库名称',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'SupplierName',
    label: '供应商名称',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'SupplierCode',
    label: '供应商编号',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'SubtotalAmount',
    label: '应付金额(SKU不含税+运费)',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'PayableAmount',
    label: '应付金额（SKU含税+运费）',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'TaxAmount',
    label: '税费',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'ShippingFee',
    label: '运费',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'TotalAmount',
    label: '总金额',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'ActualPayment',
    label: '总实际支付金额',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'ExpectedDeliveryDate',
    label: '预计到货时间',
    sortable: true,
      search: {
        component: 'DatePicker',
        componentProps: { type: 'date' }
      },
  },
  {
    field: 'ExpectedFactoryDate',
    label: '预计出厂时间',
    sortable: true,
      search: {
        component: 'DatePicker',
        componentProps: { type: 'date' }
      },
  },
  {
    field: 'CurrentFollower',
    label: '当前跟单员',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'ReceiverId',
    label: '收件人',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'ApproveId',
    label: '审批人',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'ApproveTime',
    label: '审批时间',
    sortable: true,
      search: {
        component: 'DatePicker',
        componentProps: { type: 'date' }
      },
  },
  {
    field: 'ReApprove',
    label: '复审员',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'BuyerId',
    label: '采购员',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'ReplenishmentMethod',
    label: '补货方式',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'Status',
    label: '采购单状态',
    sortable: true,
      search: {
        component: 'RadioGroup',
        componentProps: { options: [] },
        optionApi: async () => { }
      },
  },
  {
    field: 'Is1688Order',
    label: '是否1688采购单',
    sortable: true,
      table: {
        slots: {
          default: (data: any) => (
            <ElTag type={data.row.Is1688Order == 0 ? 'danger' : 'success'}>
              {data.row.Is1688Order == 1 ? '启用' : '禁用'}
            </ElTag>
          )
        }
      },
  },
  {
    field: 'PaymentStatus',
    label: '付款状态',
    sortable: true,
      search: {
        component: 'RadioGroup',
        componentProps: { options: [] },
        optionApi: async () => { }
      },
  },
  {
    field: 'PaymentMethod',
    label: '支付方式',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'PaymentAccount',
    label: '支付账号',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'PaymentCycleType',
    label: '支付周期类型',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'CollectType',
    label: '收款方式',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'CollectAccount',
    label: '收款账户名',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'TransportPaymentMethod',
    label: '运输支付方式',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'TransportResponsibleParty',
    label: '运输承担方',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'OrganizationId',
    label: '绑定组织机构',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'ReplenishmentPo',
    label: '补货采购主单',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'ReferenceNumber',
    label: '参考号',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'WebOrderNumber',
    label: '网采单号',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'TrackingNumber',
    label: '跟踪号',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'ShippingMethod',
    label: '供应商货运方式',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'TransitWarehouseCode',
    label: '中转仓库代码',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'TransitWarehouse',
    label: '中转仓库',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'Remark',
    label: '采购单备注',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'InboundId',
    label: '入库单id',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'InboundNo',
    label: '入库单号',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'Version',
    label: '数据版本号',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'Creator',
    label: '创建人',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'Updator',
    label: '修改人',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'action',
    label: '操作',
    search: { hidden: true },
    table: {
      width: 240,
      slots: {
        default: (data: any) => {
          const row = data.row as PurchasePlansInfo
          return (
            <>
                <Permission permission="Update">
                  <BaseButton type="primary" onClick={() => openDialog(row, 'edit')}>编辑</BaseButton>
                </Permission>
                <Permission permission="Read">
                  <BaseButton type="success" onClick={() => openDialog(row, 'detail')}>详情</BaseButton>
                </Permission>
                <Permission permission="Delete">
                  <BaseButton type="danger" onClick={() => delData(row)}>删除</BaseButton>
                </Permission>
            </>
          )
        }
      }
    }
  }
])
 
const { allSchemas } = useCrudSchemas(crudSchemas)
 
// ================== 查询参数与操作 ==================
const searchParams = ref({})
const setSearchParams = (params: any) => {
  currentPage.value = 1
  searchParams.value = params
  getList()
}
 
// ================== 弹窗与表单 ==================
const dialogVisible = ref(false)
const dialogTitle = ref('')
const currentRow = ref<PurchasePlansInfo>()
const actionType = ref('')
const handleFormRef = ref()
const saveLoading = ref(false)

const openAddDialog = () => {
  dialogTitle.value = '新增'
  currentRow.value = undefined
  dialogVisible.value = true
  actionType.value = ''
}

const openDialog = (row: PurchasePlansInfo, type: string) => {
  dialogTitle.value = type === 'edit' ? '编辑' : '详情'
  actionType.value = type
  currentRow.value = row
  dialogVisible.value = true
}

const save = async () => {
  const handleForm = unref(handleFormRef)
  const formData = await handleForm?.submit()
  if (!formData) return
  saveLoading.value = true
  try {
    if (actionType.value === 'edit') {
      formData.Id = currentRow.value?.Id
      const res = await updatePurchasePlansApi(formData)
      if (res) ElMessage.success('更新成功')
    } else {
      const res = await createPurchasePlansApi(formData)
      if (res) ElMessage.success('创建成功')
    }
    currentPage.value = 1
    getList()
  } catch (error) {
    console.log(error)
  } finally {
    saveLoading.value = false
    dialogVisible.value = false
  }
}
 
// ================== 删除与导出 ==================
const delLoading = ref(false)
const ids = ref<string[]>([])

const delData = async (row?: PurchasePlansInfo) => {
  const elTableExpose = await getElTableExpose()
  ids.value = row ? [row.Id] : elTableExpose?.getSelectionRows().map((v: PurchasePlansInfo) => v.Id) || []
  if (!ids.value.length) return
  delLoading.value = true
  await delList(unref(ids).length).finally(() => {
    delLoading.value = false
  })
}
</script>