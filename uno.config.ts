// uno.config.js
import { defineConfig, presetUno } from 'unocss'
import presetIcons from '@unocss/preset-icons'

export default defineConfig({
  // ...UnoCSS options
  presets: [
    presetUno(),
    presetIcons({ /* 选项 */ }),
  ],
  rules: [
    ['title-font', {'font-family': 'title-zhongwen'}],
    ['text-font', {'font-family': 'text-zhongwen'}],
    ['max-screen', {'max-width': '1280px', 'padding-right' : '2rem', 'padding-left' : '2rem', 'padding-top' : '6rem', 'padding-bottom' : '6rem', 'margin' : '0 auto'}]
  ]
})
