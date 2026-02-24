/**
 *
 * @Author Yang
 */
import App from './App.vue'
import MineBootstrap from './bootstrap'

const app = createApp(App)

MineBootstrap(app).then(() => {
  app.mount('#app')
}).catch((err) => {
  console.error(' 跨境电商管理平台-UI start fail', err)
})
