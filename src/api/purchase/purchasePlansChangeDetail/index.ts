import request from '@/axios'
import { PurchasePlansChangeDetailRequestParam, PurchasePlansChangeDetailInfo } from './types'
 
/**
 * @Description: 获取采购计划变更记录详情列表
 * @returns 采购计划变更记录详情列表
 */
export const getPurchasePlansChangeDetailListApi = (data: PurchasePlansChangeDetailRequestParam) => {
  return request.get({ url: '/PurchasePlansChangeDetail/GetList', params: data })
}
 
/**
 * @Description: 获取采购计划变更记录详情详细信息
 * @returns 采购计划变更记录详情信息
 */
export const getPurchasePlansChangeDetailByIdApi = (id: string) => {
  return request.get({ url: `/PurchasePlansChangeDetail/Get/${id}` })
}
 
/**
 * @Description: 创建采购计划变更记录详情
 * @param data 采购计划变更记录详情信息
 * @returns 采购计划变更记录详情信息
 */
export function createPurchasePlansChangeDetailApi(data: PurchasePlansChangeDetailInfo) {
  return request.post({ url: '/PurchasePlansChangeDetail/create', data })
}
 
/**
 * @Description: 更新采购计划变更记录详情
 * @param data 采购计划变更记录详情信息
 * @returns 采购计划变更记录详情信息
 */
export function updatePurchasePlansChangeDetailApi(data: string) {
  return request.put({ url: `/PurchasePlansChangeDetail/update`, data })
}
 
/**
 * @Description: 更新采购计划变更记录详情（部分字段）
 * @param id 采购计划变更记录详情ID
 * @param data 采购计划变更记录详情信息
 * @returns 采购计划变更记录详情信息
 */
export function patchPurchasePlansChangeDetailApi(id: string, data: string) {
  return request.patch({ url: `/PurchasePlansChangeDetail/patch/${id}`, data })
}
 
/**
 * @Description: 批量更新采购计划变更记录详情
 * @param ids 采购计划变更记录详情ID列表
 * @param data 采购计划变更记录详情信息
 * @returns 更新成功数量
 */
export function batchPatchPurchasePlansChangeDetailApi(ids: string[] | string, data: Partial<PurchasePlansChangeDetailInfo>) {
  return request.patch({ url: `/PurchasePlansChangeDetail/batch_patch/${ids}`, data })
}
 
/**
 * @Description: 删除采购计划变更记录详情
 * @param id 采购计划变更记录详情ID
 * @returns 删除结果
 */
export function deletePurchasePlansChangeDetailApi(id: string) {
  return request.delete({ url: `/PurchasePlansChangeDetail/delete/${id}` })
}
 
/**
 * @Description: 批量删除采购计划变更记录详情
 * @param ids 采购计划变更记录详情ID列表
 * @returns 删除结果
 */
export function batchDeletePurchasePlansChangeDetailApi(ids: string[]) {
  return request.delete({ url: `/PurchasePlansChangeDetail/batch_delete/${ids}` })
}
 
 
