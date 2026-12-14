import type {
  TAggregation,
  TInterval,
  TMetricData,
  TMetricTargetSelectorInputObject,
} from '../api/index.js'
import type { TMetricUnit } from '$lib/ctx/metrics-registry/api.js'

import { LineStyle, type ISeriesApi } from '@santiment-network/chart-next'
import { onMount } from 'svelte'

import {
  MetricStyle,
  MetricType,
  suggestCombinedDistributionLabel,
  type TChartCombinedDistributionMetric,
  type TChartMetric,
  type TChartMetricBase,
  type TMetricDataStore,
  // type TLabels,
  type TMetricFormula,
  type TMetricSelector,
  type TMetricStyles,
  type TMetricType,
  type TMetricTypes,
} from '$lib/ctx/metrics-registry/types/index.js'
import { ss, createCtx, type SS } from '$lib/utils/index.js'
import {
  DEFAULT_FORMATTER,
  DEFAULT_Y_FORMATTER,
  fractionPercentFormatter,
  mvrvRatioFormatter,
  percentFormatter,
  usdFormatter,
} from '$lib/utils/formatters/index.js'
import { uuidv7, type TUUIDv7 } from '$lib/utils/uuid/index.js'
import { ONE_DAY_IN_MS } from '$lib/utils/dates/index.js'

// const DEFAULT_LABELS_GETTER = () => ['' as TLabels[0], '' as TLabels[1]] as TLabels

type TBaseSeries<GType extends TMetricTypes> = {
  id: TUUIDv7
  type: GType
  chartSeriesApi: null | ISeriesApi<any>
  transformData?: TChartMetric['transformData']

  version: SS<undefined | string>
  data: SS<TMetricData>
  visible: SS<boolean>
  loading: SS<boolean>
  error: SS<null | string | string[] | Error | Error[]>
  warnings: SS<null | string[]>

  aggregation: SS<TAggregation>
  interval: SS<TChartMetric['interval']>

  getAutoInterval: ReturnType<typeof createAutoIntervalGetter>

  pane: {
    get $(): number
    update$(): void
  }

  selectorLabel$?: string

  formatters: {
    get $(): {
      tooltipFormatter: typeof DEFAULT_FORMATTER
      scaleFormatter: typeof DEFAULT_Y_FORMATTER
    }
  }

  scale: {
    get $$(): {
      id: string
      visible: boolean
      inverted: boolean
      scaleMargins?: { top: number; bottom: number }
    }
  }

  ui: {
    get $$(): {
      color: string
      style: NonNullable<TChartMetric['style']>
      lineStyle?: LineStyle
      lastValueVisible: boolean
      priceLineVisible: boolean
      crosshairMarkerVisible: boolean
      unit: TChartMetric['unit']

      isSelectorLocked: boolean
      isFilledGradient: boolean

      candleDownColor?: string
      baseline: TChartMetricBase<any>['baseline']
      signal: TChartMetricBase<any>['signal']
    }
  }

  meta: TChartMetric['meta']

  recache: {
    schedule: () => void
    wasScheduled$: () => boolean
  }

  toApiSchema$: () => {
    type: TMetricTypes
    apiMetricName?: string
    id: TUUIDv7
    formula?: TMetricFormula
    distribution?: TCombinedDistributionSeries['distribution']
    version?: string

    interval?: TInterval
    selector?: null | TMetricTargetSelectorInputObject
    pane?: number

    visible?: boolean
    color: string
    style: TMetricStyles
    lineStyle?: LineStyle
    lastValueVisible?: boolean
    priceLineVisible?: boolean
    crosshairMarkerVisible?: boolean
    unit?: TMetricUnit

    scaleId?: string
    scaleVisible?: boolean

    isSelectorLocked?: boolean
    isFilledGradient?: boolean

    candleDownColor?: string
    baseline?: TChartMetric['baseline']
  }
}

export type TAssetSeries = TBaseSeries<TMetricType['ASSET']> & {
  apiMetricName: string
  get label(): string
  selector: SS<TMetricSelector>
}

export type TFormulaSeries = TBaseSeries<TMetricType['FORMULAS']> & {
  formula: SS<TMetricFormula>
  get label(): string
}

