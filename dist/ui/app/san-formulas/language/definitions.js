// @RELEASE
import { escapeTag } from '../../../../utils/escape.js';
import { addDocumentationSnippetSyntax } from './syntax-highlight.js';
// ...args: [Signature, Default value in snippet][]
const FunctionSignature = (fnName, ...args) => {
    const signatureArgs = args.map((arg) => arg[0]);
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
    };
};
const CompletionKind = {
    Function: 1,
    Variable: 4,
};
const CompletionInsertTextRule = {
    InsertAsSnippet: 4,
};
export const createVariableDefinition = (name, extra) => ({
    label: name,
    kind: CompletionKind.Variable,
    insertText: name,
    documentation: '',
    ...extra,
});
export function createChartVariableDocumentation(metric, varName, formula) {
    return addDocumentationSnippetSyntax(formula
        ? escapeTag `<p>The "${metric.label}" is a user defined formula metric. This metric was added to the current chart and is available as <code>${varName}</code> variable in formula.</p>
<pre><code>sma(${varName}, 30)</code></pre>
<p>The "${metric.label}" has a following formula:</p>
<pre><code>${formula.expr}</code></pre>`
        : escapeTag `<p>The "${metric.label}" is an asset metric with a selector <code>${metric.fullSelector}</code>. This metric was added to the current chart and is available as <code>${varName}</code> variable in formula.</p>
<pre><code>sma(${varName}, 30)</code></pre>
<p>You can also define this metric as a local variable.</p>
<pre><code>x1 = api_metric(&quot;${metric.apiMetricName}&quot;, &quot;${metric.selector}&quot;)
</code></pre>`);
}
export const DEFINITIONS = [
    {
        ...FunctionSignature('sma', ['data: Timeseries', 'm1'], ['period: Number', '30']),
        icon: 'stack',
        returns: 'Timeseries',
        documentation: "<p>The Simple Moving Average (SMA) indicator calculates the average of the last <code>period</code> values of a timeseries by summing them and dividing by the number of periods. It smooths timeseries data to identify trends by reducing noise from short-term fluctuations.</p>\n<pre><code><span class=\"mtk6\">sma</span>(m1, <span class=\"mtk7\">30</span>)\n</code></pre>\n<p>You can also save the result in a local variable for later use.</p>\n<pre><code>x1 = <span class=\"mtk6\">sma</span>(m2, <span class=\"mtk7\">7</span>)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('ema', ['data: Timeseries', 'm1'], ['period: Number', '30']),
        icon: 'stack',
        returns: 'Timeseries',
        documentation: "<p>The Exponential Moving Average (EMA) indicator gives more weight to recent values in a timeseries over a specified period, reacting faster to value changes than a Simple Moving Average. It is commonly used to spot trends early and filter out minor price fluctuations.</p>\n<pre><code><span class=\"mtk6\">ema</span>(m1, <span class=\"mtk7\">30</span>)\n</code></pre>\n<p>You can also save the result in a local variable for later use.</p>\n<pre><code>x1 = <span class=\"mtk6\">ema</span>(m2, <span class=\"mtk7\">7</span>)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('wma', ['data: Timeseries', 'm1'], ['period: Number', '30']),
        icon: 'stack',
        returns: 'Timeseries',
        documentation: "<p>The Weighted Moving Average (WMA) averages the last <code>period</code> values, giving newer values more weight: the newest is weighted by <code>period</code>, the oldest by 1. It reacts to recent changes faster than a Simple Moving Average.</p>\n<pre><code><span class=\"mtk6\">wma</span>(m1, <span class=\"mtk7\">30</span>)\n</code></pre>\n<p>You can also save the result in a local variable for later use.</p>\n<pre><code>x1 = <span class=\"mtk6\">wma</span>(m2, <span class=\"mtk7\">7</span>)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('rsi', ['data: Timeseries', 'm1'], ['period: Number', '14']),
        icon: 'stack',
        returns: 'Timeseries',
        documentation: "<p>The Relative Strength Index (RSI) measures the speed and magnitude of value movements in a timeseries over a specified period, indicating whether an asset is overbought (high RSI) or oversold (low RSI). It helps traders identify potential reversals or trend strength.</p>\n<pre><code><span class=\"mtk6\">rsi</span>(m1, <span class=\"mtk7\">14</span>)\n</code></pre>\n<p>You can also save the result in a local variable for later use.</p>\n<pre><code>x1 = <span class=\"mtk6\">rsi</span>(m2, <span class=\"mtk7\">7</span>)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('atr', ['data: OHLC_Timeseries', 'm1'], ['period: Number', '14']),
        icon: 'stack',
        returns: 'Timeseries',
        documentation: "<p>The Average True Range (ATR) is a technical analysis indicator that measures market volatility by averaging the range of price movement over a specified period. It does not indicate direction, but rather the intensity of price swings, making it useful for setting stop-losses and gauging breakout strength.</p>\n<pre><code><span class=\"mtk8\"># m1 metric must include OHLC (open/high/low/close) data</span>\n<span class=\"mtk6\">atr</span>(m1, <span class=\"mtk7\">14</span>)\n</code></pre>\n<p>You can also save the result in a local variable for later use.</p>\n<pre><code>x1 = <span class=\"mtk6\">atr</span>(m1, <span class=\"mtk7\">14</span>)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('z_score', ['data: Timeseries', 'm1'], ['period: Number', '14']),
        icon: 'stack',
        returns: 'Timeseries',
        documentation: "<p>The Z Score measures how many standard deviations the current data point in a timeseries is from its average value over a specified period, helping traders identify extremes and potential mean reversion points. A high positive or negative score suggests the value is unusually far from its recent average.</p>\n<pre><code><span class=\"mtk6\">z_score</span>(m1, <span class=\"mtk7\">14</span>)\n</code></pre>\n<p>You can also save the result in a local variable for later use.</p>\n<pre><code>x1 = <span class=\"mtk6\">z_score</span>(m1, <span class=\"mtk7\">14</span>)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('std', ['data: Timeseries', 'm1'], ['period: Number', '20']),
        icon: 'stack',
        returns: 'Timeseries',
        documentation: "<p>The Moving Standard Deviation measures how spread out the last <code>period</code> values are around their average. A higher value means stronger volatility, a lower value means the timeseries is calmer.</p>\n<pre><code><span class=\"mtk6\">std</span>(m1, <span class=\"mtk7\">20</span>)\n</code></pre>\n<p>You can also save the result in a local variable for later use.</p>\n<pre><code>x1 = <span class=\"mtk6\">std</span>(m2, <span class=\"mtk7\">7</span>)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('pow', ['base: Number | Timeseries', 'm1'], ['power: Number', '10']),
        icon: 'stack',
        returns: 'Number | Timeseries',
        documentation: "<p>The Power (pow) function raises a number or each value in a timeseries to the given power. Commonly used to amplify small price changes or scale values exponentially for custom indicator calculations.</p>\n<pre><code><span class=\"mtk8\"># 100 raised to the power of 2 is 10,000</span>\n<span class=\"mtk6\">pow</span>(<span class=\"mtk7\">100</span>, <span class=\"mtk7\">2</span>)\n</code></pre>\n<p>Apply the power function to a timeseries to amplify its values.</p>\n<pre><code><span class=\"mtk8\"># Each data point raised to the power of 2</span>\n<span class=\"mtk6\">pow</span>(m1, <span class=\"mtk7\">2</span>)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('log', ['a: Number | Timeseries', 'm1'], ['base?: Number', '10']),
        icon: 'stack',
        returns: 'Number | Timeseries',
        documentation: "<p>The Logarithm (log) function calculates the logarithm of a number or each value in a timeseries to a specified base (natural logarithm if no base is given). Commonly used to normalize price data, measure proportional change, or compress large value ranges for smoother analysis.</p>\n<pre><code><span class=\"mtk8\"># The logarithm of 100 to the base 10 is 2</span>\n<span class=\"mtk6\">log</span>(<span class=\"mtk7\">100</span>, <span class=\"mtk7\">10</span>)\n</code></pre>\n<p>Apply the logarithm function to a timeseries to normalize its values.</p>\n<pre><code><span class=\"mtk8\"># Calculating the base-10 logarithm for every data point</span>\n<span class=\"mtk6\">log</span>(m1, <span class=\"mtk7\">10</span>)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('exp', ['a: Number | Timeseries', 'm1']),
        icon: 'stack',
        returns: 'Number | Timeseries',
        documentation: "<p>The Exponential (exp) function raises e to the power of a number or each value in a timeseries. Useful for reversing logarithmic scaling, modeling continuous growth, and calculating certain volatility or probability metrics in finance.</p>\n<pre><code>original_values = <span class=\"mtk6\">exp</span>(<span class=\"mtk6\">log</span>(m1))\n</code></pre>\n",
    },
    {
        ...FunctionSignature('absolute', ['a: Number | Timeseries', 'm1']),
        icon: 'stack',
        returns: 'Number | Timeseries',
        documentation: "<p>The Absolute function returns the non-negative value of a number or each value in a timeseries. Useful for calculating distances from zero, such as the magnitude of price changes or the size of deviations from a moving average.</p>\n<pre><code><span class=\"mtk8\"># Absolute value of -100 is 100</span>\n<span class=\"mtk6\">absolute</span>(-<span class=\"mtk7\">100</span>)\n</code></pre>\n<p>Create a timeseries of absolute values:</p>\n<pre><code><span class=\"mtk6\">absolute</span>(m1)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('max', ['a: Number | Timeseries', 'm1'], ['...values: Number | Timeseries', '0']),
        icon: 'stack',
        returns: 'Number',
        documentation: "<p>Returns the largest value among all provided numbers and timeseries values. The result is always a single number.</p>\n<pre><code><span class=\"mtk8\"># Highest value of m1</span>\n<span class=\"mtk6\">max</span>(m1)\n\n<span class=\"mtk8\"># Highest value across m1 and m2, but at least 0</span>\n<span class=\"mtk6\">max</span>(m1, m2, <span class=\"mtk7\">0</span>)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('min', ['a: Number | Timeseries', 'm1'], ['...values: Number | Timeseries', '0']),
        icon: 'stack',
        returns: 'Number',
        documentation: "<p>Returns the smallest value among all provided numbers and timeseries values. The result is always a single number.</p>\n<pre><code><span class=\"mtk8\"># Lowest value of m1</span>\n<span class=\"mtk6\">min</span>(m1)\n\n<span class=\"mtk8\"># Lowest value across m1 and m2, but at most 0</span>\n<span class=\"mtk6\">min</span>(m1, m2, <span class=\"mtk7\">0</span>)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('shift', ['data: Timeseries', 'm1'], ['period: Number', '1']),
        icon: 'stack',
        returns: 'Timeseries',
        documentation: "<p>The Shift function moves a timeseries forward or backward in time by a specified number of data points (the time step depends on the granularity of the timeseries), allowing you to compare current values with past or future data points.</p>\n<pre><code><span class=\"mtk8\"># Shifting a timeseries by 1 period to the right</span>\n<span class=\"mtk6\">shift</span>(m1, <span class=\"mtk7\">1</span>)\n</code></pre>\n<p>Shifting a daily closing price series by 1 day creates a lagged series, which is commonly used to calculate day-over-day price changes or to build custom momentum indicators. A negative period shifts to the left, so each point gets a future value.</p>\n<pre><code><span class=\"mtk8\"># E.g. m1 is a price timeseries with granularity of 1 day</span>\n<span class=\"mtk8\"># Shifting a timeseries by 1 day to the right</span>\nyesterday_price = <span class=\"mtk6\">shift</span>(m1, <span class=\"mtk7\">1</span>)\ndaily_change = m1 - yesterday_price\n</code></pre>\n",
    },
    {
        ...FunctionSignature('diff', ['data: Timeseries', 'm1'], ['period: Number', '1']),
        icon: 'stack',
        returns: 'Timeseries',
        documentation: "<p>The Difference (diff) function calculates the simple difference between the current value in a timeseries and the value <code>period</code> data points before it. A negative period compares with a future point instead. Data points without a counterpart are skipped.</p>\n<p>With a daily series, it subtracts the previous day&#39;s price from today&#39;s price, showing the day-over-day change.</p>\n<pre><code><span class=\"mtk8\"># E.g. m1 is a price timeseries with granularity of 1 day</span>\n<span class=\"mtk6\">diff</span>(m1, <span class=\"mtk7\">1</span>)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('percent_change', ['data: Timeseries', 'm1'], ['period: Number', '1']),
        icon: 'stack',
        returns: 'Timeseries',
        documentation: "<p>Calculates how much each value changed relative to the value <code>period</code> data points earlier, as a fraction (0.05 is +5%). The first <code>period</code> data points are skipped.</p>\n<pre><code><span class=\"mtk8\"># E.g. m1 is a daily price timeseries</span>\nweekly_return = <span class=\"mtk6\">percent_change</span>(m1, <span class=\"mtk7\">7</span>)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('cumprod', ['data: Timeseries', 'm1']),
        icon: 'stack',
        returns: 'Timeseries',
        documentation: "<p>The Cumulative Product (cumprod) function calculates the running product of all values in a timeseries, multiplying each new value by the previous product.</p>\n<pre><code><span class=\"mtk6\">cumprod</span>(m1)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('cumsum', ['data: Timeseries', 'm1']),
        icon: 'stack',
        returns: 'Timeseries',
        documentation: "<p>The Cumulative Sum (cumsum) function calculates the running total of all values in a timeseries, adding each new value to the previous sum.</p>\n<pre><code><span class=\"mtk6\">cumsum</span>(m1)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('rolmax', ['data: Timeseries', 'm1'], ['period?: Number', '14']),
        icon: 'stack',
        returns: 'Timeseries',
        documentation: "<p>Rolling maximum: the highest value over the last <code>period</code> data points. Without a period, it is the highest value seen so far.</p>\n<pre><code><span class=\"mtk6\">rolmax</span>(m1, <span class=\"mtk7\">14</span>)\n\n<span class=\"mtk8\"># Drawdown from the highest value so far</span>\nm1 / <span class=\"mtk6\">rolmax</span>(m1) - <span class=\"mtk7\">1</span>\n</code></pre>\n",
    },
    {
        ...FunctionSignature('rolmin', ['data: Timeseries', 'm1'], ['period?: Number', '14']),
        icon: 'stack',
        returns: 'Timeseries',
        documentation: "<p>Rolling minimum: the lowest value over the last <code>period</code> data points. Without a period, it is the lowest value seen so far.</p>\n<pre><code><span class=\"mtk6\">rolmin</span>(m1, <span class=\"mtk7\">14</span>)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('sum', ['data: Timeseries', 'm1'], ['period: Number', '7']),
        icon: 'stack',
        returns: 'Timeseries',
        documentation: "<p>Rolling sum: the total of the last <code>period</code> data points. Useful for accumulating volume or counts over time.</p>\n<pre><code><span class=\"mtk8\"># E.g. m1 is a daily volume timeseries</span>\nweekly_volume = <span class=\"mtk6\">sum</span>(m1, <span class=\"mtk7\">7</span>)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('product', ['data: Timeseries', 'm1'], ['period: Number', '7']),
        icon: 'stack',
        returns: 'Timeseries',
        documentation: "<p>Rolling product: all values of the last <code>period</code> data points multiplied together. Commonly used to compound returns.</p>\n<pre><code><span class=\"mtk8\"># Compounded return over the last 30 data points</span>\n<span class=\"mtk6\">product</span>(<span class=\"mtk7\">1</span> + <span class=\"mtk6\">percent_change</span>(m1, <span class=\"mtk7\">1</span>), <span class=\"mtk7\">30</span>) - <span class=\"mtk7\">1</span>\n</code></pre>\n",
    },
    {
        ...FunctionSignature('count', ['condition: Timeseries', 'm1 > 0'], ['period: Number', '7']),
        icon: 'stack',
        returns: 'Timeseries',
        documentation: "<p>Counts how many of the last <code>period</code> data points satisfy a condition. Any non-zero value counts as satisfied.</p>\n<pre><code><span class=\"mtk8\"># Number of days with positive returns over the last week</span>\n<span class=\"mtk6\">count</span>(<span class=\"mtk6\">percent_change</span>(m1, <span class=\"mtk7\">1</span>) &gt; <span class=\"mtk7\">0</span>, <span class=\"mtk7\">7</span>)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('median', ['data: Timeseries', 'm1'], ['period: Number', '14']),
        icon: 'stack',
        returns: 'Timeseries',
        documentation: "<p>Rolling median: the middle value of the last <code>period</code> data points. Unlike a moving average, it is barely affected by single outliers or spikes.</p>\n<pre><code><span class=\"mtk6\">median</span>(m1, <span class=\"mtk7\">14</span>)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('cummedian', ['data: Timeseries', 'm1']),
        icon: 'stack',
        returns: 'Timeseries',
        documentation: "<p>Cumulative median: the middle value of all data points from the start of the timeseries up to each point.</p>\n<pre><code><span class=\"mtk6\">cummedian</span>(m1)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('cumstd', ['data: Timeseries', 'm1']),
        icon: 'stack',
        returns: 'Timeseries',
        documentation: "<p>Cumulative standard deviation: how spread out all data points are around their average, from the start of the timeseries up to each point. It depends on the selected date range and changes less as more data accumulates, so for tracking volatility prefer <code>std(m1, period)</code>.</p>\n<pre><code><span class=\"mtk6\">cumstd</span>(m1)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('corr', ['a: Timeseries', 'm1'], ['b: Timeseries', 'm2'], ['period: Number', '30']),
        icon: 'stack',
        returns: 'Timeseries',
        documentation: "<p>Rolling Pearson correlation between two timeseries over the last <code>period</code> data points, from -1 to 1. Values near 1 mean they move together, near -1 mean they move in opposite directions, and near 0 mean no linear relation. Only data points with matching timestamps are compared.</p>\n<pre><code><span class=\"mtk8\"># E.g. m1 is BTC price and m2 is ETH price</span>\n<span class=\"mtk6\">corr</span>(m1, m2, <span class=\"mtk7\">30</span>)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('rank', ['data: Timeseries', 'm1']),
        icon: 'stack',
        returns: 'Timeseries',
        documentation: "<p>Replaces each value with its rank between 0 and 1: the smallest value becomes 0, the largest becomes 1, and the rest are spaced evenly by order. Only the ordering matters, not the size of the gaps between values.</p>\n<pre><code><span class=\"mtk6\">rank</span>(m1)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('scale', ['data: Timeseries', 'm1']),
        icon: 'stack',
        returns: 'Timeseries',
        documentation: "<p>Rescales values to the range from -1 to 1: the minimum becomes -1, the maximum becomes 1, and relative distances between values are preserved. Useful for comparing metrics with very different magnitudes on one chart.</p>\n<pre><code><span class=\"mtk6\">scale</span>(m1) - <span class=\"mtk6\">scale</span>(m2)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('api_metric', ['api_metric: String', '"price_usd"'], ['selector: Selector', '{slug: "bitcoin"}']),
        icon: 'asset-small',
        returns: 'Timeseries',
        documentation: "<p>Fetches a timeseries metric (e.g., price, volume) for a given cryptocurrency (e.g., Bitcoin) from the Sanbase API.</p>\n<pre><code><span class=\"mtk6\">api_metric</span>(<span class=\"mtk20\">&quot;price_usd&quot;</span>, {slug: <span class=\"mtk20\">&quot;bitcoin&quot;</span>})\n</code></pre>\n<p>You can also save the result in a local variable for later use.</p>\n<pre><code>x1 = <span class=\"mtk6\">api_metric</span>(<span class=\"mtk20\">&quot;price_usd&quot;</span>, {slug: <span class=\"mtk20\">&quot;bitcoin&quot;</span>})\n</code></pre>\n",
    },
    {
        ...FunctionSignature('selector_from', ['chart_metric: Timeseries', 'm1']),
        icon: 'alert',
        returns: 'Selector',
        documentation: "<p>Extracts the selector (e.g., <code>{slug: &quot;bitcoin&quot;}</code>) from an existing chart metric. Useful for reusing the dynamic selector in other functions.</p>\n<pre><code><span class=\"mtk6\">selector_from</span>(m1)\n</code></pre>\n<p>You can also save the result in a local variable for later use.</p>\n<pre><code>m1_selector = <span class=\"mtk6\">selector_from</span>(m1)\nx1 = <span class=\"mtk6\">api_metric</span>(<span class=\"mtk20\">&quot;price_usd&quot;</span>, m1_selector)\n</code></pre>\n",
    },
    {
        ...FunctionSignature('if', ['condition: Number | Timeseries', 'm1 > m2'], ['if_true: Number | Timeseries', '1'], ['if_false: Number | Timeseries', '-1']),
        icon: 'stack',
        returns: 'Number | Timeseries',
        documentation: "<p>Picks <code>if_true</code> for each data point where the condition is satisfied (any non-zero value) and <code>if_false</code> otherwise.</p>\n<pre><code><span class=\"mtk8\"># ==, !=, &lt;, &lt;=, &gt;, &gt;=</span>\n<span class=\"mtk6\">if</span>(m1 &gt; m2, <span class=\"mtk7\">1</span>, <span class=\"mtk7\">0</span>)\n</code></pre>\n",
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
];
