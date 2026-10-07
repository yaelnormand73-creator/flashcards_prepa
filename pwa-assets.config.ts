import { defineConfig, minimal2023Preset } from '@vite-pwa/assets-generator/config'
import type { Preset } from '@vite-pwa/assets-generator/config'

const preset: Preset = {
  ...minimal2023Preset,
  transparent: {
    ...minimal2023Preset.transparent,
    sizes: [192, 512],
    favicons: [[48, 'favicon.ico']],
  },
  assetName(type, size) {
    const prefixes = {
      transparent: 'pwa',
      maskable: 'pwa-maskable',
      apple: 'apple-touch-icon',
    }

    return `${prefixes[type]}-${size.width}x${size.height}.png`
  },
}

export default defineConfig({
  preset,
  images: ['public/pwa-icon.svg'],
})