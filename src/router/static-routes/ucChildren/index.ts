/**
 * @Decscription 用户个人信息
 * @Date 2023-10-30 16:00:00
 * @Author Yang
 */

export default [
  {
    name: 'uc:index',
    path: '/uc/index',
    component: () => import(('~/base/views/uc/index.vue')),
    meta: {
      title: '首页',
      icon: 'heroicons:user-circle',
      i18n: 'menu.uc:index',
    },
  },
]
