/**
 *
 * @Author Yang
 */
import boxen from 'boxen'
import picocolors from 'picocolors'
import pkg from '../package.json'

export default function startInfo(): any {
  return {
    name: 'startInfo',
    apply: 'serve',
    async buildStart() {
      const { bold, cyan, underline } = picocolors

      console.log(
        boxen(
          `${bold(cyan(` 跨境电商管理平台 v${pkg.version}`))}\n\n${underline('')}`,
          {
            padding: 1,
            margin: 1,
            borderStyle: 'double',
            title: '玥尧信息',
            titleAlignment: 'center',
            textAlignment: 'center',
          },
        ),
      )
    },
  }
}
