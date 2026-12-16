<script lang="ts" module>
  import Component from './TermsUpdateDialog.svelte'

  export const TERMS_UPDATE_SEEN = 'TERMS_UPDATE_2026_12_SEEN'
  const EFFECTIVE_DATE = 'December 23, 2026'
  const LINK_CLASS = 'text-green hover:text-green-hover'

  export const showTermsUpdateDialog$ = () => dialogs$.new(Component)
</script>

<script lang="ts">
  import { onMount } from 'svelte'

  import Dialog, { dialogs$, type TDialogProps } from '../../core/Dialog/index.js'
  import Button from '../../core/Button/index.js'
  import { saveBoolean } from '../../../utils/localStorage/index.js'

  const { Controller }: TDialogProps = $props()

  const close = () => Controller.close()

  onMount(() => {
    saveBoolean(TERMS_UPDATE_SEEN, true)
  })
</script>

<Dialog class="w-full max-w-120 sm:h-auto">
  <header class="flex items-center justify-between border-b px-5 py-3">
    <h2 class="text-base">We’re updating our Terms</h2>

    <Button icon="close" size="sm" iconSize={12} aria-label="Close" onclick={close} />
  </header>

  <section class="flex flex-col gap-4 p-5 text-fiord">
    <p>
      Our new Terms & Conditions take effect on {EFFECTIVE_DATE}. They clarify how billing, API
      usage and business accounts work. Read the new Terms
      <a
        class={LINK_CLASS}
        href="https://santiment.net/terms"
        target="_blank"
        rel="noopener noreferrer">here</a
      >.
    </p>

    <p>If you keep using Santiment after {EFFECTIVE_DATE}, the new Terms apply.</p>

    <p>
      We also emailed you the details. Questions? Reply to that email or write to
      <a class={LINK_CLASS} href="mailto:support@santiment.net">support@santiment.net</a>.
    </p>

    <Button variant="fill" class="self-start" onclick={close}>Got it</Button>
  </section>
</Dialog>
