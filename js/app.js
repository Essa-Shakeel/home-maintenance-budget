// UI wiring for Home Maintenance Budget.
import { $, money, readForm, onInput, rowEditor, kpis, table, ready } from './ui.js';
import { barChart } from './chart.js';
import { plan } from './calc.js';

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

const editor = rowEditor($('#parts'), {
  columns: [
    { key: 'name', label: 'Part', type: 'text', placeholder: 'e.g. Roof' },
    { key: 'life', label: 'Lifespan (years)', type: 'number', min: 1 },
    { key: 'cost', label: 'Cost today ($)', type: 'number', min: 0 },
    { key: 'age', label: 'Age now (years)', type: 'number', min: 0 },
  ],
  rows: DEFAULTS,
  blank: { name: '', life: 10, cost: 0, age: 0 },
  addLabel: '+ Add part',
  onChange: () => render(),
});

function render() {
  const r = plan({ ...readForm($('#inputs')), components: editor.get() });
  const now = new Date().getFullYear();

  kpis($('#kpis'), [
    { label: 'Set aside per month', value: money(r.monthly), tone: 'main' },
    { label: 'Set aside per year', value: money(r.annual) },
    { label: '1% rule per month', value: money(r.rule1Monthly) },
    { label: '2% rule per month', value: money(r.rule2Monthly) },
    { label: 'Replacements in 20 years', value: money(r.total, 0) },
  ]);

  const against = r.monthly <= r.rule1Monthly ? 'below the 1% rule'
    : r.monthly <= r.rule2Monthly ? 'between the 1% and 2% rules' : 'above the 2% rule';
  $('#verdict').textContent = `Setting aside ${money(r.monthly)} a month is ${against}. `
    + `Replacements over the next 20 years total ${money(r.total, 0)} in future dollars.`;

  barChart($('#chart'), {
    labels: r.byYear.map((y) => String(now + y.year)),
    series: [{ name: 'Replacement cost', data: r.byYear.map((y) => y.cost) }],
    y: (v) => money(v, 0),
  });

  table($('#table'), ['Part', 'Lifespan', 'Next replacement', 'Cost then', 'Set aside per year'],
    r.items.map((i) => [i.name, `${i.life} years`, String(now + i.first), money(i.nextCost), money(i.annual)]),
    { num: [3, 4] });
}

onInput($('#inputs'), render);
render(); ready();
