
// 供应商付款账户
export interface PurchaseSupplierPaymentInfo {
      // 主键ID
      Id?: string
      // 供应商ID
      SupplierId?: string
      // 收款方式(非现金)
      PaymentMethod?: string
      // 支行/平台
      BankBranchPlatform?: string
      // 银行国际代码
      SwiftCode?: string
      // 账户
      AccountNumber?: string
      // 账户名
      AccountName?: string
      // 收款人
      PayeeName?: string
      // 收款公司
      PayeeCompany?: string
      // 状态(可用/不可用)
      Status?: string
      // 是否默认账号
      IsDefault?: string
      // 创建时间
      CreateTime?: string
      // 更新时间
      UpdateTime?: string
}
 
// 供应商付款账户参数
export interface PurchaseSupplierPaymentRequestParam extends PageRequestParam {
      // 主键ID
      Id?: string
      // 供应商ID
      SupplierId?: string
      // 收款方式(非现金)
      PaymentMethod?: string
      // 支行/平台
      BankBranchPlatform?: string
      // 银行国际代码
      SwiftCode?: string
      // 账户
      AccountNumber?: string
      // 账户名
      AccountName?: string
      // 收款人
      PayeeName?: string
      // 收款公司
      PayeeCompany?: string
      // 状态(可用/不可用)
      Status?: string
      // 是否默认账号
      IsDefault?: string
      // 创建时间
      CreateTime?: string
      // 更新时间
      UpdateTime?: string
}