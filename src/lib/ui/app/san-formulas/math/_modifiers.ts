import type { UTCTimestamp } from '@santiment-network/chart-next'

import { math, Timeseries } from './core.js'
import { MathOperators } from './_operators.js'
import { alignTimeseries } from './utils.js'

const shift = math.typed('shift', {
  'Timeseries, number': (timeseries: Timeseries, period: number) => {
    const { values, timestamps } = timeseries

    if (!values.length || !Number.isFinite(period)) {
      return timeseries
    }

    const absDiff = timestamps[Math.abs(period)] - timestamps[0]
    const diff = period < 0 ? -absDiff : absDiff

    return new Timeseries(
      values,
      timestamps.map((timestamp) => timestamp + diff),
    )
  },
}) as (timeseries: Timeseries, period: number) => Timeseries

const diff = math.typed('diff', {
  'Timeseries, number': (timeseries: Timeseries, period: number) => {
    const { values, timestamps } = timeseries

    if (!values.length || !Number.isFinite(period)) {
      return timeseries
    }

    // NOTE: minus => left diff (prev point), plus => right diff (next point)
    period = -period

    const diffedValues = values.map((value, i) => {
      const target = values[i - period]
      return Number.isFinite(target) ? value - target : undefined
    })

    const slicePeriod = (data: number[]): number[] =>
      period < 0 ? data.slice(0, period) : data.slice(period)

    return new Timeseries(slicePeriod(diffedValues as number[]), slicePeriod(timestamps))
  },
}) as (timeseries: Timeseries, period: number) => Timeseries

const cumprod = math.typed('cumprod', {
  Timeseries: (timeseries: Timeseries) => {
    const { values, timestamps } = timeseries

    let product = 1

    return new Timeseries(
      values.map((value) => (product *= value)),
      timestamps,
    )
  },
}) as (timeseries: Timeseries) => Timeseries

const cumsum = math.typed('cumsum', {
  Timeseries: (timeseries: Timeseries) => {
    const { values, timestamps } = timeseries

    let sum = 0

    return new Timeseries(
      values.map((value) => (sum += value)),
      timestamps,
    )
  },
}) as (timeseries: Timeseries) => Timeseries

const value_at = math.typed('value_at', {
  'Timeseries, number': (
    timeseries: Timeseries,
    startTimestamp: UTCTimestamp = 0 as UTCTimestamp,
  ) => {
    const { values, timestamps } = timeseries

    return values.find((_, i) => {
      if (timestamps[i] >= startTimestamp) {
        return true
      }
    })
  },
}) as (timeseries: Timeseries, startTimestamp?: UTCTimestamp) => number

const percent_change = math.typed('percent_change', {
  'Timeseries, number': (timeseries: Timeseries, period: number) => {
    const { values, timestamps } = timeseries

    if (!values.length || !Number.isInteger(period)) {
      return timeseries
    }

    if (period < 1) {
      throw new Error('percent_change period should be `1` or larger')
    }

    return new Timeseries(
      values.slice(period).map((value, i) => value / values[i] - 1),
      timestamps.slice(period),
    )
  },
}) as (timeseries: Timeseries, period: number) => Timeseries

const rolmax = createRollingWindowFunction('rolmax', (a, b) => (a > b ? a : b), {
  initial: -Infinity,
})
const rolmin = createRollingWindowFunction('rolmin', (a, b) => (a < b ? a : b), {
  initial: Infinity,
})
const sum = createRollingWindowFunction('sum', (a, b) => a + b, {
  initial: 0,
  isPeriodRequired: true,
})
const product = createRollingWindowFunction('product', (a, b) => a * b, {
  initial: 1,
  isPeriodRequired: true,
})
// Any non-zero value is treated as a satisfied condition (same as `if`)
const count = createRollingWindowFunction('count', (acc, value) => acc + (value ? 1 : 0), {
  initial: 0,
  isPeriodRequired: true,
})

const rank = math.typed('rank', {
  Timeseries: (timeseries: Timeseries) => {
    const { values, timestamps } = timeseries
    const lastIndex = values.length - 1

    // Position of a value's first occurrence in the sorted list === number of strictly smaller values
    const smallerCount = new Map<number, number>()
    values
      .slice()
      .sort((a, b) => a - b)
      .forEach((value, i) => smallerCount.has(value) || smallerCount.set(value, i))

    return new Timeseries(
      values.map((value) => (lastIndex > 0 ? smallerCount.get(value)! / lastIndex : 0)),
      timestamps,
    )
  },
}) as (timeseries: Timeseries) => Timeseries

const scale = math.typed('scale', {
  Timeseries: (timeseries: Timeseries) => {
    const { values, timestamps } = timeseries
    const min = MathOperators.min(timeseries)
    const range = MathOperators.max(timeseries) - min

    return new Timeseries(
      values.map((value) => (range ? (2 * (value - min)) / range - 1 : 0)),
      timestamps,
    )
  },
}) as (timeseries: Timeseries) => Timeseries

