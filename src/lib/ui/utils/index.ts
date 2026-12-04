import type { ActionReturn } from 'svelte/action'

import { extendTailwindMerge, type ClassNameValue } from 'tailwind-merge'
import { BROWSER } from 'esm-env'

import { fontSize, typography } from './typography.js'

export { applyStyles, preserveStyles, type TStyles } from 'drawer-svelte'

const twMerge = extendTailwindMerge<'typography'>({
  extend: {
    classGroups: {
      'font-size': [{ text: Object.keys(fontSize) }],
      typography: Object.keys(typography),
    },
    conflictingClassGroups: {
      typography: ['font-family', 'font-size', 'font-weight', 'leading', 'tracking'],
    },
  },
})

export function cn(...classLists: ClassNameValue[]) {
  return twMerge(...classLists)
}

export const getBrowserCssVariable = (color: string) =>
  BROWSER ? getComputedStyle(document.body).getPropertyValue(`--${color}`) : ''

export function applyHexColorOpacity(color: string, hexOpacity: string): string {
  if (color.length < 8) return color + hexOpacity

  return color.slice(0, 7) + hexOpacity
}

export type Builder = { action: (node: HTMLElement) => ActionReturn; [x: string]: any }
export function applyBuilder(node: HTMLElement, builder: Builder) {
  const { action, ...attrs } = builder
  const handler = action(node) as ActionReturn

  for (const key in attrs) {
    const value = attrs[key]
    if (value !== undefined) node.setAttribute(key, value)
  }

  return handler
}

export { styleToString, flyAndScale, flyAndScaleOutTransition } from './transitions.js'
