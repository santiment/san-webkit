<script lang="ts">
  import Svg from '$ui/core/Svg/Svg.svelte'
  import { cn } from '$ui/utils/index.js'
</script>

<article
  class={cn(
    'relative min-w-[352px] overflow-hidden rounded-lg bg-white px-6 py-4 t-body-2-regular sm:w-full sm:min-w-full sm:bg-athens',
  )}
>
  <h4 class="t-body-2-medium">Hold SAN Tokens — Get 20% Off</h4>

  <p class="max-w-[250px]">
    Discover all the benefits of holding SAN tokens <a
      class="text-(--accent) hover:text-(--accent) hover:underline"
      href="https://academy.santiment.net/san-tokens/#how-to-buy-san-tokens">on Academy.</a
    >
  </p>

  <Svg illus id="hold-tokens" w={98} class="absolute right-[-10px] bottom-0 sm:hidden" />
</article>
