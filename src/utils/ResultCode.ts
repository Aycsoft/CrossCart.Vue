/**
 * @Description: 定义全局的结果代码枚举，用于表示不同的请求状态
 * @Date 2025-07-22
 * @Author Yang
 */
export enum ResultCode {
  SUCCESS = 1, // 请求成功
  FAIL = 0, // 请求失败
  UNAUTHORIZED = 401, // 未授权
  FORBIDDEN = 403, // 禁止访问
  NOT_FOUND = 404, // 资源未找到
  METHOD_NOT_ALLOWED = 405, // 方法不允许
  NOT_ACCEPTABLE = 406, // 不可接受的请求
  UNPROCESSABLE_ENTITY = 422, // 无法处理的实体
  DISABLED = 423, // 请求禁用
}
