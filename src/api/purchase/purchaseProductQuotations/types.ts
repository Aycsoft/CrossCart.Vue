
// 产品报价管理
export interface PurchaseProductQuotationsInfo {
      // 最低采购量
      MinOrderQuantity?: number
      // 最高采购量
      MaxOrderQuantity?: number
      // 不含税单价
      TaxExclusivePrice?: number
      // 含税单价
      TaxInclusivePrice?: number
      // 
      ExpiryDate?: string
      // 主键ID
      Id?: string
      // 是否有有效期
      HaveExpiry?: string
      // 供应商产品ID
      SupplierProductId?: string
}
 
// 产品报价管理参数
export interface PurchaseProductQuotationsRequestParam extends PageRequestParam {
      // 最低采购量
      MinOrderQuantity?: number
      // 最高采购量
      MaxOrderQuantity?: number
      // 不含税单价
      TaxExclusivePrice?: number
      // 含税单价
      TaxInclusivePrice?: number
      // 
      ExpiryDate?: string
      // 主键ID
      Id?: string
      // 是否有有效期
      HaveExpiry?: string
      // 供应商产品ID
      SupplierProductId?: string
}