export type TTraditionalFinanceSeries = TBaseSeries<TMetricType['TRADITIONAL_FINANCE']> & {
  apiMetricName: string
  get label(): string
  // NOTE: Traditional Finance metrics have fixed selectors
  selector: SS<TMetricSelector>
}

export type TDataStoreSeries = TBaseSeries<TMetricType['DATA_STORE']> & {
  dataStore: SS<TMetricDataStore>
  get label(): string
}

export type TCombinedDistributionSeries = TBaseSeries<TMetricType['COMBINED_DISTRIBUTION']> & {
  label: string
  apiMetricName: string
  selector: SS<TMetricSelector>
  formula: { $: TMetricFormula }
  distribution: TChartCombinedDistributionMetric['distribution']
}

export type TSeries =
  | TAssetSeries
  | TFormulaSeries
  | TTraditionalFinanceSeries
  | TDataStoreSeries
  | TCombinedDistributionSeries

export type THelpers = {
  getAssetSelectorLabel: (metric: Extract<TSeries, { selector: any }>) => string | undefined
}

export function createSeries(
  {
    type,

    apiMetricName = '',

    label = apiMetricName,
    data = [],

    // getLabels$ = DEFAULT_LABELS_GETTER,
    // getSelectorLabels$ = DEFAULT_LABELS_GETTER,

    selector = null,
    interval,
    pane = 0,
    unit,

    style = 'line',
    lineStyle,
    color = '#00ff00',
    visible = true,
    lastValueVisible = true,
    priceLineVisible = true,
    crosshairMarkerVisible = true,

    scaleId,
    scaleMargins,
    scaleInverted = false,
    scaleVisible = true,

    isSelectorLocked = false,
    isFilledGradient,
    transformData,

    baseline,

    meta,

    ...rest
  }: TChartMetric,
  helpers?: Partial<THelpers>,
) {
  const scale = $state({
    id: scaleId || apiMetricName || Math.random().toString(),
    visible: scaleVisible,
    inverted: scaleInverted,
    scaleMargins,
  })

  let paneSignal = $state(pane)

  if (isFilledGradient === undefined) {
    isFilledGradient = meta?.styleOptions?.isFilledGradient ?? false
  }

  if (meta?.styleOptions?.baseline) {
    baseline = { ...meta.styleOptions.baseline, bottomColor: color, ...baseline }
  }

  const ui = $state({
    color,
    style,
    lineStyle,
    lastValueVisible,
    priceLineVisible,
    crosshairMarkerVisible,
    unit,

    isSelectorLocked,
    isFilledGradient,

    baseline,
    candleDownColor: style === MetricStyle.CANDLES ? rest.candleDownColor : undefined,
    signal: rest.signal,
  })

  const formula = 'formula' in rest && rest.formula ? ss(rest.formula) : undefined
  const dataStore = 'dataStore' in rest && rest.dataStore ? ss(rest.dataStore) : undefined

  const formatters = $derived.by(() => {
    const { unit } = ui
    const result = { tooltipFormatter: DEFAULT_FORMATTER, scaleFormatter: DEFAULT_Y_FORMATTER }

    if (unit === 'usd') {
      result.tooltipFormatter = usdFormatter
    } else if (unit === 'percent') {
      result.tooltipFormatter = percentFormatter
      result.scaleFormatter = percentFormatter
    } else if (unit === 'fraction_percent') {
      result.tooltipFormatter = fractionPercentFormatter
      result.scaleFormatter = fractionPercentFormatter
    } else if (unit === 'mvrv_percent') {
      result.tooltipFormatter = mvrvRatioFormatter
      result.scaleFormatter = mvrvRatioFormatter
    }

    return result
  })

  let processedRecacheRef = 0
  let recacheRef = $state.raw(0)

  const metric: TSeries = {
    id: rest.id ?? uuidv7(),

    type: type as any,
    apiMetricName,

    label,
    // getLabels$,
    // getSelectorLabels$,

    recache: {
      schedule: () => recacheRef++,
      wasScheduled$() {
        const wasScheduled = recacheRef !== processedRecacheRef
        processedRecacheRef = recacheRef

        return wasScheduled
      },
    },

    version: ss<undefined | string>(rest.version),
    data: ss<TMetricData>(data),
    visible: ss(visible),
    loading: ss(!data.length),
    error: ss<null | string | string[] | Error | Error[]>(null),
    warnings: ss<null | string[]>(null),

    aggregation: ss<TAggregation>(style === MetricStyle.CANDLES ? 'OHLC' : undefined),

    pane: {
      get $() {
        // Reading signal
        paneSignal

        return metric.chartSeriesApi?.getPane().paneIndex() ?? pane
      },
      update$() {
        pane = metric.chartSeriesApi?.getPane().paneIndex() ?? pane

        // Triggering signal update
        paneSignal = NaN
      },
    },

    formatters: {
      get $() {
        return formatters
      },
    },

    scale: {
      get $$() {
        return scale
      },
    },

    interval: ss(interval),
    getAutoInterval: createAutoIntervalGetter(meta?.granularityRules),

    selector: ss(selector),

    formula,
    dataStore,

    ui: {
      get $$() {
        return ui
      },
    },

    chartSeriesApi: null as null | ISeriesApi<any>,
    transformData,
    meta,

    toApiSchema$() {
      const scaleVisible = metric.scale.$$.visible

      return {
        type,
        apiMetricName:
          (metric.type !== MetricType.FORMULAS &&
            metric.type !== MetricType.COMBINED_DISTRIBUTION &&
            apiMetricName) ||
          undefined,
        id: metric.id,
        formula:
          metric.type === MetricType.FORMULAS ? $state.snapshot(metric.formula.$) : undefined,
        distribution:
          metric.type === MetricType.COMBINED_DISTRIBUTION ? metric.distribution : undefined,
        version: metric.version.$,

        interval: metric.interval.$,
        selector: 'selector' in metric ? $state.snapshot(metric.selector.$) : undefined,
        // default 0 -> undefined (omit from API)
        pane: metric.pane.$ || undefined,

        // default true -> undefined (omit from API)
        visible: metric.visible.$ && undefined,
        // default true -> undefined (omit from API)
        lastValueVisible: metric.ui.$$.lastValueVisible && undefined,
        // default true -> undefined (omit from API)
        priceLineVisible: metric.ui.$$.priceLineVisible && undefined,
        // default true -> undefined (omit from API)
        crosshairMarkerVisible: metric.ui.$$.crosshairMarkerVisible && undefined,
        color: metric.ui.$$.color,
        style: metric.ui.$$.style,
        lineStyle: metric.ui.$$.lineStyle,
        unit: metric.ui.$$.unit,

        // default random id -> undefined (omit from API)
        scaleId: scaleVisible ? metric.scale.$$.id : undefined,
        // default true -> undefined (omit from API)
        scaleVisible: scaleVisible && undefined,

        // default false -> undefined (omit from API)
        isSelectorLocked: metric.ui.$$.isSelectorLocked || undefined,
        // default false -> undefined (omit from API)
        isFilledGradient: metric.ui.$$.isFilledGradient || undefined,

        candleDownColor: metric.ui.$$.candleDownColor,
        baseline: $state.snapshot(metric.ui.$$.baseline),
      }
    },
  }

  if (metric.type === MetricType.FORMULAS) {
    delete (metric as any).selector
    delete (metric as any).dataStore

    Object.defineProperty(metric, 'label', {
      get: () => metric.formula.$.name,
    })
  } else if (metric.type === MetricType.DATA_STORE) {
    delete (metric as any).selector
    delete (metric as any).formula

    Object.defineProperty(metric, 'label', {
      get: () => metric.dataStore.$.name,
    })
  } else if (metric.type === MetricType.COMBINED_DISTRIBUTION) {
    const distribution: Partial<TCombinedDistributionSeries['distribution']> =
      ('distribution' in rest && rest.distribution) || {}

    if (!distribution.ranges?.length) {
      distribution.ranges = ['0_to_0.001']
    }

    const { base = 'holders_distribution', ranges } = distribution

    const SELECTOR_VAR = 'sel'
    const combinedExpression = ranges
      .map((range) => `api_metric("${base}_${range}",${SELECTOR_VAR})`)
      .join('+')

    metric.apiMetricName = `${base}_0_to_0.001`
    metric.distribution = { base, ranges }
    metric.label = suggestCombinedDistributionLabel(metric.distribution)

    metric.formula = {
      $: {
        id: metric.id,
        name: metric.label,
        get expr() {
          return `${SELECTOR_VAR}=${JSON.stringify(metric.selector.$)}\n` + combinedExpression
        },
      },
    }

    delete (metric as any).dataStore
    // delete (metric as any).formula
  } else {
    delete (metric as any).formula
    delete (metric as any).dataStore
  }

  if (
    helpers?.getAssetSelectorLabel &&
    (metric.type === MetricType.ASSET ||
      metric.type === MetricType.COMBINED_DISTRIBUTION ||
      metric.type === MetricType.TRADITIONAL_FINANCE)
  ) {
    Object.defineProperty(metric, 'selectorLabel$', {
      get: helpers?.getAssetSelectorLabel?.bind(null, metric),
    })
  }

  return metric
}

