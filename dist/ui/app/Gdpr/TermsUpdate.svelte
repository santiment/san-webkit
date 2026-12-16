<script lang="ts">
  import { onMount } from 'svelte'

  import { getSavedBoolean } from '../../../utils/localStorage/index.js'

  import { showTermsUpdateDialog$, TERMS_UPDATE_SEEN } from './TermsUpdateDialog.svelte'

  const showTermsUpdateDialog = showTermsUpdateDialog$()

  onMount(() => {
    if (getSavedBoolean(TERMS_UPDATE_SEEN)) return

    showTermsUpdateDialog()
  })
</script>
