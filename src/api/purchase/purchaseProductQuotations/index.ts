import request from '@/axios'
import { PurchaseProductQuotationsRequestParam, PurchaseProductQuotationsInfo } from './types'
 
/**
 * @Description: 获取产品报价管理列表
 * @returns 产品报价管理列表
 */
export const getPurchaseProductQuotationsListApi = (data: PurchaseProductQuotationsRequestParam) => {
  return request.get({ url: '/PurchaseProductQuotations/GetList', params: data })
}
 
/**
 * @Description: 获取产品报价管理详细信息
 * @returns 产品报价管理信息
 */
export const getPurchaseProductQuotationsByIdApi = (id: string) => {
  return request.get({ url: `/PurchaseProductQuotations/Get/${id}` })
}
 
/**
 * @Description: 创建产品报价管理
 * @param data 产品报价管理信息
 * @returns 产品报价管理信息
 */
export function createPurchaseProductQuotationsApi(data: PurchaseProductQuotationsInfo) {
  return request.post({ url: '/PurchaseProductQuotations/create', data })
}
 
/**
 * @Description: 更新产品报价管理
 * @param data 产品报价管理信息
 * @returns 产品报价管理信息
 */
export function updatePurchaseProductQuotationsApi(data: string) {
  return request.put({ url: `/PurchaseProductQuotations/update`, data })
}
 
/**
 * @Description: 更新产品报价管理（部分字段）
 * @param id 产品报价管理ID
 * @param data 产品报价管理信息
 * @returns 产品报价管理信息
 */
export function patchPurchaseProductQuotationsApi(id: string, data: string) {
  return request.patch({ url: `/PurchaseProductQuotations/patch/${id}`, data })
}
 
/**
 * @Description: 批量更新产品报价管理
 * @param ids 产品报价管理ID列表
 * @param data 产品报价管理信息
 * @returns 更新成功数量
 */
export function batchPatchPurchaseProductQuotationsApi(ids: string[] | string, data: Partial<PurchaseProductQuotationsInfo>) {
  return request.patch({ url: `/PurchaseProductQuotations/batch_patch/${ids}`, data })
}
 
/**
 * @Description: 删除产品报价管理
 * @param id 产品报价管理ID
 * @returns 删除结果
 */
export function deletePurchaseProductQuotationsApi(id: string) {
  return request.delete({ url: `/PurchaseProductQuotations/delete/${id}` })
}
 
/**
 * @Description: 批量删除产品报价管理
 * @param ids 产品报价管理ID列表
 * @returns 删除结果
 */
export function batchDeletePurchaseProductQuotationsApi(ids: string[]) {
  return request.delete({ url: `/PurchaseProductQuotations/batch_delete/${ids}` })
}
 
 
