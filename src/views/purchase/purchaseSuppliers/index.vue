
<template>
  <ContentWrap title="供应商信息管理">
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
  getPurchaseSuppliersListApi,
  createPurchaseSuppliersApi,
  updatePurchaseSuppliersApi,
  batchDeletePurchaseSuppliersApi,

} from '@/api/purchase/purchaseSuppliers'
import type { PurchaseSuppliersInfo } from '@/api/purchase/purchaseSuppliers/types'
 
// ================== 表格与分页 ==================
const { tableRegister, tableState, tableMethods } = useTable({
  fetchDataApi: async () => {
    const { pageSize, currentPage } = tableState
    const res = await getPurchaseSuppliersListApi({
      PageIndex: unref(currentPage),
      PageSize: unref(pageSize),
      ...unref(searchParams)
    })
    return {
      list: res.Item || [],
      total: res.Total || 0
    }
  },
  fetchDelApi: async () => !!(await batchDeletePurchaseSuppliersApi(unref(ids)))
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
    field: 'SupplierCode',
    label: '供应商代码',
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
    field: 'EnglishName',
    label: '供应商英文名',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'ProductGrade',
    label: '产品等级',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'SupplierType',
    label: '供应商类型',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'CooperationType',
    label: '合作类型',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'MainCategory',
    label: '主营品类',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'OrganizationId',
    label: '绑定组织机构ID',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'WebsiteUrl',
    label: '店铺网址',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'Province',
    label: '省份',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'City',
    label: '城市',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'StreetAddress',
    label: '街道地址',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'Notes',
    label: '备注',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'DefaultPurchaser',
    label: '默认采购员',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'DeveloperId',
    label: '供应商开发人ID',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'AffiliatedPurchaserId',
    label: '附属采购员ID',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'DefaultFollowerId',
    label: '默认跟单员ID',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'IsOnlineSupplier',
    label: '是否网采供应商',
    sortable: true,
      table: {
        slots: {
          default: (data: any) => (
            <ElTag type={data.row.IsOnlineSupplier == 0 ? 'danger' : 'success'}>
              {data.row.IsOnlineSupplier == 1 ? '启用' : '禁用'}
            </ElTag>
          )
        }
      },
  },
  {
    field: 'BringNotesToPurchase',
    label: '备注随供应商带出至采购备注',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'QcDefectiveHandling',
    label: 'QC不良品处理方式',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'TaxId',
    label: '供应商税号',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'PaymentMethod',
    label: '结算方式',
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
    field: 'DefaultTransportMethod',
    label: '默认运输方式',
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
    field: 'DefaultPaymentMethod',
    label: '默认收款方式',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'ContractNotes',
    label: '合同注意事项',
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
          const row = data.row as PurchaseSuppliersInfo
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
const currentRow = ref<PurchaseSuppliersInfo>()
const actionType = ref('')
const handleFormRef = ref()
const saveLoading = ref(false)

const openAddDialog = () => {
  dialogTitle.value = '新增'
  currentRow.value = undefined
  dialogVisible.value = true
  actionType.value = ''
}

const openDialog = (row: PurchaseSuppliersInfo, type: string) => {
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
      const res = await updatePurchaseSuppliersApi(formData)
      if (res) ElMessage.success('更新成功')
    } else {
      const res = await createPurchaseSuppliersApi(formData)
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

const delData = async (row?: PurchaseSuppliersInfo) => {
  const elTableExpose = await getElTableExpose()
  ids.value = row ? [row.Id] : elTableExpose?.getSelectionRows().map((v: PurchaseSuppliersInfo) => v.Id) || []
  if (!ids.value.length) return
  delLoading.value = true
  await delList(unref(ids).length).finally(() => {
    delLoading.value = false
  })
}
</script>