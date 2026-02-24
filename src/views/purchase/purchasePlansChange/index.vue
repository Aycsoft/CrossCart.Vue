
<template>
  <ContentWrap title="采购计划变更记录">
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
  getPurchasePlansChangeListApi,
  createPurchasePlansChangeApi,
  updatePurchasePlansChangeApi,
  batchDeletePurchasePlansChangeApi,

} from '@/api/purchase/purchasePlansChange'
import type { PurchasePlansChangeInfo } from '@/api/purchase/purchasePlansChange/types'
 
// ================== 表格与分页 ==================
const { tableRegister, tableState, tableMethods } = useTable({
  fetchDataApi: async () => {
    const { pageSize, currentPage } = tableState
    const res = await getPurchasePlansChangeListApi({
      PageIndex: unref(currentPage),
      PageSize: unref(pageSize),
      ...unref(searchParams)
    })
    return {
      list: res.Item || [],
      total: res.Total || 0
    }
  },
  fetchDelApi: async () => !!(await batchDeletePurchasePlansChangeApi(unref(ids)))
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
    field: 'ChangeNo',
    label: '变更单号',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'Remark',
    label: '备注',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'PurchaseNo',
    label: '采购单号',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'PurchaseId',
    label: '采购单号id',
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
    field: 'PurchaseWarehouseCode',
    label: '采购仓库代码',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'PurchaseWarehouseName',
    label: '采购仓库名称',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'TransitWarehouseCode',
    label: '中转仓代码',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'TransitWarehouseName',
    label: '中转仓名称',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'TotalAmountBefore',
    label: '总金额变化钱',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'TotalAmountAfter',
    label: '总金额变化后',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'TaxableAmountBefore',
    label: '商品金额(含税)变化前',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'TaxableAmountAfter',
    label: '商品金额(含税)变化后',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'TaxFreeAmountBefore',
    label: '商品金额(不含税)变化前',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'TaxFreeAmountAfter',
    label: '商品金额(不含税)变化后',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'TotalQuantityBefore',
    label: '总采购数量变化前',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'TotalQuantityAfter',
    label: '总采购数量变化后',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'GiftQuantityBefore',
    label: '总赠品数量变化前',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'GiftQuantityAfter',
    label: '总赠品数量变化后',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'LogisticsFeeBefore',
    label: '物流费变化前',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'LogisticsFeeAfter',
    label: '物流费变化后',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'DiscountAmountBefor',
    label: '优惠金额变化前',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'DiscountAmountAfter',
    label: '优惠金额变化后',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'TaxAmountBefore',
    label: '税额变化前',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'TaxAmountAfter',
    label: '税额变化后',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'PrepaymentRatioBefore',
    label: '预付比例变化前',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'PrepaymentRatioAfter',
    label: '预付比例变化后',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'BuyerId',
    label: '采购员id',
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
          const row = data.row as PurchasePlansChangeInfo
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
const currentRow = ref<PurchasePlansChangeInfo>()
const actionType = ref('')
const handleFormRef = ref()
const saveLoading = ref(false)

const openAddDialog = () => {
  dialogTitle.value = '新增'
  currentRow.value = undefined
  dialogVisible.value = true
  actionType.value = ''
}

const openDialog = (row: PurchasePlansChangeInfo, type: string) => {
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
      const res = await updatePurchasePlansChangeApi(formData)
      if (res) ElMessage.success('更新成功')
    } else {
      const res = await createPurchasePlansChangeApi(formData)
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

const delData = async (row?: PurchasePlansChangeInfo) => {
  const elTableExpose = await getElTableExpose()
  ids.value = row ? [row.Id] : elTableExpose?.getSelectionRows().map((v: PurchasePlansChangeInfo) => v.Id) || []
  if (!ids.value.length) return
  delLoading.value = true
  await delList(unref(ids).length).finally(() => {
    delLoading.value = false
  })
}
</script>