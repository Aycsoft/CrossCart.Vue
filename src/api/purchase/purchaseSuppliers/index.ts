import request from '@/axios'
import { PurchaseSuppliersRequestParam, PurchaseSuppliersInfo } from './types'
 
/**
 * @Description: 获取供应商信息管理列表
 * @returns 供应商信息管理列表
 */
export const getPurchaseSuppliersListApi = (data: PurchaseSuppliersRequestParam) => {
  return request.get({ url: '/PurchaseSuppliers/GetList', params: data })
}
 
/**
 * @Description: 获取供应商信息管理详细信息
 * @returns 供应商信息管理信息
 */
export const getPurchaseSuppliersByIdApi = (id: string) => {
  return request.get({ url: `/PurchaseSuppliers/Get/${id}` })
}
 
/**
 * @Description: 创建供应商信息管理
 * @param data 供应商信息管理信息
 * @returns 供应商信息管理信息
 */
export function createPurchaseSuppliersApi(data: PurchaseSuppliersInfo) {
  return request.post({ url: '/PurchaseSuppliers/create', data })
}
 
/**
 * @Description: 更新供应商信息管理
 * @param data 供应商信息管理信息
 * @returns 供应商信息管理信息
 */
export function updatePurchaseSuppliersApi(data: string) {
  return request.put({ url: `/PurchaseSuppliers/update`, data })
}
 
/**
 * @Description: 更新供应商信息管理（部分字段）
 * @param id 供应商信息管理ID
 * @param data 供应商信息管理信息
 * @returns 供应商信息管理信息
 */
export function patchPurchaseSuppliersApi(id: string, data: string) {
  return request.patch({ url: `/PurchaseSuppliers/patch/${id}`, data })
}
 
/**
 * @Description: 批量更新供应商信息管理
 * @param ids 供应商信息管理ID列表
 * @param data 供应商信息管理信息
 * @returns 更新成功数量
 */
export function batchPatchPurchaseSuppliersApi(ids: string[] | string, data: Partial<PurchaseSuppliersInfo>) {
  return request.patch({ url: `/PurchaseSuppliers/batch_patch/${ids}`, data })
}
 
/**
 * @Description: 删除供应商信息管理
 * @param id 供应商信息管理ID
 * @returns 删除结果
 */
export function deletePurchaseSuppliersApi(id: string) {
  return request.delete({ url: `/PurchaseSuppliers/delete/${id}` })
}
 
/**
 * @Description: 批量删除供应商信息管理
 * @param ids 供应商信息管理ID列表
 * @returns 删除结果
 */
export function batchDeletePurchaseSuppliersApi(ids: string[]) {
  return request.delete({ url: `/PurchaseSuppliers/batch_delete/${ids}` })
}
 
 
