/**
 * @Description: 菜单相关API
 * @Date 2025-07-22
 * @Author Yang
 */
import type { PageList, ResponseStruct } from '#/global'
import { get } from 'ace-builds-internal/lib/net'

/**
 * @Description: 菜单信息对象
 * @Date 2025-07-22
 * @Author Yang
 */
export interface MenuInfo {
  id?: string
  pid?: string
  menuName?: string
  menuUrl?: string
  menuType?: number
  icon?: string
  isExpanded?: number
  sortNum?: string
  permissionMask?: number
  statusCode?: number
  createuser?: string
  createtime?: Date // Date 类型建议用 string 或 Date，根据实际后端返回
  updateuser?: string
  updatetime?: Date // Date 类型建议用 string 或 Date，根据实际后端返回
  menuCode?: string
  menuComponent?: string
}

/**
 * @Description: 菜单树信息
 * @Date 2025-07-22
 * @Author Yang
 */
export interface MenuTreeInfo {
  /** id */
  id?: string
  /** 子节点 */
  children?: MenuTreeInfo[]
  /** 菜单名称 */
  menuName?: string
  /** 路径 */
  menuUrl?: string
  /** 菜单类型 */
  menuType?: number
  /** 图标 */
  icon?: string
  /** 是否展开 */
  isExpanded?: number
  /** 排序 */
  sortNum?: string
  /** 权限标识 */
  permissionMask?: number
  /** 角色权限标识 */
  rolePermissionMask?: number
  menuCode?: string
  menuComponent?: string
}

/**
 * @Description: 菜单树信息
 * @Date 2025-07-22
 * @Author Yang
 */
export interface MenuRequestParam extends PageList<MenuTreeInfo> {
  statusCode?: number
  userId?: string
}

/**
 * @Description: 获取菜单列表
 * @Date 2025-07-22
 * @Author Yang
 * @returns 菜单列表
 */
export function getList(data: MenuRequestParam): Promise<ResponseStruct<MenuInfo[]>> {
  return useHttp().get('/Menu/GetList', { params: data })
}

/**
 * @Description: 获取用户菜单树
 * @Date 2025-07-22
 * @Author Yang
 * @returns 用户菜单树
 */
export function getUserMenuTree(data: MenuRequestParam): Promise<ResponseStruct<MenuTreeInfo[]>> {
  return useHttp().get('/Menu/GetUserMenuTree', { params: data })
}

/**
 * @Description: 获取所有菜单树
 * @Date 2025-07-22
 * @Author Yang
 * @returns 所有菜单树
 */
export function getAllMenuTree(data: MenuRequestParam): Promise<ResponseStruct<MenuTreeInfo[]>> {
  return useHttp().get('/Menu/GetAllMenuTree', { params: data })
}

/**
 * @Description: 根据ID获取菜单信息
 * @Date 2025-07-22
 * @Author Yang
 * @param id 菜单ID
 * @returns 菜单信息
 */
export function getInfo(id: string): Promise<ResponseStruct<MenuInfo>> {
  return useHttp().get(`/Menu/Get/${id}`)
}

/**
 * @Description: 创建菜单
 * @Date 2025-07-22
 * @Author Yang
 * @param data 菜单信息
 * @returns 菜单信息
 */
export function create(data: MenuInfo): Promise<ResponseStruct<MenuInfo>> {
  return useHttp().post('/Menu/create', data)
}

/**
 * @Description: 更新菜单
 * @Date 2025-07-22
 * @Author Yang
 * @param data 菜单信息
 * @returns 菜单信息
 */
export function update(data: JSON): Promise<ResponseStruct<MenuInfo>> {
  return useHttp().put(`/Menu/update`, data)
}

/**
 * @Description: 更新菜单（部分字段）
 * @Date 2025-07-22
 * @Author Yang
 * @param id 菜单ID
 * @param data 菜单信息
 * @returns 菜单信息
 */
export function patch(id: number, data: JSON): Promise<ResponseStruct<MenuInfo>> {
  return useHttp().patch(`/Menu/patch/${id}`, data)
}

/**
 * @Description: 批量更新菜单
 * @Date 2025-07-22
 * @Author Yang
 * @param ids 菜单ID列表
 * @param data 菜单信息
 * @returns 更新成功数量
 * @example
 * ```typescript
 * const ids = [1, 2, 3];
 * const data = { status: 1 };
 * batchUpdate(ids, data).then(response => {
 *   console.log(`Updated ${response.item} menus successfully.`);
 * }).catch(error => {
 *   console.error('Error updating menus:', error);
 * });
 * ```
 */
export function batchUpdate(ids: number, data: JSON): Promise<ResponseStruct<number>> {
  return useHttp().patch(`/Menu/batch_patch/${ids}`, data)
}

/**
 * @Description: 删除菜单
 * @Date 2025-07-22
 * @Author Yang
 * @param id 菜单ID
 * @returns 删除结果
 */
export function deleteById(id: number): Promise<ResponseStruct<number>> {
  return useHttp().delete(`/Menu/delete${id}`)
}

/**
 * @Description: 批量删除菜单
 * @Date 2025-07-22
 * @Author Yang
 * @param ids 菜单ID列表
 * @returns 删除结果
 */
export function deleteByIds(ids: number[]): Promise<ResponseStruct<number>> {
  return useHttp().delete(`/admin/batch_delete${ids}`)
}
