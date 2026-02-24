
// 采购计划变更记录详情
export interface PurchasePlansChangeDetailInfo {
      // 主键id
      Id?: string
      // 计划变更id
      PlanChangeId?: string
      // 采购计划详情id
      PurchasePlanDetailId?: string
      // 采购数量变化前
      QuantityBefore?: number
      // 采购数量变化后
      QuantityAfter?: number
      // 赠品数量变化前
      GiftQuantityBefore?: number
      // 赠品数量变化后
      GiftQuantityAfter?: number
      // 单价(含税)变化前
      UnitPriceTaxInclusiveBefore?: number
      // 单价(含税)变化后
      UnitPriceTaxInclusiveAfter?: number
      // 单价(不含税)变化前
      UnitPriceTaxExclusiveBefore?: number
      // 单价(不含税)变化后
      UnitPriceTaxExclusiveAfter?: number
      // 商品金额变化前
      ProductAmountBefore?: number
      // 商品金额变化后
      ProductAmountAfter?: number
}
 
// 采购计划变更记录详情参数
export interface PurchasePlansChangeDetailRequestParam extends PageRequestParam {
      // 主键id
      Id?: string
      // 计划变更id
      PlanChangeId?: string
      // 采购计划详情id
      PurchasePlanDetailId?: string
      // 采购数量变化前
      QuantityBefore?: number
      // 采购数量变化后
      QuantityAfter?: number
      // 赠品数量变化前
      GiftQuantityBefore?: number
      // 赠品数量变化后
      GiftQuantityAfter?: number
      // 单价(含税)变化前
      UnitPriceTaxInclusiveBefore?: number
      // 单价(含税)变化后
      UnitPriceTaxInclusiveAfter?: number
      // 单价(不含税)变化前
      UnitPriceTaxExclusiveBefore?: number
      // 单价(不含税)变化后
      UnitPriceTaxExclusiveAfter?: number
      // 商品金额变化前
      ProductAmountBefore?: number
      // 商品金额变化后
      ProductAmountAfter?: number
}