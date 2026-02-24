import request from '@/axios'
import { PurchasePlansChangeRequestParam, PurchasePlansChangeInfo } from './types'
 
/**
 * @Description: 获取采购计划变更记录列表
 * @returns 采购计划变更记录列表
 */
export const getPurchasePlansChangeListApi = (data: PurchasePlansChangeRequestParam) => {
  return request.get({ url: '/PurchasePlansChange/GetList', params: data })
}
 
/**
 * @Description: 获取采购计划变更记录详细信息
 * @returns 采购计划变更记录信息
 */
export const getPurchasePlansChangeByIdApi = (id: string) => {
  return request.get({ url: `/PurchasePlansChange/Get/${id}` })
}
 
/**
 * @Description: 创建采购计划变更记录
 * @param data 采购计划变更记录信息
 * @returns 采购计划变更记录信息
 */
export function createPurchasePlansChangeApi(data: PurchasePlansChangeInfo) {
  return request.post({ url: '/PurchasePlansChange/create', data })
}
 
/**
 * @Description: 更新采购计划变更记录
 * @param data 采购计划变更记录信息
 * @returns 采购计划变更记录信息
 */
export function updatePurchasePlansChangeApi(data: string) {
  return request.put({ url: `/PurchasePlansChange/update`, data })
}
 
/**
 * @Description: 更新采购计划变更记录（部分字段）
 * @param id 采购计划变更记录ID
 * @param data 采购计划变更记录信息
 * @returns 采购计划变更记录信息
 */
export function patchPurchasePlansChangeApi(id: string, data: string) {
  return request.patch({ url: `/PurchasePlansChange/patch/${id}`, data })
}
 
/**
 * @Description: 批量更新采购计划变更记录
 * @param ids 采购计划变更记录ID列表
 * @param data 采购计划变更记录信息
 * @returns 更新成功数量
 */
export function batchPatchPurchasePlansChangeApi(ids: string[] | string, data: Partial<PurchasePlansChangeInfo>) {
  return request.patch({ url: `/PurchasePlansChange/batch_patch/${ids}`, data })
}
 
/**
 * @Description: 删除采购计划变更记录
 * @param id 采购计划变更记录ID
 * @returns 删除结果
 */
export function deletePurchasePlansChangeApi(id: string) {
  return request.delete({ url: `/PurchasePlansChange/delete/${id}` })
}
 
/**
 * @Description: 批量删除采购计划变更记录
 * @param ids 采购计划变更记录ID列表
 * @returns 删除结果
 */
export function batchDeletePurchasePlansChangeApi(ids: string[]) {
  return request.delete({ url: `/PurchasePlansChange/batch_delete/${ids}` })
}
 
 
