<script lang="ts">
  import type { Snippet } from 'svelte'

  import { cn } from '$ui/utils/index.js'

  type T = $$Generic<{ name: string }>

  let {
    name,
    smallGap = false,
    options,
    active,
    onSelect,
    children,
    class: className,
  }: {
    name: string
    smallGap?: boolean
    options: T[]
    active?: T
    onSelect: (option: T) => void
    children: Snippet<[T]>
    class?: string
  } = $props()
</script>

<div>
  <h2 class="mb-4 t-body-1-medium text-fiord">{name}</h2>

  <div class={cn('flex flex-wrap t-body-2-medium', smallGap ? 'gap-3' : 'gap-4', className)}>
    {#each options as option (option.name)}
      {@const isActive = option === active}
      <button
        class={cn(
          'column min-w-max gap-3 rounded-lg border border-athens bg-athens px-4 py-[7px] whitespace-nowrap md:py-3',
          !smallGap && 'flex-1',
          isActive && 'border-green bg-green-light-1',
        )}
        onclick={() => onSelect(option)}
      >
        {@render children(option)}
      </button>
    {/each}
  </div>
</div>
