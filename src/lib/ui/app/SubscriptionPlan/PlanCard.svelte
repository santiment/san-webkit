<script lang="ts">
  import { type TPlanBillingGroup } from '$ui/app/SubscriptionPlan/api.js'
  import { checkIsCurrentPlan, getFormattedPlan } from '$ui/app/SubscriptionPlan/index.js'
  import { cn } from '$ui/utils/index.js'
  import Svg from '$ui/core/Svg/index.js'
  import Switch from '$ui/core/Switch/index.js'
  import { useCustomerCtx } from '$lib/ctx/customer/index.js'
  import { trackEvent } from '$lib/analytics/index.js'

  import PlanButton from './PlanButton.svelte'

  let {
    source: _source = '',
    billingGroup,
  }: { source?: string; billingGroup: TPlanBillingGroup[string] } = $props()

  const { customer } = useCustomerCtx()

  const monthlyPlan = billingGroup.month
  const formattedPlan = getFormattedPlan(monthlyPlan, billingGroup.year)

  let isAnnualBilling = $state(false)
  let source = $derived(_source ? _source + '_plan_card' : 'plan_card')
  let isCurrentPlan = $derived(
    checkIsCurrentPlan(customer.$.plan, isAnnualBilling ? billingGroup.year : billingGroup.month),
  )

  const theme = formattedPlan.isFree
    ? {
        accent: 'var(--c-fiord)',
        'accent-light-1': 'var(--c-athens)',
        checkmark: 'var(--c-waterloo)',
      }
    : formattedPlan.isBusiness
      ? {
          'c-green': 'var(--c-blue)',
          'c-green-hover': 'var(--c-blue-hover)',
          accent: 'var(--c-blue)',
          'accent-light-1': 'var(--c-blue-light-1)',
          checkmark: 'var(--c-blue)',
        }
      : {
          'c-green': 'var(--c-orange)',
          'c-green-hover': 'var(--c-orange-hover)',
        }
</script>

<article
  class="column min-w-0 flex-1 p-10 pt-8"
  style:--c-orange={theme.accent}
  style:--c-orange-light-1={theme['accent-light-1']}
>
  <h2 class={cn('mb-4 flex max-w-fit gap-1 md:flex-wrap')}>
    <span class="rounded-md bg-orange-light-1 px-3 py-1 t-h4-medium text-orange">
      {formattedPlan.name}
    </span>

    {#if isCurrentPlan}
      {#if customer.$.isTrialSubscription}
        <span
          class="expl-tooltip flex h-10 shrink-0 center rounded-md bg-green-light-1 px-3 t-body-2-regular whitespace-nowrap text-green"
          aria-label="Your free trial will expire in {customer.$.trialDaysLeft} days"
        >
          Your trial plan
        </span>
      {:else if customer.$.isPro}
        <span class="flex size-10 center rounded-md bg-orange-light-1 fill-orange">
          <Svg id="crown" h="12"></Svg>
        </span>
      {/if}
    {/if}
  </h2>

  {#if formattedPlan.details}
    <p class="mb-10 t-body-2-regular text-waterloo sm:mb-8">
      {formattedPlan.details.description}
    </p>
  {/if}

  <section class="column min-h-[156px] sm:min-h-0">
    <h3 class="mb-3 t-h2-medium">
      {#if formattedPlan.isCustom}
        Get a quote
      {:else if formattedPlan.isFree}
        $0
      {:else if isAnnualBilling}
        ${formattedPlan.price.year}
        <span class="t-h4-regular text-waterloo">/ year</span>
      {:else}
        ${formattedPlan.price.month}
        <span class="t-h4-regular text-waterloo">/ mo</span>
      {/if}
    </h3>

    <h4 class="mb-8 t-body-2-regular text-fiord sm:mb-8">
      {#if formattedPlan.isFree}
        Free forever
      {:else if formattedPlan.isCustom}
        Based on your needs
      {:else if isAnnualBilling}
        <span class="t-body-2-medium text-rhino">${formattedPlan.price.month}</span>
        <span class="text-waterloo"> / month, billed annually</span>
      {:else}
        <span class="t-body-2-medium text-rhino">${formattedPlan.price.year}</span>
        <span class="mr-1 text-waterloo"> / year, billed monthly</span>
      {/if}
    </h4>

    {#if formattedPlan.amount.month}
      <label
        class="mb-4 flex items-center gap-2 t-body-2-regular text-waterloo"
        style:--c-green={theme['c-green']}
        style:--c-green-hover={theme['c-green-hover']}
      >
        <Switch
          checked={isAnnualBilling}
          onCheckedChange={() => {
            trackEvent('toggle', {
              action: isAnnualBilling ? 'off' : 'on',
              type: 'annual_billing',
              source,
              plan: monthlyPlan.name,
            })
            isAnnualBilling = !isAnnualBilling
          }}
        ></Switch>

        Bill annually

        {#if formattedPlan.price.savePercentWithAnnual}
          <span class="text-orange">
            - {formattedPlan.price.savePercentWithAnnual}% <span class="md:hidden">🎉</span>
          </span>
        {/if}
      </label>
    {/if}
  </section>

  <PlanButton {source} plan={isAnnualBilling ? billingGroup.year! : monthlyPlan}></PlanButton>

  {#if formattedPlan.details}
    <ul
      class="mt-10 column gap-5 fill-orange text-rhino sm:mt-8"
      style:--c-orange={theme.checkmark}
    >
      {#each formattedPlan.details.features as feature}
        <li class="flex gap-2.5">
          <Svg id="checkmark-circle" class="mt-[1.5px]"></Svg>
          {feature}
        </li>
      {/each}
    </ul>
  {/if}
</article>
