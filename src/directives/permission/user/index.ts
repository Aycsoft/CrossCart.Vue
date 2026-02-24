/**
 * @Description: 用户信息
 * @Date 2025-07-22
 * @Author Yang
 */
import type { Directive, DirectiveBinding } from 'vue'
import hasUser from '@/utils/permission/hasUser'

export const user = {
  mounted(el: HTMLElement, binding: DirectiveBinding<string | string[]>) {
    const { value } = binding
    if (value) {
      hasUser(value) || el.parentNode?.removeChild(el)
    }
    else {
      throw new Error(
        '[Directive: user]: 请提供值, 比如 v-user="[\'张三\',\'李四\']"',
      )
    }
  },
} as Directive
