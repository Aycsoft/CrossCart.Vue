/**
 * @Description: Bars 组件，包含工具栏和选项卡栏
 * @Date 2025-07-22
 * @Author Yang
 */
import MineTabbar from './tabbar'
import MineToolbar from './toolbar'

export default defineComponent({
  name: 'Bars',
  setup() {
    const settingStore = useSettingStore()
    return () => (
      <div class="mine-bars">
        <MineToolbar />
        {settingStore.getSettings('tabbar').enable && <MineTabbar />}
      </div>
    )
  },
})
