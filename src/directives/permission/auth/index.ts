/**
 * @Description: 用户授权
 * @Date 2025-07-22
 * @Author Yang
 */
import type { Directive, DirectiveBinding } from 'vue'
import hasAuth from '@/utils/permission/hasAuth'

export const auth = {
  mounted(el: HTMLElement, binding: DirectiveBinding<string | string[]>) {
    const { value } = binding
    if (value) {
      hasAuth(value) || el.parentNode?.removeChild(el)
    }
    else {
      throw new Error(
        '[Directive: auth]: 请提供值, 比如 v-auth="[\'user:add\',\'user:edit\']"',
      )
    }
  },
} as Directive
