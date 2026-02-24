/**
 * @Decscription 检查用户是否有权限
 * @Date 2025-07-23
 * @Author Yang
 */
export default function hasUser(value: string | string[], whetherCheckRouteMeta: boolean = false): boolean {
  if (!value) {
    return false
  }

  const username = useUserStore().getUserInfo().UserName

  if (!username) {
    return false
  }

  let values: string[]
  if (whetherCheckRouteMeta) {
    const meta = (useRoute()?.meta?.user ?? []) as string[]
    values = (Array.isArray(value) ? value.push(...meta) : [value, ...meta]) as string[]
  }
  else {
    values = Array.isArray(value) ? value : [value]
  }

  return values.includes(username)
}
