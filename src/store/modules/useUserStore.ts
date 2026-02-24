/**
 * @Description: 账户登录管理 Store Module
 * @Date 2025-07-22
 * @Author Yang
 */
import useCache from '@/hooks/useCache.ts'
import type { ResponseStruct, SystemSettings } from '#/global'
import useThemeColor from '@/hooks/useThemeColor.ts'
import useHttp from '@/hooks/auto-imports/useHttp.ts'
// import * as PermissionApi from '~/base/api/permission.ts'
// import type { MenuTreeInfo, RoleInfo } from '~/base/api/permission.ts'
import * as MenuApi from '~/base/api/menu.ts'
import * as RoleApi from '~/base/api/role.ts'

import { recursionGetKey } from '@/utils/recursionGetKey.ts'

/**
 * @Description: 用户登录请求参数
 * @Date 2025-07-22
 * @Author Yang
 */
export interface LoginParams {
  userName: string
  passWord: string
}

/**
 * @Description: 登录返回结果 - 用于jwt，token，目前未使用
 * @Date 2025-07-22
 * @Author Yang
 */
export interface LoginResult {
  access_token: string
  expire_at: number
  refresh_token: string
}

/**
 * @Description: 用户信息
 * @Date 2025-07-22
 * @Author Yang
 */