// export type TSeries = ReturnType<typeof createSeries>

export const processDataStoreScope = (dataStore: TMetricDataStore) => ({
  ...dataStore.params,
  type: dataStore.type,
})

export const useMetricSeriesCtx = createCtx(
  'webkit_useMetricSeriesCtx',
  (defaultMetrics: TChartMetric[] = [], helpers?: Partial<THelpers>) => {
    let series = $state.raw(
      defaultMetrics.map((item) => {
        return createSeries(item, helpers)
      }),
    )

    const asScope = $derived(
      series.map((item) => ({
        name: (item as { apiMetricName?: string }).apiMetricName ?? '',
        aggregation: $state.snapshot(item.aggregation.$),
        selector: 'selector' in item ? $state.snapshot(item.selector.$) : null,
        version: $state.snapshot(item.version.$),
        formula: item.type === MetricType.FORMULAS ? $state.snapshot(item.formula.$) : undefined,
        dataStore:
          item.type === MetricType.DATA_STORE
            ? processDataStoreScope($state.snapshot(item.dataStore.$))
            : undefined,
      })),
    )

    return {
      metricSeries: {
        get $() {
          return series
        },

        get asScope$() {
          return asScope
        },

        export$() {
          return series.map((item) => item.toApiSchema$())
        },

        add(metric: TChartMetric): TSeries {
          const series = createSeries(metric, helpers)
          this.addSeries(series)
          return series
        },

        addSeries(metricSeries: TSeries): number {
          const index = series.push(metricSeries)
          series = series.slice()
          return index
        },

        delete(index: number) {
          const deleted = series.splice(index, 1)
          series = series.slice()

          fireSeriesDeleteEvent(deleted[0], series)
        },

        deleteSeries(metricSeries: TSeries): boolean {
          const index = series.indexOf(metricSeries)
          if (index === -1) return false

          this.delete(index)
          return true
        },

        findById(id: string | undefined) {
          return id ? series.find((item) => item.id === id) : undefined
        },

        findByName(name: string | undefined) {
          return name
            ? series.find((item) => 'apiMetricName' in item && item.apiMetricName === name)
            : undefined
        },
      },
    }
  },
)

const deleteEventSubscribers = new Set<(metric: TSeries, metrics: TSeries[]) => void>()
function fireSeriesDeleteEvent(metric: TSeries, metrics: TSeries[]) {
  deleteEventSubscribers.forEach((fn) => fn(metric, metrics))
}

export function useMetricSeriesDeleteListener(fn: (metric: TSeries) => void) {
  const { metricSeries } = useMetricSeriesCtx.get()

  onMount(() => {
    function onDelete(metric: TSeries, metrics: TSeries[]) {
      if (metricSeries.$ === metrics) fn(metric)
    }

    deleteEventSubscribers.add(onDelete)

    return () => {
      deleteEventSubscribers.delete(onDelete)
    }
  })
}

function createAutoIntervalGetter(
  granularityRules: NonNullable<TChartMetric['meta']>['granularityRules'],
) {
  if (!granularityRules) {
    return
  }

  const rules = granularityRules.map(
    ({ maxTimeRangeDays, value }) =>
      [maxTimeRangeDays * ONE_DAY_IN_MS, value as TInterval] as const,
  )

  return (from: Date, to: Date) => {
    const diff = +to - +from
    return rules.find((rule) => diff < rule[0])?.[1]
  }
}
