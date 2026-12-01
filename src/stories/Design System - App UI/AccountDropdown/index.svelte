<script>
  import AccountDropdown from '$ui/app/AccountDropdown'
  import { showAcknowledgmentsDialog$ } from '$ui/app/AcknowledgmentsDialog/index.js'
  import Button from '$ui/core/Button/Button.svelte'

  const showAcknowledgmentsDialog = showAcknowledgmentsDialog$()
</script>

<div class="flex center">
  <AccountDropdown>
    <Button class="hover:text-rhino" variant="ghost" onclick={() => showAcknowledgmentsDialog()}>
      Acknowledgments
    </Button>
  </AccountDropdown>
</div>
