<script lang="ts">
  import { cn } from '$ui/utils/index.js'

  import Svg from '../Svg/Svg.svelte'

  type TProps = {
    class?: string
    error: string
  }

  const { class: className, error }: TProps = $props()
</script>

<article
  class={cn(
    'absolute top-[calc(100%+4px)] -left-px z-10',
    'w-max max-w-72 px-[9px] py-[7px]',
    'pointer-events-none flex gap-2 rounded-sm border border-red-light-3 bg-white fill-red text-start t-caption-1-regular text-black shadow-dropdown',
    'dark:bg-porcelain dark:shadow-none',
    className,
  )}
>
  <Svg id="error" w="16" />
  {error}
</article>