export interface UserInfo {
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
  backend_setting: SystemSettings.all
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
 * @Description: 用户登录
 * @Date 2025-07-22
 * @Author Yang
 * @returns 用户信息
 */
function signInApi(data: LoginParams): Promise<ResponseStruct<UserInfo>> {
  return useHttp().post('/Account/SignIn', data)
}

/**
 * @Description: 获取用户信息
 * @Date 2025-07-22
 * @Author Yang
 * @returns
 */
function getInfo(): Promise<ResponseStruct<UserInfo>> {
  return useHttp().get('/Account/GetInfo')
}

/**
 * @Description: 用户登出
 * @Date 2025-07-22
 * @Author Yang
 * @returns
 */
function signOutApi(): Promise<ResponseStruct<null>> {
  return useHttp().post('/Account/SignOut')
}

const useUserStore = defineStore(
  'useUserStore',
  () => {
    const cache = useCache()
    const router = useRouter()
    const setting = useSettingStore()
    const token = ref<string | null>(cache.get('token', null))
    const locales = ref<any[]>([])
    const language = ref(cache.get('language', 'zh_CN'))
    const isLogin = computed(() => !!token.value)
    const userInfo = ref<any | null>(null)
    const menu = ref<MenuApi.MenuTreeInfo[]>([])
    const permissions = ref<string[]>([])
    const roles = ref<string[]>([])
    const dropdownMenuState = ref<{
      shortcuts: boolean
      systemInfo: boolean
    }>({
      shortcuts: false,
      systemInfo: false,
    })

    function getDropdownMenu() {
      return dropdownMenuState.value
    }

    function setDropdownMenuState(key: string, state: boolean) {
      if (dropdownMenuState.value[key] !== undefined) {
        dropdownMenuState.value[key] = state
      }
    }

    function getMenu() {
      return menu.value
    }

    function setMenu(list: MenuApi.MenuTreeInfo[]) {
      menu.value = list
    }

    function getDropdownMenuState(key: string) {
      return dropdownMenuState.value[key] !== undefined ? dropdownMenuState.value[key] : undefined
    }

    async function refreshRole() {
      const res = await RoleApi.getAvailableList({})
      setRoles(res.Item?.Data ?? [])
    }

    async function refreshMenu() {
      const res = await MenuApi.getUserMenuTree({})
      setMenu(res.Item ?? [])
    }

    /**
     * @Description: 用户登录
     * @Date 2025-07-22
     * @param data 登录参数
     * @Author Yang
     * @returns Promise<unknown>
     */
    async function login(data: { userName: string, passWord: string, code: string }): Promise<unknown> {
      await usePluginStore().callHooks('loginBefore', data)
      return new Promise((resolve, reject) => {
        // signInApi(data)
        //   .then(async (res) => {
        //     const access_token = '123456'
        //     const refresh_token = '123456'
        //     const expire_at = 3600
        //     token.value = access_token
        //     cache.set('token', access_token)
        //     cache.set('expire', useDayjs().unix() + expire_at, { exp: expire_at })
        //     cache.set('refresh_token', refresh_token)
        //     await usePluginStore().callHooks('login', { username: data.userName, ...res.Item })
        //     resolve(res.Item)
        //   })
        //   .catch((error) => {
        //     reject(error)
        //   })
        const access_token = '123456'
        const refresh_token = '123456'
        const expire_at = 3600
        token.value = access_token
        cache.set('token', access_token)
        cache.set('expire', useDayjs().unix() + expire_at, { exp: expire_at })
        cache.set('refresh_token', refresh_token)
        usePluginStore().callHooks('login', { username: data.userName })
        resolve({ username: 'dsasa', ...{} })
      })
    }

    async function requestUserInfo(): Promise<void> {
      try {
        const routeStore = useRouteStore()
        // const info = await getInfo()

        // const { Item } = await getInfo()
        // console.log('获取用户信息', Item)
        // // const data = { username: 'admin', backend_setting: [] }
        // setUserInfo(Item)

        // // 取消用户自定义设置的加载，考虑使用缓存替换
        // if ((setting.getSettings('app')?.loadUserSetting ?? true) && item?.backend_setting) {
        //   setUserSetting(item?.backend_setting.length === 0 ? null : item?.backend_setting)
        // }

        // 使用缓存
        setUserSetting(cache.get('backend_setting') || null)

        await refreshMenu()
        await refreshRole()
        const menuList = getMenu()
        // console.log('用户菜单', menuList)
        await routeStore.initRoutes(router, menuList)
        const codes: string[] = recursionGetKey(getMenu(), 'name')
        getRoles().includes('SuperAdmin') && codes.unshift('*')
        // console.log('用户权限代码', codes)
        setPermissions(codes)
        await usePluginStore().callHooks('getUserInfo', {})
      }
      // eslint-disable-next-line unused-imports/no-unused-vars
      catch (e) {
        await logout()
      }
    }

    async function logout(redirect = router.currentRoute.value.fullPath) {
      await usePluginStore().callHooks('logout')
      useTabStore().clearTab()
      clearInfo()
      await router.push({
        name: 'login',
        query: {
          ...(router.currentRoute.value.name !== 'login' && { redirect }),
        },
      })
    }

    function setLanguage(langName: string) {
      language.value = langName
      cache.set('language', language.value)
      return true
    }

    function getLanguage() {
      return language.value
    }

    function getLocales(): any[] {
      return locales.value
    }

    function setLocales(localeArray: any[]): boolean {
      locales.value = localeArray
      return true
    }

    function getUserInfo(): any {
      return userInfo.value
    }

    function setUserInfo(data: any): boolean {
      userInfo.value = data
      return true
    }

    function getPermissions(): string[] {
      return permissions.value
    }

    function setPermissions(permissionArray: string[]): boolean {
      permissions.value = permissionArray
      return true
    }

    function getRoles(): string[] {
      return roles.value
    }

    function setRoles(roleArray: RoleApi.RoleInfo[]): boolean {
      roles.value = roleArray.map(item => item.id) as string[]
      return true
    }

    function setUserSetting(settings: any) {
      settings && setting.setSettings(settings)
      setting.initColorMode()
      setLanguage(settings?.app?.useLocale ?? 'zh_CN')
      useThemeColor().initThemeColor()
    }

    function saveSettingToSever() {
      const backend_setting = setting.getSettings()
      // useHttp().post('/admin/permission/update', { backend_setting }).then(() => {
      //   cache.set('sys_settings', backend_setting)
      // }).catch((error) => {
      //   console.log(error)
      // })
      cache.set('sys_settings', backend_setting)
    }

    async function clearCache() {
      // await useHttp().post('/mock/system/clearCache')
    }

    function clearInfo() {
      cache.remove('token')
      cache.remove('refresh_token')
      cache.remove('language')
      cache.remove('expire')
      token.value = null
      language.value = ''
      userInfo.value = null
      permissions.value = []
      roles.value = []
    }

    return {
      token,
      isLogin,
      login,
      logout,
      getDropdownMenu,
      getDropdownMenuState,
      setDropdownMenuState,
      clearCache,
      setLanguage,
      getLanguage,
      requestUserInfo,
      getUserInfo,
      setPermissions,
      getPermissions,
      getRoles,
      getLocales,
      setLocales,
      saveSettingToSever,
      getMenu,
    }
  },
)

export default useUserStore
