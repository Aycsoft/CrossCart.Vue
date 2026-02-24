import request from '@/axios'
import { PurchaseSupplierProductsRequestParam, PurchaseSupplierProductsInfo } from './types'
 
/**
 * @Description: 获取供应商报价产品列表
 * @returns 供应商报价产品列表
 */
export const getPurchaseSupplierProductsListApi = (data: PurchaseSupplierProductsRequestParam) => {
  return request.get({ url: '/PurchaseSupplierProducts/GetList', params: data })
}
 
/**
 * @Description: 获取供应商报价产品详细信息
 * @returns 供应商报价产品信息
 */
export const getPurchaseSupplierProductsByIdApi = (id: string) => {
  return request.get({ url: `/PurchaseSupplierProducts/Get/${id}` })
}
 
/**
 * @Description: 创建供应商报价产品
 * @param data 供应商报价产品信息
 * @returns 供应商报价产品信息
 */
export function createPurchaseSupplierProductsApi(data: PurchaseSupplierProductsInfo) {
  return request.post({ url: '/PurchaseSupplierProducts/create', data })
}
 
/**
 * @Description: 更新供应商报价产品
 * @param data 供应商报价产品信息
 * @returns 供应商报价产品信息
 */
export function updatePurchaseSupplierProductsApi(data: string) {
  return request.put({ url: `/PurchaseSupplierProducts/update`, data })
}
 
/**
 * @Description: 更新供应商报价产品（部分字段）
 * @param id 供应商报价产品ID
 * @param data 供应商报价产品信息
 * @returns 供应商报价产品信息
 */
export function patchPurchaseSupplierProductsApi(id: string, data: string) {
  return request.patch({ url: `/PurchaseSupplierProducts/patch/${id}`, data })
}
 
/**
 * @Description: 批量更新供应商报价产品
 * @param ids 供应商报价产品ID列表
 * @param data 供应商报价产品信息
 * @returns 更新成功数量
 */
export function batchPatchPurchaseSupplierProductsApi(ids: string[] | string, data: Partial<PurchaseSupplierProductsInfo>) {
  return request.patch({ url: `/PurchaseSupplierProducts/batch_patch/${ids}`, data })
}
 
/**
 * @Description: 删除供应商报价产品
 * @param id 供应商报价产品ID
 * @returns 删除结果
 */
export function deletePurchaseSupplierProductsApi(id: string) {
  return request.delete({ url: `/PurchaseSupplierProducts/delete/${id}` })
}
 
/**
 * @Description: 批量删除供应商报价产品
 * @param ids 供应商报价产品ID列表
 * @returns 删除结果
 */
export function batchDeletePurchaseSupplierProductsApi(ids: string[]) {
  return request.delete({ url: `/PurchaseSupplierProducts/batch_delete/${ids}` })
}
 
 
