import {
  sma as calculateSMA,
  ema as calculateEMA,
  rsi as calculateRSI,
  atr as calculateATR,
  zScore as calculateZScore,
  wma as calculateWMA,
  movingStandardDeviation as calculateMovingStd,
} from 'indicatorts'

import { math, Timeseries } from './core.js'

const toSafePeriodValues = (period: number, values: number[]) => values.slice(period - 1)

const sma = math.typed('sma', {
  'Timeseries, number': (timeseries: Timeseries, period: number) => {
    return new Timeseries(calculateSMA(timeseries.values, { period }), timeseries.timestamps)
  },
})

const ema = math.typed('ema', {
  'Timeseries, number': (timeseries: Timeseries, period: number) => {
    return new Timeseries(calculateEMA(timeseries.values, { period }), timeseries.timestamps)
  },
})

const wma = math.typed('wma', {
  'Timeseries, number': (timeseries: Timeseries, period: number) => {
    const toSafePeriod = toSafePeriodValues.bind(null, period)
    return new Timeseries(
      toSafePeriod(calculateWMA(timeseries.values, { period })),
      toSafePeriod(timeseries.timestamps),
    )
  },
})

const rsi = math.typed('rsi', {
  'Timeseries, number': (timeseries: Timeseries, period: number) => {
    return new Timeseries(calculateRSI(timeseries.values, { period }), timeseries.timestamps)
  },
})

const atr = math.typed('atr', {
  'Timeseries, number': (timeseries: Timeseries, period: number) => {
    const { high = [], low = [], close = [] } = timeseries.values
    const { atrLine } = calculateATR(high, low, close, { period })

    if (atrLine.length) {
      return new Timeseries(atrLine, timeseries.timestamps)
    } else {
      return new Timeseries([], [])
    }
  },
})

const z_score = math.typed('z_score', {
  'Timeseries, number': (timeseries: Timeseries, period: number) => {
    const toSafePeriod = toSafePeriodValues.bind(null, period)
    return new Timeseries(
      toSafePeriod(calculateZScore(timeseries.values, { period })),
      toSafePeriod(timeseries.timestamps),
    )
  },
})

const std = math.typed('std', {
  'Timeseries, number': (timeseries: Timeseries, period: number) => {
    const toSafePeriod = toSafePeriodValues.bind(null, period)
    return new Timeseries(
      toSafePeriod(calculateMovingStd(timeseries.values, { period })),
      toSafePeriod(timeseries.timestamps),
    )
  },
})

export const MathIndicators = {
  sma,
  ema,
  wma,
  rsi,

  atr,

  z_score,
  std,
}
