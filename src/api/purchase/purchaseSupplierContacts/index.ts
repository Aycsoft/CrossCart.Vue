import request from '@/axios'
import { PurchaseSupplierContactsRequestParam, PurchaseSupplierContactsInfo } from './types'
 
/**
 * @Description: 获取供应商联系人列表
 * @returns 供应商联系人列表
 */
export const getPurchaseSupplierContactsListApi = (data: PurchaseSupplierContactsRequestParam) => {
  return request.get({ url: '/PurchaseSupplierContacts/GetList', params: data })
}
 
/**
 * @Description: 获取供应商联系人详细信息
 * @returns 供应商联系人信息
 */
export const getPurchaseSupplierContactsByIdApi = (id: string) => {
  return request.get({ url: `/PurchaseSupplierContacts/Get/${id}` })
}
 
/**
 * @Description: 创建供应商联系人
 * @param data 供应商联系人信息
 * @returns 供应商联系人信息
 */
export function createPurchaseSupplierContactsApi(data: PurchaseSupplierContactsInfo) {
  return request.post({ url: '/PurchaseSupplierContacts/create', data })
}
 
/**
 * @Description: 更新供应商联系人
 * @param data 供应商联系人信息
 * @returns 供应商联系人信息
 */
export function updatePurchaseSupplierContactsApi(data: string) {
  return request.put({ url: `/PurchaseSupplierContacts/update`, data })
}
 
/**
 * @Description: 更新供应商联系人（部分字段）
 * @param id 供应商联系人ID
 * @param data 供应商联系人信息
 * @returns 供应商联系人信息
 */
export function patchPurchaseSupplierContactsApi(id: string, data: string) {
  return request.patch({ url: `/PurchaseSupplierContacts/patch/${id}`, data })
}
 
/**
 * @Description: 批量更新供应商联系人
 * @param ids 供应商联系人ID列表
 * @param data 供应商联系人信息
 * @returns 更新成功数量
 */
export function batchPatchPurchaseSupplierContactsApi(ids: string[] | string, data: Partial<PurchaseSupplierContactsInfo>) {
  return request.patch({ url: `/PurchaseSupplierContacts/batch_patch/${ids}`, data })
}
 
/**
 * @Description: 删除供应商联系人
 * @param id 供应商联系人ID
 * @returns 删除结果
 */
export function deletePurchaseSupplierContactsApi(id: string) {
  return request.delete({ url: `/PurchaseSupplierContacts/delete/${id}` })
}
 
/**
 * @Description: 批量删除供应商联系人
 * @param ids 供应商联系人ID列表
 * @returns 删除结果
 */
export function batchDeletePurchaseSupplierContactsApi(ids: string[]) {
  return request.delete({ url: `/PurchaseSupplierContacts/batch_delete/${ids}` })
}
 
 
