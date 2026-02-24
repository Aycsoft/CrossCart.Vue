import request from '@/axios'
import { PurchaseSupplierPaymentRequestParam, PurchaseSupplierPaymentInfo } from './types'
 
/**
 * @Description: 获取供应商付款账户列表
 * @returns 供应商付款账户列表
 */
export const getPurchaseSupplierPaymentListApi = (data: PurchaseSupplierPaymentRequestParam) => {
  return request.get({ url: '/PurchaseSupplierPayment/GetList', params: data })
}
 
/**
 * @Description: 获取供应商付款账户详细信息
 * @returns 供应商付款账户信息
 */
export const getPurchaseSupplierPaymentByIdApi = (id: string) => {
  return request.get({ url: `/PurchaseSupplierPayment/Get/${id}` })
}
 
/**
 * @Description: 创建供应商付款账户
 * @param data 供应商付款账户信息
 * @returns 供应商付款账户信息
 */
export function createPurchaseSupplierPaymentApi(data: PurchaseSupplierPaymentInfo) {
  return request.post({ url: '/PurchaseSupplierPayment/create', data })
}
 
/**
 * @Description: 更新供应商付款账户
 * @param data 供应商付款账户信息
 * @returns 供应商付款账户信息
 */
export function updatePurchaseSupplierPaymentApi(data: string) {
  return request.put({ url: `/PurchaseSupplierPayment/update`, data })
}
 
/**
 * @Description: 更新供应商付款账户（部分字段）
 * @param id 供应商付款账户ID
 * @param data 供应商付款账户信息
 * @returns 供应商付款账户信息
 */
export function patchPurchaseSupplierPaymentApi(id: string, data: string) {
  return request.patch({ url: `/PurchaseSupplierPayment/patch/${id}`, data })
}
 
/**
 * @Description: 批量更新供应商付款账户
 * @param ids 供应商付款账户ID列表
 * @param data 供应商付款账户信息
 * @returns 更新成功数量
 */
export function batchPatchPurchaseSupplierPaymentApi(ids: string[] | string, data: Partial<PurchaseSupplierPaymentInfo>) {
  return request.patch({ url: `/PurchaseSupplierPayment/batch_patch/${ids}`, data })
}
 
/**
 * @Description: 删除供应商付款账户
 * @param id 供应商付款账户ID
 * @returns 删除结果
 */
export function deletePurchaseSupplierPaymentApi(id: string) {
  return request.delete({ url: `/PurchaseSupplierPayment/delete/${id}` })
}
 
/**
 * @Description: 批量删除供应商付款账户
 * @param ids 供应商付款账户ID列表
 * @returns 删除结果
 */
export function batchDeletePurchaseSupplierPaymentApi(ids: string[]) {
  return request.delete({ url: `/PurchaseSupplierPayment/batch_delete/${ids}` })
}
 
 
