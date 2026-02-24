
<template>
  <ContentWrap title="采购计划变更记录详情">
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
  getPurchasePlansChangeDetailListApi,
  createPurchasePlansChangeDetailApi,
  updatePurchasePlansChangeDetailApi,
  batchDeletePurchasePlansChangeDetailApi,

} from '@/api/purchase/purchasePlansChangeDetail'
import type { PurchasePlansChangeDetailInfo } from '@/api/purchase/purchasePlansChangeDetail/types'
 
// ================== 表格与分页 ==================
const { tableRegister, tableState, tableMethods } = useTable({
  fetchDataApi: async () => {
    const { pageSize, currentPage } = tableState
    const res = await getPurchasePlansChangeDetailListApi({
      PageIndex: unref(currentPage),
      PageSize: unref(pageSize),
      ...unref(searchParams)
    })
    return {
      list: res.Item || [],
      total: res.Total || 0
    }
  },
  fetchDelApi: async () => !!(await batchDeletePurchasePlansChangeDetailApi(unref(ids)))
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
    field: 'PlanChangeId',
    label: '计划变更id',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'PurchasePlanDetailId',
    label: '采购计划详情id',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'QuantityBefore',
    label: '采购数量变化前',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'QuantityAfter',
    label: '采购数量变化后',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'GiftQuantityBefore',
    label: '赠品数量变化前',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'GiftQuantityAfter',
    label: '赠品数量变化后',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'UnitPriceTaxInclusiveBefore',
    label: '单价(含税)变化前',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'UnitPriceTaxInclusiveAfter',
    label: '单价(含税)变化后',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'UnitPriceTaxExclusiveBefore',
    label: '单价(不含税)变化前',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'UnitPriceTaxExclusiveAfter',
    label: '单价(不含税)变化后',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'ProductAmountBefore',
    label: '商品金额变化前',
    sortable: true,
      search: { component: 'Input' },
  },
  {
    field: 'ProductAmountAfter',
    label: '商品金额变化后',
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
          const row = data.row as PurchasePlansChangeDetailInfo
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
const currentRow = ref<PurchasePlansChangeDetailInfo>()
const actionType = ref('')
const handleFormRef = ref()
const saveLoading = ref(false)

const openAddDialog = () => {
  dialogTitle.value = '新增'
  currentRow.value = undefined
  dialogVisible.value = true
  actionType.value = ''
}

const openDialog = (row: PurchasePlansChangeDetailInfo, type: string) => {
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
      const res = await updatePurchasePlansChangeDetailApi(formData)
      if (res) ElMessage.success('更新成功')
    } else {
      const res = await createPurchasePlansChangeDetailApi(formData)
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

const delData = async (row?: PurchasePlansChangeDetailInfo) => {
  const elTableExpose = await getElTableExpose()
  ids.value = row ? [row.Id] : elTableExpose?.getSelectionRows().map((v: PurchasePlansChangeDetailInfo) => v.Id) || []
  if (!ids.value.length) return
  delLoading.value = true
  await delList(unref(ids).length).finally(() => {
    delLoading.value = false
  })
}
</script>