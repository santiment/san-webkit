// @RELEASE

import type * as monaco from 'monaco-editor/esm/vs/editor/editor.api.js'

import { escapeTag } from '$lib/utils/escape.js'

import { addDocumentationSnippetSyntax } from './syntax-highlight.js'

// ...args: [Signature, Default value in snippet][]
const FunctionSignature = (fnName: string, ...args: [string, string][]) => {
  const signatureArgs = args.map((arg) => arg[0])
  return {
    label: fnName,
    detail: 'Function', // Displayed in completion as a description on the right

    kind: CompletionKind.Function,
    insertTextRules: CompletionInsertTextRule.InsertAsSnippet,
    insertText: `${fnName}(${args.map((arg, i) => '${' + (i + 1) + ':' + arg[1] + '}').join(', ')})`,

    signature: {
      label: `${fnName}(${signatureArgs.join(', ')})`,
      parameters: signatureArgs.map((label) => ({ label })),
    },
  }
}

type TCompletionItemKind = typeof monaco.languages.CompletionItemKind
type TCompletionItemKindRecord = {
  [K in keyof TCompletionItemKind]?: TCompletionItemKind[K]
}
const CompletionKind = {
  Function: 1,
  Variable: 4,
} satisfies TCompletionItemKindRecord

type TCompletionItemInsertTextRule = typeof monaco.languages.CompletionItemInsertTextRule
type TCompletionItemInsertTextRuleRecord = {
  [K in keyof TCompletionItemInsertTextRule]?: TCompletionItemInsertTextRule[K]
}
const CompletionInsertTextRule = {
  InsertAsSnippet: 4,
} satisfies TCompletionItemInsertTextRuleRecord

export type TDocMetric = {
  apiMetricName: string
  label: string
  fullLabel: string
  selector: string
  fullSelector: string
}
export const createVariableDefinition = (
  name: string,
  extra: {
    detail: string
    documentation?: string
    metric?: TDocMetric
  },
) => ({
  label: name,
  kind: CompletionKind.Variable,
  insertText: name,
  documentation: '',
  ...extra,
})

export function createChartVariableDocumentation(
  metric: TDocMetric,
  varName: string,
  formula?: TMetricFormula,
) {
  return addDocumentationSnippetSyntax(
    formula
      ? escapeTag`<p>The "${metric.label}" is a user defined formula metric. This metric was added to the current chart and is available as <code>${varName}</code> variable in formula.</p>
<pre><code>sma(${varName}, 30)</code></pre>
<p>The "${metric.label}" has a following formula:</p>
<pre><code>${formula.expr}</code></pre>`
      : escapeTag`<p>The "${metric.label}" is an asset metric with a selector <code>${metric.fullSelector}</code>. This metric was added to the current chart and is available as <code>${varName}</code> variable in formula.</p>
<pre><code>sma(${varName}, 30)</code></pre>
<p>You can also define this metric as a local variable.</p>
<pre><code>x1 = api_metric(&quot;${metric.apiMetricName}&quot;, &quot;${metric.selector}&quot;)
</code></pre>`,
  )
}

