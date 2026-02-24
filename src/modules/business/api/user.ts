/**
 * @Description: 用户管理 API 接口
 * @Date 2025-07-22
 * @Author Yang
 */
import type { PageList, ResponseStruct } from '#/global'

/**
 * @Description: 用户信息
 * @Date 2025-07-22
 * @Author Yang
 */
export interface UserVo {
  id?: number
  userName?: string
  displayName?: number
  roleId?: string
  roleName?: string
  phone?: string
  userCode?: string
  statusCode?: number
  remark?: string
  roles?: Array<RoleInfoVo>
}

/**
 * @Description: 角色信息
 * @Date 2025-07-22
 * @Author Yang
 */
export interface RoleInfoVo {
  id?: string
  roleName?: string
}

/**
 * @Description: 用户登录请求参数
 * @Date 2025-07-22
 * @Author Yang
 */
export interface LoginVo {
  userName?: string
  passWord?: string
}

/**
 * @Description: 用户请求参数
 * @Date 2025-07-22
 * @Author Yang
 */
export interface UserRequestParamVo {
  id?: string
  userName?: string
  userPwd?: string
  displayName?: string
  roleId?: string
  roleName?: string
  depId?: string
  depName?: string
  isDeptManager?: number
  phone?: string
  salt?: string
  statusCode?: number
  remark?: string
  createUser?: string
  createTime?: Date
  updateUser?: string
  updateTime?: Date
}

/**
 * @Description: 用户登录
 * @Date 2025-07-22
 * @Author Yang
 * @param data 登录请求参数
 * @returns 用户信息
 */
export function signIn(data: LoginVo): Promise<ResponseStruct<UserVo>> {
  return useHttp().get('/Account/GetList', { params: data })
}

export function getlist(data: UserRequestParamVo): Promise<ResponseStruct<PageList<UserVo>>> {
  return useHttp().get('/Account/GetList', { params: data })
}

/**
 * @Description: 获取用户信息
 * @Date 2025-07-22
 * @Author Yang
 * @param id 用户ID
 * @returns 用户信息
 */
export function getInfo(id: string): Promise<ResponseStruct<UserVo>> {
  return useHttp().get(`/User/Get/${id}`)
}

/**
 * @Description: 创建用户
 * @Date 2025-07-22
 * @Author Yang
 * @param data 用户信息
 * @returns 用户信息
 */
export function create(data: UserVo): Promise<ResponseStruct<UserVo>> {
  return useHttp().post('/User/create', data)
}

/**
 * @Description: 更新用户
 * @Date 2025-07-22
 * @Author Yang
 * @param data 用户信息
 * @returns 用户信息
 */
export function update(data: JSON): Promise<ResponseStruct<UserVo>> {
  return useHttp().put(`/User/update`, data)
}

/**
 * @Description: 更新用户（部分字段）
 * @Date 2025-07-22
 * @Author Yang
 * @param id 用户ID
 * @param data 用户信息
 * @returns 用户信息
 */
export function patch(id: number, data: JSON): Promise<ResponseStruct<UserVo>> {
  return useHttp().patch(`/User/patch/${id}`, data)
}

/**
 * @Description: 批量更新用户
 * @Date 2025-07-22
 * @Author Yang
 * @param ids 用户ID列表
 * @param data 用户信息
 * @returns 更新成功数量
 */
export function batchUpdate(ids: number, data: JSON): Promise<ResponseStruct<number>> {
  return useHttp().patch(`/User/batch_patch/${ids}`, data)
}

/**
 * @Description: 删除用户
 * @Date 2025-07-22
 * @Author Yang
 * @param id 用户ID
 * @returns 删除结果
 */
export function deleteById(id: number): Promise<ResponseStruct<number>> {
  return useHttp().delete(`/User/delete${id}`)
}

/**
 * @Description: 批量删除用户
 * @Date 2025-07-22
 * @Author Yang
 * @param ids 用户ID列表
 * @returns 删除结果
 */
export function deleteByIds(ids: number[]): Promise<ResponseStruct<number>> {
  return useHttp().delete(`/User/batch_delete${ids}`)
}