const median = math.typed('median', {
  'Timeseries, number': (timeseries: Timeseries, period: number) =>
    new Timeseries(
      calculateMedians(timeseries.values, parseRollingPeriod('median', period)),
      timeseries.timestamps,
    ),
}) as (timeseries: Timeseries, period: number) => Timeseries

const cummedian = math.typed('cummedian', {
  Timeseries: (timeseries: Timeseries) =>
    new Timeseries(calculateMedians(timeseries.values), timeseries.timestamps),
}) as (timeseries: Timeseries) => Timeseries

// Population std over all points so far (Welford), consistent with `std`
const cumstd = math.typed('cumstd', {
  Timeseries: (timeseries: Timeseries) => {
    let mean = 0
    let m2 = 0
    const result = timeseries.values.map((value, i) => {
      const delta = value - mean
      mean += delta / (i + 1)
      m2 += delta * (value - mean)
      return Math.sqrt(m2 / (i + 1))
    })

    return new Timeseries(result, timeseries.timestamps)
  },
}) as (timeseries: Timeseries) => Timeseries

const corr = math.typed('corr', {
  'Timeseries, Timeseries, number': (a: Timeseries, b: Timeseries, period: number) => {
    period = parseRollingPeriod('corr', period)

    const [alignedA, alignedB] = alignTimeseries(a, b)
    const x = alignedA.values
    const y = alignedB.values

    const result = x.map((_, i) => {
      const start = Math.max(0, i - period + 1)
      const length = i - start + 1

      let meanX = 0
      let meanY = 0
      for (let j = start; j <= i; j++) {
        meanX += x[j]
        meanY += y[j]
      }
      meanX /= length
      meanY /= length

      let covariance = 0
      let varianceX = 0
      let varianceY = 0
      for (let j = start; j <= i; j++) {
        const dx = x[j] - meanX
        const dy = y[j] - meanY

        covariance += dx * dy
        varianceX += dx * dx
        varianceY += dy * dy
      }

      // Correlation is undefined for a constant window, 0 is used instead (same as z_score)
      const denominator = Math.sqrt(varianceX * varianceY)
      return denominator ? covariance / denominator : 0
    })

    // First point has a single-value window, correlation is meaningless there
    return new Timeseries(result.slice(1), alignedA.timestamps.slice(1))
  },
}) as (a: Timeseries, b: Timeseries, period: number) => Timeseries

export const MathModifiers = {
  shift,

  diff,
  percent_change,

  cumprod,
  cumsum,

  rolmax,
  rolmin,
  sum,
  product,
  count,

  median,
  cummedian,
  cumstd,
  corr,

  rank,
  scale,

  value_at,
}

function parseRollingPeriod(name: string, period: number) {
  // Fractional periods are floored. Period of 1 leaves data unchanged, smaller is meaningless
  if (period < 2) {
    throw new Error(`Invalid ${name} period: ${period}. Period must be at least 2`)
  }

  return Math.floor(period)
}

// Medians of a trailing window of `period` values at each point.
// Without a period, window covers all values up to the current point.
// Window is kept sorted: new value is inserted, value leaving the window is removed.
function calculateMedians(values: number[], period?: number) {
  const sorted: number[] = []

  return values.map((value, i) => {
    sorted.splice(findSortedIndex(sorted, value), 0, value)

    if (period && i >= period) {
      sorted.splice(findSortedIndex(sorted, values[i - period]), 1)
    }

    const middle = sorted.length >> 1
    return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2
  })
}

// Binary search for the index of the first value not smaller than `value`
function findSortedIndex(sorted: number[], value: number) {
  let low = 0
  let high = sorted.length

  while (low < high) {
    const middle = (low + high) >> 1

    if (sorted[middle] < value) {
      low = middle + 1
    } else {
      high = middle
    }
  }

  return low
}

// Reduces a trailing window of `period` values at each point.
// Without a period, window covers all values up to the current point.
function createRollingWindowFunction<GName extends string>(
  name: GName,
  reducer: (acc: number, value: number) => number,
  { initial, isPeriodRequired = false }: { initial: number; isPeriodRequired?: boolean },
) {
  const apply = (timeseries: Timeseries, period?: number) => {
    if (period !== undefined) {
      period = parseRollingPeriod(name, period)
    }

    const { values, timestamps } = timeseries
    const result = new Array<number>(values.length)

    // Plain loops instead of slice + reduce: no per-point window allocation
    for (let i = 0; i < values.length; i++) {
      let acc = initial

      for (let j = period ? Math.max(0, i - period + 1) : 0; j <= i; j++) {
        acc = reducer(acc, values[j])
      }

      result[i] = acc
    }

    return new Timeseries(result, timestamps)
  }

  return math.typed(name, {
    'Timeseries, number': apply,
    ...(isPeriodRequired ? {} : { Timeseries: apply }),
  }) as (timeseries: Timeseries, period?: number) => Timeseries
}
