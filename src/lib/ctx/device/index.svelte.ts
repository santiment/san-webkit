import { BROWSER } from 'esm-env'
import { untrack } from 'svelte'

import { createCtx, ss } from '$lib/utils/index.js'

import { BREAKPOINTS } from './breakpoints/index.js'

export enum DeviceType {
  Desktop = 'desktop',
  Tablet = 'tablet',
  Phone = 'phone',

  /** @deprecated use [DeviceType.Phone] instead */
  PhoneXs = 'phone-xs',
}

export type DeviceInfo = ReturnType<typeof getDeviceInfo>

export function getDeviceInfo(type: DeviceType) {
  const isPhone = type === DeviceType.Phone || type === DeviceType.PhoneXs
  const isTablet = type === DeviceType.Tablet
  const isDesktop = type === DeviceType.Desktop
  const isMobile = isPhone || isTablet

  return { type, isPhone, isTablet, isMobile, isDesktop }
}

export function normalizeDeviceType(type: string | undefined): DeviceType {
  switch (type) {
    case 'mobile':
      return DeviceType.Phone
    case 'tablet':
      return DeviceType.Tablet
    default:
      return DeviceType.Desktop
  }
}

type DeviceMediaQuery = {
  device: DeviceType
  media: Pick<MediaQueryList, 'matches'>
}

type DeviceBreakpoint = {
  breakpoint: keyof typeof BREAKPOINTS
  device: DeviceType
}

const DEVICE_BREAKPOINTS: DeviceBreakpoint[] = [
  { breakpoint: 'xs', device: DeviceType.PhoneXs },
  { breakpoint: 'sm', device: DeviceType.Phone },
  { breakpoint: 'md', device: DeviceType.Tablet },
]

const device = ss(getDeviceInfo(DeviceType.Desktop))

const getViewportDeviceType = (queries: DeviceMediaQuery[]) =>
  queries.find(({ media }) => media.matches)?.device ?? DeviceType.Desktop

function onDeviceTypeChange(deviceType: DeviceType) {
  untrack(() => {
    if (device.$.type === deviceType) return

    if (BROWSER) {
      document.body.classList.remove(device.$.type)
      document.body.classList.add(deviceType)
    }

    device.$ = getDeviceInfo(deviceType)
  })
}

if (BROWSER) {
  const queries = DEVICE_BREAKPOINTS.map(({ breakpoint, device }, i, deviceBreakpoints) => {
    const prevDevice = i > 0 ? deviceBreakpoints.at(i - 1) : undefined
    const prevBreakpoint = prevDevice ? BREAKPOINTS[prevDevice.breakpoint] : '0px'

    return {
      device,
      media: window.matchMedia(
        `(min-width: calc(${prevBreakpoint} + 1px)) and (max-width: ${BREAKPOINTS[breakpoint]})`,
      ),
    }
  })

  const bootDeviceType = getViewportDeviceType(queries)
  onDeviceTypeChange(bootDeviceType)

  /**
   * Phone and desktop devices (determined by viewport width on app boot) stay locked:
   * phones don't switch to `DeviceType.Tablet` in landscape orientation, desktops don't switch on window resize.
   */
  const isBootTypeLocked =
    bootDeviceType === DeviceType.Desktop || bootDeviceType.includes(DeviceType.Phone)

  if (!isBootTypeLocked) {
    const onBreakpointChange = () => onDeviceTypeChange(getViewportDeviceType(queries))
    queries.forEach(({ media }) => media.addEventListener('change', onBreakpointChange))
  }
}

export const useDeviceCtx = createCtx('useDeviceCtx', (deviceType?: DeviceType) => {
  if (deviceType && !BROWSER) onDeviceTypeChange(deviceType)

  return { device }
})
