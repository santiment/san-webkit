import plugin from 'tailwindcss/plugin'

import { Colors } from '../colors.config.js'
import { fontFamily, fontSize, fontWeight, typography } from '../src/lib/ui/utils/typography.js'

export function hexToRgb(hex: string) {
  return (hex.slice(1).match(/\w{2}/g) || []).map((value) => parseInt(`0x${value}`))
}

export const createColors = plugin.withOptions(
  ({ colors }: any = { colors: Colors }) => {
    const dayVariables: Record<string, string> = {}
    const nightVariables: Record<string, string> = {}

    for (const key in colors) {
      const color = colors[key]
      const { day, night } = typeof color === 'object' ? color : { day: color, night: undefined }

      dayVariables[`--c-${key}`] = hexToRgb(day).join(' ')
      dayVariables[`--${key}`] = day

      if (night) {
        nightVariables[`--c-${key}`] = hexToRgb(night).join(' ')
        nightVariables[`--${key}`] = night
      }
    }

    return function ({ addBase, addUtilities }) {
      addBase({ ':root': dayVariables })

      addUtilities({ '.night-mode': nightVariables })
    }
  },
  ({ colors }: any = { colors: Colors }) => {
    const resultColors: Record<string, any> = {}

    for (const key in colors) {
      const color = colors[key]

      const DEFAULT = `rgb(var(--c-${key}) / <alpha-value>)`

      if (typeof color === 'object') {
        const { day, night } = color
        resultColors[key] = { DEFAULT, day, night }
      } else {
        resultColors[key] = { DEFAULT, day: color }
      }
    }

    return { theme: { extend: { colors: resultColors } } }
  },
)

export function createTypography() {
  return plugin(({ addUtilities }) => {
    addUtilities(
      Object.fromEntries(
        Object.entries(typography).map(([className, { size, family, weight }]) => {
          const [sizeValue, lineHeight] = fontSize[size]

          return [
            `.${className}`,
            {
              'font-family': fontFamily[family].join(', '),
              'font-size': sizeValue,
              'line-height': lineHeight,
              'font-weight': fontWeight[weight],
              'letter-spacing': family === 'anek' ? '0.01em' : '0',
            },
          ]
        }),
      ),
    )
  })
}
