<script
  lang="ts"
  generics="GItem extends {insertText: string, icon?: string, label: string, metric?: any}"
>
  import type { Snippet } from 'svelte'

  import Button from '../../../core/Button/Button.svelte'
  import { cn } from '../../../utils/index.js'
  import Svg from '../../../core/Svg/Svg.svelte'

  import { useFormulaEditorCtx } from './ctx.svelte.js'

  type TProps = {
    title: string
    icon: string
    indexOffset?: number
    items: GItem[]
    children: Snippet<[GItem]>
  }

  let { title, icon, items, children, indexOffset = 0 }: TProps = $props()

  const { formulaEditor, hoveredDefinitionIndex } = useFormulaEditorCtx.get()

  function onItemClick(item: GItem) {
    if (!item.insertText) return
    if (!formulaEditor.$) return

    const { editor } = formulaEditor.$.api

    const contribution = editor.getContribution('snippetController2')
    // @ts-ignore
    contribution?.insert(item.insertText)

    editor.focus()
  }
</script>

<section class="relative p-4">
  <h3 class="mb-1.5 row h-8 items-center gap-2 fill-waterloo px-2 font-medium text-fiord">
    <Svg id={icon} w="12"></Svg>
    {title}
  </h3>

  <section class="definitions relative column pl-6">
    {#each items as item, i}
      {@const index = indexOffset + i}

      <Button
        icon={item.icon}
        iconSize="14"
        class={cn(
          'scroll-m-4 px-2 hover:bg-white',
          hoveredDefinitionIndex.$ === index && 'active-definition z-10 bg-athens!',
        )}
        onmouseenter={() => (hoveredDefinitionIndex.$ = index)}
        onclick={() => onItemClick(item)}
      >
        {@render children(item)}
      </Button>
    {/each}
  </section>
</section>

<style>
  .definitions::after {
    content: '';
    position: absolute;
    top: 0px;
    bottom: 0px;
    left: 15px;
    border-left: 1px solid var(--porcelain);
  }
</style>
