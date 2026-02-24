/**
 * @Description: 角色管理API
 * @Date 2025-07-22
 * @Author Yang
 */
import type { PageList, ResponseStruct } from '#/global'

export interface RoleVo {
  id?: number
  name?: string
  code?: string
  data_scope?: number
  status?: number
  sort?: number
  remark?: string
}

export interface RoleSearchVo {
  name?: string
  code?: string
  status?: number
  [key: string]: any
}

/**
 * @Description: 角色实体
 * @Date 2025-07-22
 * @Author Yang
 */
export interface RoleInfo {
  /** id */
  id?: string
  /** 角色名称 */
  roleName?: string
  /** 角色编码 */
  roleCode?: string
  /** 状态 */
  statusCode?: number
  /** 创建人 */
  createuser?: string
  /** 创建时间 */
  createtime?: string // 或 Date，视后端返回类型
  /** 修改人 */
  updateuser?: string
  /** 修改时间 */
  updatetime?: string // 或 Date，视后端返回类型
}

/**
 * @Description: 角色请求参数
 * @Date 2025-07-22
 * @Author Yang
 */
export interface RoleRequestParam extends PageList<RoleRequestParam> {
  /** id */
  id?: string
  /** 角色名称 */
  roleName?: string
  /** 角色编码 */
  roleCode?: string
  /** 状态 */
  statusCode?: number
}

/**
 * @Description: 获取角色列表
 * @Date 2025-07-22
 * @Author Yang
 * @param data 请求参数
 * @returns 角色列表
 */
export function getList(data: RoleRequestParam): Promise<ResponseStruct<PageList<RoleInfo>>> {
  return useHttp().get('/Role/GetList', { params: data })
}

/**
 * @Description: 获取可用角色列表
 * @Date 2025-07-22
 * @Author Yang
 * @param data 请求参数
 * @returns 可用角色列表
 */
export function getAvailableList(data: RoleRequestParam): Promise<ResponseStruct<PageList<RoleInfo>>> {
  return useHttp().get('/Role/GetAvailableList', { params: data })
}

/**
 * @Description: 获取角色信息
 * @Date 2025-07-22
 * @Author Yang
 * @param id 角色ID
 * @returns 角色信息
 */
export function getInfo(id: string): Promise<ResponseStruct<RoleInfo>> {
  return useHttp().get(`/Role/Get/${id}`)
}
