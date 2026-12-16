<script lang="ts" module>
  import { tick } from 'svelte'

  /**
   * Safe triangle: apex at cursor, base = parent's right edge.
   * While shown, it covers the items under it, so moving the cursor diagonally
   * towards the right side doesn't trigger their hover handlers.
   * Attach `use:safeTriangle.parent` to a `relative` container and render `<SafeTriangle>` inside it.
   * Container may be scrollable: triangle is offset by `scrollTop` and hidden on scroll.
   */
  export function useSafeTriangleFlow({ restDelay = 300 } = {}) {
    let data = $state<null | {
      x: number
      y: number
      top: number
      height: number
    }>(null)
    let timer: ReturnType<typeof setTimeout>

    function hide() {
      clearTimeout(timer)
      data = null
    }

    function parent(node: HTMLElement) {
      function onmousemove(e: MouseEvent) {
        clearTimeout(timer)

        // Inside the triangle: keep apex fixed, hide it once cursor rests (lets user pick an item under it)
        if (data && (e.target as Element).hasAttribute('data-safe-triangle')) {
          timer = setTimeout(hide, restDelay)
          return
        }

        const rect = node.getBoundingClientRect()
        data = {
          x: e.clientX - rect.left - node.clientLeft,
          y: e.clientY - rect.top - node.clientTop,
          top: node.scrollTop,
          height: node.clientHeight,
        }
      }

      node.addEventListener('mousemove', onmousemove)
      node.addEventListener('mouseleave', hide)
      node.addEventListener('scroll', hide, { passive: true })

      return {
        destroy() {
          clearTimeout(timer)
          node.removeEventListener('mousemove', onmousemove)
          node.removeEventListener('mouseleave', hide)
          node.removeEventListener('scroll', hide)
        },
      }
    }

    function onclick(e: MouseEvent) {
      hide()
      tick().then(() =>
        (document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null)?.click(),
      )
    }

    return {
      safeTriangle: {
        get data() {
          return data
        },
        parent,
        onclick,
      },
    }
  }
</script>

<script lang="ts">
  type TProps = {
    safeTriangle: ReturnType<typeof useSafeTriangleFlow>['safeTriangle']
    /** Paints the triangle so it can be tested */
    debug?: boolean
  }

  let { safeTriangle, debug = false }: TProps = $props()
</script>

{#if safeTriangle.data}
  {@const { x, y, top, height } = safeTriangle.data}

  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
  <div
    data-safe-triangle
    class="absolute left-0 z-10 w-full"
    style:top="{top}px"
    style:height="{height}px"
    style:clip-path="polygon({x}px {y}px, 100% 0, 100% 100%)"
    style:background={debug ? 'rgba(255, 0, 0, 0.25)' : undefined}
    onclick={safeTriangle.onclick}
  ></div>
{/if}
