<script lang="ts">
  import TermsUpdateDialog, { showTermsUpdateDialog$ } from '$ui/app/Gdpr/TermsUpdateDialog.svelte'
  import Button from '$ui/core/Button/index.js'

  import StoryDialog from '../../Design System - Core UI/Dialog/StoryDialog.svelte'

  const showTermsUpdateDialog = showTermsUpdateDialog$()
</script>

<div class="p-6">
  <Button variant="fill" onclick={() => showTermsUpdateDialog()}>Open</Button>
</div>

<StoryDialog render={TermsUpdateDialog}></StoryDialog>
