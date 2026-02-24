/**
 * @Description: 切换主题模式组件，支持自动、暗黑和亮色模式
 * @Date 2025-07-22
 * @Author Yang
 */
export default defineComponent({
  name: 'switchMode',
  setup() {
    const settingStore = useSettingStore()
    const icon = computed(() => {
      return (settingStore.colorMode === 'autoMode')
        ? 'lets-icons:color-mode-light'
        : settingStore.colorMode === 'dark'
          ? 'material-symbols:dark-mode-outline'
          : 'material-symbols:sunny-outline-rounded'
    })
    return () => (
      <div class="hidden items-center lg:flex">
        <ma-svg-icon
          class="tool-icon"
          name={icon.value}
          size={20}
          onClick={async () => await settingStore.toggleColorMode()}
        />
      </div>
    )
  },
})
