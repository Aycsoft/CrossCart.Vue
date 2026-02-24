
<template>
  <ContentWrap title="供应商付款账户">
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
  getPurchaseSupplierPaymentListApi,
  createPurchaseSupplierPaymentApi,
  updatePurchaseSupplierPaymentApi,
  batchDeletePurchaseSupplierPaymentApi,

} from '@/api/purchase/purchaseSupplierPayment'
import type { PurchaseSupplierPaymentInfo } from '@/api/purchase/purchaseSupplierPayment/types'
 
// ================== 表格与分页 ==================
const { tableRegister, tableState, tableMethods } = useTable({
  fetchDataApi: async () => {
    const { pageSize, currentPage } = tableState
    const res = await getPurchaseSupplierPaymentListApi({
      PageIndex: unref(currentPage),
      PageSize: unref(pageSize),
      ...unref(searchParams)
    })
    return {
      list: res.Item || [],
      total: res.Total || 0
    }
  },
  fetchDelApi: async () => !!(await batchDeletePurchaseSupplierPaymentApi(unref(ids)))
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
    field: 'SupplierId',
    label: '供应商ID',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'PaymentMethod',
    label: '收款方式(非现金)',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'BankBranchPlatform',
    label: '支行/平台',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'SwiftCode',
    label: '银行国际代码',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'AccountNumber',
    label: '账户',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'AccountName',
    label: '账户名',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'PayeeName',
    label: '收款人',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'PayeeCompany',
    label: '收款公司',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'Status',
    label: '状态(可用/不可用)',
    sortable: true,
      search: {
        component: 'RadioGroup',
        componentProps: { options: [] },
        optionApi: async () => { }
      },
  },
  {
    field: 'IsDefault',
    label: '是否默认账号',
    sortable: true,
      table: {
        slots: {
          default: (data: any) => (
            <ElTag type={data.row.IsDefault == 0 ? 'danger' : 'success'}>
              {data.row.IsDefault == 1 ? '启用' : '禁用'}
            </ElTag>
          )
        }
      },
  },
  {
    field: 'action',
    label: '操作',
    search: { hidden: true },
    table: {
      width: 240,
      slots: {
        default: (data: any) => {
          const row = data.row as PurchaseSupplierPaymentInfo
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
const currentRow = ref<PurchaseSupplierPaymentInfo>()
const actionType = ref('')
const handleFormRef = ref()
const saveLoading = ref(false)

const openAddDialog = () => {
  dialogTitle.value = '新增'
  currentRow.value = undefined
  dialogVisible.value = true
  actionType.value = ''
}

const openDialog = (row: PurchaseSupplierPaymentInfo, type: string) => {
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
      const res = await updatePurchaseSupplierPaymentApi(formData)
      if (res) ElMessage.success('更新成功')
    } else {
      const res = await createPurchaseSupplierPaymentApi(formData)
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

const delData = async (row?: PurchaseSupplierPaymentInfo) => {
  const elTableExpose = await getElTableExpose()
  ids.value = row ? [row.Id] : elTableExpose?.getSelectionRows().map((v: PurchaseSupplierPaymentInfo) => v.Id) || []
  if (!ids.value.length) return
  delLoading.value = true
  await delList(unref(ids).length).finally(() => {
    delLoading.value = false
  })
}
</script>