export const DEFINITIONS = [
  {
    ...FunctionSignature('sma', ['data: Timeseries', 'm1'], ['period: Number', '30']),
    icon: 'stack',
    returns: 'Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `The Simple Moving Average (SMA) indicator calculates the average of the last \`period\` values of a timeseries by summing them and dividing by the number of periods. It smooths timeseries data to identify trends by reducing noise from short-term fluctuations.
\`\`\`
sma(m1, 30)
\`\`\`

You can also save the result in a local variable for later use.
\`\`\`
x1 = sma(m2, 7)
\`\`\``,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('ema', ['data: Timeseries', 'm1'], ['period: Number', '30']),
    icon: 'stack',
    returns: 'Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `The Exponential Moving Average (EMA) indicator gives more weight to recent values in a timeseries over a specified period, reacting faster to value changes than a Simple Moving Average. It is commonly used to spot trends early and filter out minor price fluctuations.
\`\`\`
ema(m1, 30)
\`\`\`

You can also save the result in a local variable for later use.
\`\`\`
x1 = ema(m2, 7)
\`\`\``,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('wma', ['data: Timeseries', 'm1'], ['period: Number', '30']),
    icon: 'stack',
    returns: 'Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `The Weighted Moving Average (WMA) averages the last \`period\` values, giving newer values more weight: the newest is weighted by \`period\`, the oldest by 1. It reacts to recent changes faster than a Simple Moving Average.
\`\`\`
wma(m1, 30)
\`\`\`

You can also save the result in a local variable for later use.
\`\`\`
x1 = wma(m2, 7)
\`\`\``,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('rsi', ['data: Timeseries', 'm1'], ['period: Number', '14']),
    icon: 'stack',
    returns: 'Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `The Relative Strength Index (RSI) measures the speed and magnitude of value movements in a timeseries over a specified period, indicating whether an asset is overbought (high RSI) or oversold (low RSI). It helps traders identify potential reversals or trend strength.
\`\`\`
rsi(m1, 14)
\`\`\`

You can also save the result in a local variable for later use.
\`\`\`
x1 = rsi(m2, 7)
\`\`\``,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('atr', ['data: OHLC_Timeseries', 'm1'], ['period: Number', '14']),
    icon: 'stack',
    returns: 'Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `The Average True Range (ATR) is a technical analysis indicator that measures market volatility by averaging the range of price movement over a specified period. It does not indicate direction, but rather the intensity of price swings, making it useful for setting stop-losses and gauging breakout strength.
\`\`\`
# m1 metric must include OHLC (open/high/low/close) data
atr(m1, 14)
\`\`\`

You can also save the result in a local variable for later use.
\`\`\`
x1 = atr(m1, 14)
\`\`\`
`,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('z_score', ['data: Timeseries', 'm1'], ['period: Number', '14']),
    icon: 'stack',
    returns: 'Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `The Z Score measures how many standard deviations the current data point in a timeseries is from its average value over a specified period, helping traders identify extremes and potential mean reversion points. A high positive or negative score suggests the value is unusually far from its recent average.
\`\`\`
z_score(m1, 14)
\`\`\`

You can also save the result in a local variable for later use.
\`\`\`
x1 = z_score(m1, 14)
\`\`\`
`,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('std', ['data: Timeseries', 'm1'], ['period: Number', '20']),
    icon: 'stack',
    returns: 'Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `The Moving Standard Deviation measures how spread out the last \`period\` values are around their average. A higher value means stronger volatility, a lower value means the timeseries is calmer.
\`\`\`
std(m1, 20)
\`\`\`

You can also save the result in a local variable for later use.
\`\`\`
x1 = std(m2, 7)
\`\`\``,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('pow', ['base: Number | Timeseries', 'm1'], ['power: Number', '10']),
    icon: 'stack',
    returns: 'Number | Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `The Power (pow) function raises a number or each value in a timeseries to the given power. Commonly used to amplify small price changes or scale values exponentially for custom indicator calculations.

\`\`\`
# 100 raised to the power of 2 is 10,000
pow(100, 2)
\`\`\`

Apply the power function to a timeseries to amplify its values.
\`\`\`
# Each data point raised to the power of 2
pow(m1, 2)
\`\`\`
`,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('log', ['a: Number | Timeseries', 'm1'], ['base?: Number', '10']),
    icon: 'stack',
    returns: 'Number | Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `The Logarithm (log) function calculates the logarithm of a number or each value in a timeseries to a specified base (natural logarithm if no base is given). Commonly used to normalize price data, measure proportional change, or compress large value ranges for smoother analysis.
\`\`\`
# The logarithm of 100 to the base 10 is 2
log(100, 10)
\`\`\`

Apply the logarithm function to a timeseries to normalize its values.
\`\`\`
# Calculating the base-10 logarithm for every data point
log(m1, 10)
\`\`\`
`,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('exp', ['a: Number | Timeseries', 'm1']),
    icon: 'stack',
    returns: 'Number | Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `The Exponential (exp) function raises e to the power of a number or each value in a timeseries. Useful for reversing logarithmic scaling, modeling continuous growth, and calculating certain volatility or probability metrics in finance.
\`\`\`
original_values = exp(log(m1))
\`\`\`
`,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('absolute', ['a: Number | Timeseries', 'm1']),
    icon: 'stack',
    returns: 'Number | Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `The Absolute function returns the non-negative value of a number or each value in a timeseries. Useful for calculating distances from zero, such as the magnitude of price changes or the size of deviations from a moving average.
\`\`\`
# Absolute value of -100 is 100
absolute(-100)
\`\`\`

Create a timeseries of absolute values:
\`\`\`
absolute(m1)
\`\`\`
`,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature(
      'max',
      ['a: Number | Timeseries', 'm1'],
      ['...values: Number | Timeseries', '0'],
    ),
    icon: 'stack',
    returns: 'Number',

    // @RELEASE:MD-COMPILE:START
    documentation: `Returns the largest value among all provided numbers and timeseries values. The result is always a single number.
\`\`\`
# Highest value of m1
max(m1)

# Highest value across m1 and m2, but at least 0
max(m1, m2, 0)
\`\`\`
`,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature(
      'min',
      ['a: Number | Timeseries', 'm1'],
      ['...values: Number | Timeseries', '0'],
    ),
    icon: 'stack',
    returns: 'Number',

    // @RELEASE:MD-COMPILE:START
    documentation: `Returns the smallest value among all provided numbers and timeseries values. The result is always a single number.
\`\`\`
# Lowest value of m1
min(m1)

# Lowest value across m1 and m2, but at most 0
min(m1, m2, 0)
\`\`\`
`,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('shift', ['data: Timeseries', 'm1'], ['period: Number', '1']),
    icon: 'stack',
    returns: 'Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `The Shift function moves a timeseries forward or backward in time by a specified number of data points (the time step depends on the granularity of the timeseries), allowing you to compare current values with past or future data points.
\`\`\`
# Shifting a timeseries by 1 period to the right
shift(m1, 1)
\`\`\`

Shifting a daily closing price series by 1 day creates a lagged series, which is commonly used to calculate day-over-day price changes or to build custom momentum indicators. A negative period shifts to the left, so each point gets a future value.
\`\`\`
# E.g. m1 is a price timeseries with granularity of 1 day
# Shifting a timeseries by 1 day to the right
yesterday_price = shift(m1, 1)
daily_change = m1 - yesterday_price
\`\`\`
`,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('diff', ['data: Timeseries', 'm1'], ['period: Number', '1']),
    icon: 'stack',
    returns: 'Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `The Difference (diff) function calculates the simple difference between the current value in a timeseries and the value \`period\` data points before it. A negative period compares with a future point instead. Data points without a counterpart are skipped.

With a daily series, it subtracts the previous day's price from today's price, showing the day-over-day change.
\`\`\`
# E.g. m1 is a price timeseries with granularity of 1 day
diff(m1, 1)
\`\`\`
`,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('percent_change', ['data: Timeseries', 'm1'], ['period: Number', '1']),
    icon: 'stack',
    returns: 'Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `Calculates how much each value changed relative to the value \`period\` data points earlier, as a fraction (0.05 is +5%). The first \`period\` data points are skipped.
\`\`\`
# E.g. m1 is a daily price timeseries
weekly_return = percent_change(m1, 7)
\`\`\`
`,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('cumprod', ['data: Timeseries', 'm1']),
    icon: 'stack',
    returns: 'Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `The Cumulative Product (cumprod) function calculates the running product of all values in a timeseries, multiplying each new value by the previous product.
\`\`\`
cumprod(m1)
\`\`\`
`,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('cumsum', ['data: Timeseries', 'm1']),
    icon: 'stack',
    returns: 'Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `The Cumulative Sum (cumsum) function calculates the running total of all values in a timeseries, adding each new value to the previous sum.
\`\`\`
cumsum(m1)
\`\`\`
`,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('rolmax', ['data: Timeseries', 'm1'], ['period?: Number', '14']),
    icon: 'stack',
    returns: 'Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `Rolling maximum: the highest value over the last \`period\` data points. Without a period, it is the highest value seen so far.
\`\`\`
rolmax(m1, 14)

# Drawdown from the highest value so far
m1 / rolmax(m1) - 1
\`\`\`
`,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('rolmin', ['data: Timeseries', 'm1'], ['period?: Number', '14']),
    icon: 'stack',
    returns: 'Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `Rolling minimum: the lowest value over the last \`period\` data points. Without a period, it is the lowest value seen so far.
\`\`\`
rolmin(m1, 14)
\`\`\`
`,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('sum', ['data: Timeseries', 'm1'], ['period: Number', '7']),
    icon: 'stack',
    returns: 'Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `Rolling sum: the total of the last \`period\` data points. Useful for accumulating volume or counts over time.
\`\`\`
# E.g. m1 is a daily volume timeseries
weekly_volume = sum(m1, 7)
\`\`\`
`,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('product', ['data: Timeseries', 'm1'], ['period: Number', '7']),
    icon: 'stack',
    returns: 'Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `Rolling product: all values of the last \`period\` data points multiplied together. Commonly used to compound returns.
\`\`\`
# Compounded return over the last 30 data points
product(1 + percent_change(m1, 1), 30) - 1
\`\`\`
`,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('count', ['condition: Timeseries', 'm1 > 0'], ['period: Number', '7']),
    icon: 'stack',
    returns: 'Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `Counts how many of the last \`period\` data points satisfy a condition. Any non-zero value counts as satisfied.
\`\`\`
# Number of days with positive returns over the last week
count(percent_change(m1, 1) > 0, 7)
\`\`\`
`,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('median', ['data: Timeseries', 'm1'], ['period: Number', '14']),
    icon: 'stack',
    returns: 'Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `Rolling median: the middle value of the last \`period\` data points. Unlike a moving average, it is barely affected by single outliers or spikes.
\`\`\`
median(m1, 14)
\`\`\`
`,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('cummedian', ['data: Timeseries', 'm1']),
    icon: 'stack',
    returns: 'Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `Cumulative median: the middle value of all data points from the start of the timeseries up to each point.
\`\`\`
cummedian(m1)
\`\`\`
`,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('cumstd', ['data: Timeseries', 'm1']),
    icon: 'stack',
    returns: 'Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `Cumulative standard deviation: how spread out all data points are around their average, from the start of the timeseries up to each point. It depends on the selected date range and changes less as more data accumulates, so for tracking volatility prefer \`std(m1, period)\`.
\`\`\`
cumstd(m1)
\`\`\`
`,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature(
      'corr',
      ['a: Timeseries', 'm1'],
      ['b: Timeseries', 'm2'],
      ['period: Number', '30'],
    ),
    icon: 'stack',
    returns: 'Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `Rolling Pearson correlation between two timeseries over the last \`period\` data points, from -1 to 1. Values near 1 mean they move together, near -1 mean they move in opposite directions, and near 0 mean no linear relation. Only data points with matching timestamps are compared.
\`\`\`
# E.g. m1 is BTC price and m2 is ETH price
corr(m1, m2, 30)
\`\`\`
`,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('rank', ['data: Timeseries', 'm1']),
    icon: 'stack',
    returns: 'Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `Replaces each value with its rank between 0 and 1: the smallest value becomes 0, the largest becomes 1, and the rest are spaced evenly by order. Only the ordering matters, not the size of the gaps between values.
\`\`\`
rank(m1)
\`\`\`
`,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('scale', ['data: Timeseries', 'm1']),
    icon: 'stack',
    returns: 'Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `Rescales values to the range from -1 to 1: the minimum becomes -1, the maximum becomes 1, and relative distances between values are preserved. Useful for comparing metrics with very different magnitudes on one chart.
\`\`\`
scale(m1) - scale(m2)
\`\`\`
`,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature(
      'api_metric',
      ['api_metric: String', '"price_usd"'],
      ['selector: Selector', '{slug: "bitcoin"}'],
    ),
    icon: 'asset-small',
    returns: 'Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `Fetches a timeseries metric (e.g., price, volume) for a given cryptocurrency (e.g., Bitcoin) from the Sanbase API.
\`\`\`
api_metric("price_usd", {slug: "bitcoin"})
\`\`\`

You can also save the result in a local variable for later use.
\`\`\`
x1 = api_metric("price_usd", {slug: "bitcoin"})
\`\`\``,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature('selector_from', ['chart_metric: Timeseries', 'm1']),
    icon: 'alert',
    returns: 'Selector',

    // @RELEASE:MD-COMPILE:START
    documentation: `Extracts the selector (e.g., \`{slug: "bitcoin"}\`) from an existing chart metric. Useful for reusing the dynamic selector in other functions.
\`\`\`
selector_from(m1)
\`\`\`

You can also save the result in a local variable for later use.
\`\`\`
m1_selector = selector_from(m1)
x1 = api_metric("price_usd", m1_selector)
\`\`\``,
    // @RELEASE:MD-COMPILE:END
  },

  {
    ...FunctionSignature(
      'if',
      ['condition: Number | Timeseries', 'm1 > m2'],
      ['if_true: Number | Timeseries', '1'],
      ['if_false: Number | Timeseries', '-1'],
    ),
    icon: 'stack',
    returns: 'Number | Timeseries',

    // @RELEASE:MD-COMPILE:START
    documentation: `Picks \`if_true\` for each data point where the condition is satisfied (any non-zero value) and \`if_false\` otherwise.
\`\`\`
# ==, !=, <, <=, >, >=
if(m1 > m2, 1, 0)
\`\`\`
`,
    // @RELEASE:MD-COMPILE:END
  },

  /*
  {
    ...FunctionSignature(
      'backtest',
      ['price_data: Timeseries', 'm1'],
      ['signals: Timeseries', 'm1 / m1'],
      ['options: Object', '{ capital: 1000, fee: 0.001, stop_loss: 0, take_profit: 0 }'],
    ),
    icon: 'stack',

    // @_RELEASE:MD-COMPILE:START
    documentation: `
\`\`\`
# \`0\` means the option is disabled
backtest(m1, m1 / m1, { capital: 1000, fee: 0.001, stop_loss: 0, take_profit: 0 })
\`\`\`
`,
    // @_RELEASE:MD-COMPILE:END
  },
   */
]

// @RELEASE:DELETE:START
// eslint-disable-next-line import/order
import { marked } from 'marked'
// eslint-disable-next-line import/order
import type { TMetricFormula } from '$lib/ctx/metrics-registry/types/index.js'
DEFINITIONS.forEach((item) => {
  item.documentation = addDocumentationSnippetSyntax(marked.parse(item.documentation) as string)
})
// @RELEASE:DELETE:END
