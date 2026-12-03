import { describe, expect, test } from 'vitest';
import { SanFormulas, Timeseries } from './index.js';
const range = (length) => Array.from({ length }, (_, i) => i + 1);
const m1 = new Timeseries([4, 7, 2, 9, 5, 1, 8, 3, 6, 10, 2, 7, 4, 11, 5], range(15));
const m2 = new Timeseries([3, -2, 12, 0, 6, -5, 9, 1, 8, 2], range(10));
const evaluate = (expr) => SanFormulas.evaluate(expr, { m1, m2 });
const values = (expr) => evaluate(expr).values;
describe('diff / shift (pandas semantics)', () => {
    test('diff with positive period subtracts the previous point', () => {
        const result = evaluate('diff(m2, 1)');
        expect(result.values).toEqual([-5, 14, -12, 6, -11, 14, -8, 7, -6]);
        expect(result.timestamps).toEqual(range(10).slice(1));
    });
    test('diff with negative period subtracts the next point', () => {
        const result = evaluate('diff(m2, -1)');
        expect(result.values).toEqual([5, -14, 12, -6, 11, -14, 8, -7, 6]);
        expect(result.timestamps).toEqual(range(9));
    });
    test('shift with positive period lags values', () => {
        expect(evaluate('shift(m2, 1)').timestamps).toEqual(range(11).slice(1));
    });
});
describe('max / min', () => {
    test('reduce numbers and timeseries values into a number', () => {
        expect(evaluate('max(m1)')).toBe(11);
        expect(evaluate('max(m1, m2, 0)')).toBe(12);
        expect(evaluate('max(3, 7)')).toBe(7);
        expect(evaluate('min(m1)')).toBe(1);
        expect(evaluate('min(m1, m2)')).toBe(-5);
    });
});
describe('if', () => {
    test('number condition returns a whole branch', () => {
        expect(evaluate('if(1, m1, m2)')).toBe(m1);
        expect(evaluate('if(0, m1, m2)')).toBe(m2);
        expect(evaluate('if(0, 2, 3)')).toBe(3);
    });
    test('timeseries condition picks a branch per data point', () => {
        expect(values('if(m2 > 0, 1, -1)')).toEqual([1, -1, 1, -1, 1, -1, 1, 1, 1, 1]);
    });
});
describe('rolling window', () => {
    test('rolmax', () => {
        expect(values('rolmax(m1, 3)')).toEqual([4, 7, 7, 9, 9, 9, 8, 8, 8, 10, 10, 10, 7, 11, 11]);
        expect(values('rolmax(m1)')).toEqual([4, 7, 7, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 11, 11]);
    });
    test('rolmin', () => {
        expect(values('rolmin(m1, 3)')).toEqual([4, 4, 2, 2, 2, 1, 1, 1, 3, 3, 2, 2, 2, 4, 4]);
        expect(values('rolmin(m1)')).toEqual([4, 4, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]);
    });
    test('sum', () => {
        expect(values('sum(m1, 3)')).toEqual([
            4, 11, 13, 18, 16, 15, 14, 12, 17, 19, 18, 19, 13, 22, 20,
        ]);
        expect(() => evaluate('sum(m1)')).toThrow();
    });
    test.each(['rolmax(m1, 1)', 'rolmin(m1, 0)', 'sum(m1, -3)', 'product(m1, 1.9)'])('invalid period throws: %s', (expr) => expect(() => evaluate(expr)).toThrow('Period must be at least 2'));
    test('fractional period is floored', () => {
        expect(values('sum(m1, 3.7)')).toEqual(values('sum(m1, 3)'));
        expect(values('rolmax(m1, 2.5)')).toEqual(values('rolmax(m1, 2)'));
    });
    test('period longer than timeseries covers all previous values', () => {
        expect(values('sum(m2, 20)')).toEqual([3, 1, 13, 13, 19, 14, 23, 24, 32, 34]);
    });
    test('product', () => {
        expect(values('product(m1, 3)')).toEqual([
            4, 28, 56, 126, 90, 45, 40, 24, 144, 180, 120, 140, 56, 308, 220,
        ]);
        expect(() => evaluate('product(m1)')).toThrow();
    });
    test('count', () => {
        expect(values('count(m2 > 0, 3)')).toEqual([1, 1, 2, 1, 2, 1, 2, 2, 3, 3]);
        expect(() => evaluate('count(m2 > 0)')).toThrow();
    });
    test('keeps timestamps', () => {
        expect(evaluate('sum(m1, 3)').timestamps).toEqual(m1.timestamps);
    });
});
describe('median', () => {
    test('rolling median with odd and even periods', () => {
        expect(values('median(m1, 3)')).toEqual([4, 5.5, 4, 7, 5, 5, 5, 3, 6, 6, 6, 7, 4, 7, 5]);
        expect(values('median(m1, 4)')).toEqual([
            4, 5.5, 4, 5.5, 6, 3.5, 6.5, 4, 4.5, 7, 4.5, 6.5, 5.5, 5.5, 6,
        ]);
        expect(() => evaluate('median(m1)')).toThrow();
        expect(() => evaluate('median(m1, 1)')).toThrow('Period must be at least 2');
    });
    test('cummedian', () => {
        expect(values('cummedian(m1)')).toEqual([
            4, 5.5, 4, 5.5, 5, 4.5, 5, 4.5, 5, 5.5, 5, 5.5, 5, 5.5, 5,
        ]);
    });
    test('cumstd', () => {
        const result = values('cumstd(m1)');
        const expected = m1.values.map((_, i) => {
            const window = m1.values.slice(0, i + 1);
            const mean = window.reduce((a, b) => a + b, 0) / window.length;
            return Math.sqrt(window.reduce((a, b) => a + (b - mean) ** 2, 0) / window.length);
        });
        result.forEach((value, i) => expect(value).toBeCloseTo(expected[i], 10));
    });
});
describe('corr', () => {
    test('rolling correlation on aligned timestamps, first point skipped', () => {
        const result = evaluate('corr(m1, m2, 3)');
        const expected = [
            -1, -0.9614837638945514, -0.9157242946978208, -0.996615895540124, 0.4539206495016018,
            0.9721925470464077, 0.9871839871737306, 0.9571859726038533, 0.05014122105639004,
        ];
        expect(result.values).toHaveLength(expected.length);
        expected.forEach((value, i) => expect(result.values[i]).toBeCloseTo(value));
        expect(result.timestamps).toEqual(range(10).slice(1));
    });
    test('series with itself is fully correlated', () => {
        values('corr(m1, m1, 5)').forEach((value) => expect(value).toBeCloseTo(1));
    });
    test('constant window gives 0', () => {
        const x = new Timeseries([2, 2, 2], [1, 2, 3]);
        expect(SanFormulas.evaluate('corr(x, m1, 3)', { x, m1 }).values).toEqual([0, 0]);
    });
});
describe('rank', () => {
    test('percentile of each value, ties share a rank', () => {
        const smallerCounts = [4, 9, 1, 12, 6, 0, 11, 3, 8, 13, 1, 9, 4, 14, 6];
        expect(values('rank(m1)')).toEqual(smallerCounts.map((count) => count / 14));
        expect(evaluate('rank(m1)').timestamps).toEqual(m1.timestamps);
    });
    test('single value ranks as 0', () => {
        expect(SanFormulas.evaluate('rank(x)', { x: new Timeseries([5], [1]) }).values).toEqual([0]);
    });
});
describe('scale', () => {
    test('min-max normalization to [-1, 1]', () => {
        const result = values('scale(m2)');
        const expected = [-1, -11, 17, -7, 5, -17, 11, -5, 9, -3].map((value) => value / 17);
        expect(result).toHaveLength(expected.length);
        expected.forEach((value, i) => expect(result[i]).toBeCloseTo(value));
    });
    test('constant timeseries scales to 0', () => {
        expect(SanFormulas.evaluate('scale(x)', { x: new Timeseries([3, 3], [1, 2]) }).values).toEqual([
            0, 0,
        ]);
    });
});
describe('percent_change', () => {
    test('relative change, first period points skipped', () => {
        const result = evaluate('percent_change(m1, 2)');
        const expected = [-0.5, 2 / 7, 1.5, -8 / 9, 0.6, 2, -0.25, 7 / 3, -2 / 3, -0.3, 1, 4 / 7, 0.25];
        expect(result.values).toHaveLength(expected.length);
        expected.forEach((value, i) => expect(result.values[i]).toBeCloseTo(value));
        expect(result.timestamps).toEqual(range(15).slice(2));
    });
    test('period below 1 throws', () => {
        expect(() => evaluate('percent_change(m1, 0)')).toThrow('`1` or larger');
    });
});
