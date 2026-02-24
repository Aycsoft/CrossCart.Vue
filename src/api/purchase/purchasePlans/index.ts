import request from '@/axios'
import { PurchasePlansRequestParam, PurchasePlansInfo } from './types'
 
/**
 * @Description: 获取采购计划表列表
 * @returns 采购计划表列表
 */
export const getPurchasePlansListApi = (data: PurchasePlansRequestParam) => {
  return request.get({ url: '/PurchasePlans/GetList', params: data })
}
 
/**
 * @Description: 获取采购计划表详细信息
 * @returns 采购计划表信息
 */
export const getPurchasePlansByIdApi = (id: string) => {
  return request.get({ url: `/PurchasePlans/Get/${id}` })
}
 
/**
 * @Description: 创建采购计划表
 * @param data 采购计划表信息
 * @returns 采购计划表信息
 */
export function createPurchasePlansApi(data: PurchasePlansInfo) {
  return request.post({ url: '/PurchasePlans/create', data })
}
 
/**
 * @Description: 更新采购计划表
 * @param data 采购计划表信息
 * @returns 采购计划表信息
 */
export function updatePurchasePlansApi(data: string) {
  return request.put({ url: `/PurchasePlans/update`, data })
}
 
/**
 * @Description: 更新采购计划表（部分字段）
 * @param id 采购计划表ID
 * @param data 采购计划表信息
 * @returns 采购计划表信息
 */
export function patchPurchasePlansApi(id: string, data: string) {
  return request.patch({ url: `/PurchasePlans/patch/${id}`, data })
}
 
/**
 * @Description: 批量更新采购计划表
 * @param ids 采购计划表ID列表
 * @param data 采购计划表信息
 * @returns 更新成功数量
 */
export function batchPatchPurchasePlansApi(ids: string[] | string, data: Partial<PurchasePlansInfo>) {
  return request.patch({ url: `/PurchasePlans/batch_patch/${ids}`, data })
}
 
/**
 * @Description: 删除采购计划表
 * @param id 采购计划表ID
 * @returns 删除结果
 */
export function deletePurchasePlansApi(id: string) {
  return request.delete({ url: `/PurchasePlans/delete/${id}` })
}
 
/**
 * @Description: 批量删除采购计划表
 * @param ids 采购计划表ID列表
 * @returns 删除结果
 */
export function batchDeletePurchasePlansApi(ids: string[]) {
  return request.delete({ url: `/PurchasePlans/batch_delete/${ids}` })
}
 
 
