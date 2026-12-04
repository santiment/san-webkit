<script lang="ts">
  import type { Snippet } from 'svelte'
  import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements'
  import type { Action } from 'svelte/action'
  import type { SS } from 'svelte-runes'

  import { tv, type VariantProps } from 'tailwind-variants'

  import { cn } from '$ui/utils/index.js'
  import Svg, { type TSvgId } from '$ui/core/Svg/index.js'

  type TButtonVariants = VariantProps<typeof button>

  type TProps = HTMLButtonAttributes &
    Omit<TButtonVariants, 'icon' | 'explanation' | 'children'> & {
      as?: 'button' | 'label' | 'div'
      for?: string
      ref?: SS<undefined | null | HTMLElement>
      href?: string
      class?: string
      icon?: TSvgId
      iconSize?: number | string
      iconHeight?: number | string
      iconOnRight?: boolean
      iconIllus?: boolean
      explanation?: string
      loading?: boolean
      dropdown?: boolean
      target?: HTMLAnchorAttributes['target']

      action?: Action
      actionArgs?: any

      children?: Snippet
    }

  let {
    ref = { $: null },
    class: className,

    as = 'button',
    variant = 'ghost',
    accent = 'green',
    size = 'auto',
    iconOnRight = false,
    rounded = false,
    circle = false,
    dropdown = false,
    loading = false,
    disabled,

    icon,
    iconHeight,
    iconSize: initialIconSize,
    iconIllus = false,

    explanation,
    children,

    action = () => {},
    actionArgs,

    ...rest
  }: TProps = $props()

  const iconSize = $derived(
    initialIconSize ?? (size === 'auto' || size === 'md' || size === 'lg' ? 16 : 12),
  )

  const button = tv({
    base: 'flex items-center cursor-pointer gap-2 rounded-md select-none',
    variants: {
      children: { false: '' },
      icon: { false: '' },
      accent: { green: '', blue: '', orange: '', custom: '' },
      variant: {
        fill: 'px-5 fill-white-day text-white-day',
        border:
          'border bg-transparent px-2.5 fill-waterloo hover:bg-(--ghost-active-bg) active:bg-(--ghost-active-bg)',
        ghost: 'px-2.5 fill-waterloo hover:bg-(--ghost-active-bg) active:bg-(--ghost-active-bg)',
        title: 'rounded-none hover:underline',
        link: 'rounded-none inline-flex text-green fill-green hover:underline select-text',
        plain: 'rounded-none',
      },
      iconOnRight: { true: 'flex-row-reverse justify-end' },
      explanation: { true: 'expl-tooltip' },
      disabled: { true: 'cursor-not-allowed' },
      rounded: { true: 'rounded-[14px]' },
      circle: { true: 'rounded-full' },
      size: {
        auto: 'h-8 py-[5px] sm:h-10 sm:py-1.5',
        md: 'h-8 py-[5px]',
        lg: 'h-10 py-1.5 t-body-2-regular',
        sm: 'p-0',
        xs: 'p-0',
      },
      loading: { true: 'loading' },
    },

    compoundVariants: [
      {
        variant: ['fill', 'border', 'ghost'],
        disabled: false,
        loading: false,
        class:
          '[@media(hover:none)]:transition-[background-color] [@media(hover:none)]:duration-200 [@media(hover:none)]:active:duration-0',
      },
      {
        variant: 'fill',
        accent: 'green',
        disabled: false,
        class: 'bg-green hover:bg-green-hover active:bg-green-hover',
      },
      {
        variant: 'fill',
        accent: 'blue',
        disabled: false,
        class: 'bg-blue hover:bg-blue-hover active:bg-blue-hover',
      },
      {
        variant: 'fill',
        accent: 'orange',
        disabled: false,
        class: 'bg-orange hover:bg-orange-hover active:bg-orange-hover',
      },
      {
        variant: 'fill',
        accent: 'custom',
        disabled: false,
        class:
          'bg-(--accent,var(--green)) hover:bg-(--accent-hover,var(--green-hover)) active:bg-(--accent-hover,var(--green-hover))',
      },
      {
        variant: ['fill', 'border'],
        disabled: true,
        class: 'text-mystic fill-mystic bg-(--ghost-active-bg) hover:bg-(--ghost-active-bg)',
      },
      {
        variant: 'ghost',
        disabled: true,
        class: 'text-mystic fill-mystic bg-transparent hover:bg-transparent',
      },
      {
        variant: ['title', 'link'],
        disabled: true,
        class: 'text-mystic fill-mystic hover:no-underline',
      },
      {
        variant: ['fill', 'border', 'ghost', 'title'],
        size: ['auto', 'md', 'sm', 'xs'],
        class: 't-body-3-regular',
      },
      {
        variant: ['fill', 'border', 'ghost', 'title'],
        size: 'auto',
        class: 'sm:t-body-2-regular',
      },
      {
        variant: ['plain', 'link'],
        size: 'auto',
        class: 'p-0 h-auto sm:h-auto sm:p-0',
      },
      {
        children: false,
        icon: true,
        size: ['auto'],
        class: 'justify-center px-0 size-8 sm:size-10',
      },
      {
        variant: 'link',
        icon: false,
        class: 'inline',
      },
      {
        children: false,
        icon: true,
        size: ['lg'],
        class: 'justify-center size-10 px-0',
      },
      {
        children: false,
        icon: true,
        rounded: false,
        size: ['md'],
        class: 'justify-center size-8 px-0',
      },
      {
        children: false,
        icon: true,
        rounded: true,
        class: 'justify-center h-8 w-auto px-[9px]',
      },
      {
        children: false,
        icon: true,
        size: 'sm',
        class: 'justify-center size-6 px-0',
      },
      {
        children: false,
        icon: true,
        size: 'xs',
        class: 'justify-center size-5 px-0',
      },
    ],
  })

  function getLoadingColor(variant: TProps['variant']) {
    switch (variant) {
      case 'fill':
        return 'white'
      case 'link':
        return 'var(--green)'
      default:
        return 'var(--black)'
    }
  }
</script>

<svelte:element
  this={rest.href ? 'a' : as}
  bind:this={ref.$}
  aria-label={explanation}
  style:--ghost-active-bg="var(--active-ghost-button-bg, var(--athens))"
  style:--loading-color={getLoadingColor(variant)}
  style:--loading-size="2px"
  type={rest.href ? undefined : 'button'}
  disabled={disabled || undefined}
  {...rest}
  use:action={actionArgs}
  class={cn(
    'group/button',
    button({
      variant,
      accent,
      iconOnRight,
      size,
      loading,
      rounded,
      circle,
      explanation: !!explanation,
      disabled: !!disabled,
      children: !!children,
      icon: !!icon,
    }),

    className,
  )}
>
  {#if icon}
    <Svg id={icon} w={iconSize} h={iconHeight} illus={iconIllus} />
  {/if}

  {#if children}
    {@render children()}
  {/if}

  {#if dropdown}
    <div class="ml-auto pl-0.5">
      <div
        class={cn(
          'flex size-4 items-center justify-center rounded-sm transition-colors',
          !loading && 'group-data-[state="open"]/button:bg-(--ghost-active-bg)',
        )}
      >
        <Svg
          id="arrow-down"
          w="8"
          class={cn('transition-transform', 'group-data-[state="open"]/button:rotate-180')}
        />
      </div>
    </div>
  {/if}
</svelte:element>
