/**
 *
 * @Author Yang
 */
import { useMouseInElement, useResizeObserver } from '@vueuse/core'
import type { Ref } from 'vue'

export default function handleResize(el: Ref<HTMLElement>) {
  const { setMobileState, setMobileSubmenuState } = useSettingStore()
  useResizeObserver(document.body, (entries) => {
    const [entry] = entries
    const { width, height } = entry.contentRect
    const searchPanelNode = document.querySelector('.mine-search-panel-container') as HTMLElement
    searchPanelNode.style.top = height < 500 ? '0px' : height < 800 ? 'calc(100% - 50% - 250px)' : 'calc(100% - 50% - 350px)'
    setMobileState(width < 1024)
    setMobileSubmenuState(!(width < 1024))
    checkMobileSubAside(el)
  })
}

function checkMobileSubAside(el: Ref<HTMLElement>) {
  const { isOutside } = useMouseInElement(el)
  const settingStore = useSettingStore()
  const listenerEvent = () => {
    if (settingStore.getMobileSubmenuState() && isOutside.value) {
      settingStore.setMobileSubmenuState(false)
    }
  }

  settingStore.getMobileState()
    ? document.addEventListener('mousemove', listenerEvent)
    : document.removeEventListener('mousemove', listenerEvent)
}
