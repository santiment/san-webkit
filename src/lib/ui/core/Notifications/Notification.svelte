<script lang="ts">
  import { createEventDispatcher, onMount, type ComponentProps, type Snippet } from 'svelte'

  import Button from '$ui/core/Button/index.js'
  import Svg from '$ui/core/Svg/index.js'
  import { cn } from '$ui/utils/index.js'
  import { useUiCtx } from '$lib/ctx/ui/index.svelte.js'

  type SvgProps = ComponentProps<typeof Svg>

  type Props = {
    icon: SvgProps['id']
    message: string
    content?: string | Snippet<[{ close: () => void }]>
    action?: { label: string; onClick?: (close: () => void) => void; href?: string }
    class?: string
  }

  const { icon, message, content, action, class: className }: Props = $props()

  const { ui } = useUiCtx()

  const dispatch = createEventDispatcher()

  const close = () => dispatch('closeToast')

  const ICONS: Record<string, Partial<SvgProps>> = {
    info: { class: 'fill-waterloo' },
    'checkmark-circle': { class: 'fill-green' },
    warning: { class: 'fill-orange', h: 14 },
    error: { class: 'fill-red' },
  }

  onMount(() => {
    const listNode = document.querySelector('[data-sonner-toaster]') as null | HTMLElement
    if (!listNode) return

    const container = listNode.parentElement!
    if (container.parentElement === document.body) return

    listNode.style.zIndex = '999999999'
    document.body.appendChild(container)
  })
</script>

<section
  role="alert"
  style:--active-ghost-button-bg={ui.$$.isNightMode ? 'var(--porcelain)' : undefined}
  class={cn(
    'flex w-[460px] max-w-full gap-4 rounded-lg border bg-white pt-5 pr-2.5 pl-6 shadow-modal dark:bg-athens dark:shadow-none',
    content && !action ? 'pb-6' : 'pb-5',
    className,
  )}
>
  <figure class="flex h-6 w-4 center">
    <Svg id={icon} {...ICONS[icon]} />
  </figure>

  <div class="column flex-1 items-start gap-2">
    <h4 class="line-clamp-2 t-body-2-medium text-rhino">{message}</h4>

    {#if content}
      <p class="t-body-2-regular text-fiord">
        {#if typeof content === 'function'}
          {@render content({ close: close })}
        {:else}
          {content}
        {/if}
      </p>
    {/if}

    {#if action}
      <Button
        variant="fill"
        class="mt-1"
        href={action.href}
        onclick={() => (action.onClick ? action.onClick(close) : close())}
      >
        {action.label}
      </Button>
    {/if}
  </div>

  <Button
    aria-label="Close notification"
    icon="close"
    iconSize={10}
    class="-mt-2.5 -ml-2 flex size-5 center rounded-sm fill-waterloo! hover:bg-porcelain sm:size-8"
    onclick={close}
  />
</section>
