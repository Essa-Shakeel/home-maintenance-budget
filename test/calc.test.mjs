import { test } from 'node:test';
import assert from 'node:assert/strict';
import { plan } from '../js/calc.js';

const near = (a, b, tol = 0.01) => assert.ok(Math.abs(a - b) <= tol, `expected ${b}, got ${a}`);

const DEFAULTS = [
  { name: 'Roof', life: 25, cost: 12000, age: 11 },
  { name: 'Furnace', life: 18, cost: 5500, age: 9 },
  { name: 'AC', life: 15, cost: 5000, age: 6 },
  { name: 'Water heater', life: 12, cost: 1800, age: 5 },
  { name: 'Windows', life: 30, cost: 15000, age: 14 },
  { name: 'Appliances', life: 12, cost: 6000, age: 7 },
  { name: 'Exterior paint', life: 8, cost: 5000, age: 4 },
  { name: 'Flooring', life: 20, cost: 10000, age: 13 },
];

test('a $12,000 roof that lasts 25 years sets aside $480 a year', () => {
  near(plan({ components: [{ name: 'Roof', life: 25, cost: 12000, age: 0 }] }).annual, 480);
});

test('default list: $3,393.89 a year, $282.82 a month', () => {
  // 480 + 305.56 (furnace) + 333.33 (AC) + 150 + 500 + 500 + 625 + 500 = 3,393.89 a year.
  const r = plan({ components: DEFAULTS, inflation: 3 });
  near(r.annual, 3393.89, 0.005);
  near(r.monthly, 282.82, 0.005);
});

test('furnace 10 years old with an 18-year life is replaced in year 8 at $6,967.24 with 3% inflation', () => {
  // Replaced after 18 - 10 = 8 years: 5,500 x 1.03^8 = 5,500 x 1.26677 = 6,967.24.
  const f = plan({ inflation: 3, components: [{ name: 'Furnace', life: 18, cost: 5500, age: 10 }] }).items[0];
  assert.equal(f.first, 8);
  near(f.nextCost, 6967.24);
});

test('a water heater 5 years old with a 12-year life is replaced in years 7 and 19 only', () => {
  // 12 - 5 = 7. Then 7 + 12 = 19. Year 31 is past the 20-year horizon.
  const w = plan({ components: [{ name: 'Water heater', life: 12, cost: 1800, age: 5 }] }).items[0];
  assert.deepEqual(w.replacements.map((r) => r.year), [7, 19]);
});

test('a part already past its life is due next year, inflated one year', () => {
  // AC 15 years old on a 15-year life: 5,000 x 1.03 = 5,150 in year 1.
  const r = plan({ inflation: 3, components: [{ name: 'AC', life: 15, cost: 5000, age: 15 }] });
  assert.equal(r.items[0].first, 1);
  near(r.byYear[0].cost, 5150);
});

test('1% and 2% rules on a $480,000 home: $400 and $800 a month', () => {
  const r = plan({ homeValue: 480000, components: [] });
  near(r.rule1Monthly, 400);
  near(r.rule2Monthly, 800);
});

test('no components gives zeros, and a zero lifespan never divides by zero', () => {
  const empty = plan({});
  assert.equal(empty.annual, 0);
  assert.equal(empty.monthly, 0);
  assert.equal(empty.byYear.length, 20);
  assert.equal(empty.total, 0);
  near(plan({ components: [{ name: 'Odd', life: 0, cost: 1000, age: 0 }] }).annual, 1000);
});
