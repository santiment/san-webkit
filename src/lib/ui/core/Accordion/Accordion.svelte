<script lang="ts">
  import type { Snippet } from 'svelte'

  import { Accordion, type AccordionHeaderProps } from 'bits-ui'

  import Svg from '$ui/core/Svg/index.js'
  import { cn } from '$ui/utils/index.js'

  type TItem = {
    label: string
    answer: string
  }

  type TProps = {
    items: TItem[]
    content: Snippet<[TItem]>
    level?: AccordionHeaderProps['level']
    class?: string
    triggerClass?: string
    iconClass?: string
  }

  let { items, content, level = 4, class: className, triggerClass, iconClass }: TProps = $props()
</script>

<Accordion.Root type="multiple" class={cn('flex flex-col gap-y-4 text-rhino', className)}>
  {#each items as item (item.label)}
    <Accordion.Item value={item.label} class="rounded-lg border">
      <Accordion.Header {level}>
        <Accordion.Trigger
          class={cn(
            'group relative w-full rounded-lg px-6 py-4 pr-16 text-left t-body-1-semibold hover:bg-athens',
            triggerClass,
          )}
        >
          {item.label}

          <Svg
            id="arrow-down"
            w="14"
            h="8"
            class={cn(
              'absolute top-1/2 right-6 -translate-y-1/2 fill-waterloo transition-transform group-data-[state=open]:rotate-180',
              iconClass,
            )}
          />
        </Accordion.Trigger>

        <Accordion.Content class="accordion-content overflow-hidden t-body-2-regular">
          <div class="px-6 pt-2 pb-4">
            {@render content(item)}
          </div>
        </Accordion.Content>
      </Accordion.Header>
    </Accordion.Item>
  {/each}
</Accordion.Root>

<style>
  :global(.accordion-content) {
    &[data-state='open'] {
      animation: accordion-down 200ms ease-out;
    }

    &[data-state='closed'] {
      animation: accordion-up 200ms ease-out;
    }
  }

  @keyframes accordion-down {
    from {
      height: 0;
    }

    to {
      height: var(--bits-accordion-content-height);
    }
  }

  @keyframes accordion-up {
    from {
      height: var(--bits-accordion-content-height);
    }

    to {
      height: 0;
    }
  }
</style>
