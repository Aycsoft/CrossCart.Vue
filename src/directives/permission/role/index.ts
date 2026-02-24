/**
 * @Description: 用户角色
 * @Date 2025-07-22
 * @Author Yang
 */
import type { Directive, DirectiveBinding } from 'vue'
import hasRole from '@/utils/permission/hasRole'

export const role = {
  mounted(el: HTMLElement, binding: DirectiveBinding<string | string[]>) {
    const { value } = binding
    if (value) {
      hasRole(value) || el.parentNode?.removeChild(el)
    }
    else {
      throw new Error(
        '[Directive: role]: 请提供值, 比如 v-role="[\'superAdmin\',\'other\']"',
      )
    }
  },
} as Directive
