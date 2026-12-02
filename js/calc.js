// Home maintenance sinking fund and replacement timeline. No DOM: unit-tested in Node.
import { sum } from './fin.js';

const pos = (x) => Math.max(0, Number(x) || 0);

/**
 * components: [{name, life (years), cost (today's dollars), age (years now)}]. inflation in percent.
 * A part that is already past its life is due next year. Each replacement repeats every lifespan
 * and is inflated to the year it happens. The set-aside uses today's costs: sum(cost / life).
 */
export function plan({ homeValue = 0, inflation = 0, components = [], horizon = 20 } = {}) {
  const infl = pos(inflation) / 100;
  const items = components.map((c) => {
    const life = Math.max(1, Math.round(pos(c.life)));
    const cost = pos(c.cost);
    const age = pos(c.age);
    const first = Math.max(1, life - age);
    const replacements = [];
    for (let t = first; t <= horizon; t += life) {
      replacements.push({ year: t, name: (c.name || '').trim() || 'Unnamed', cost: cost * (1 + infl) ** t });
    }
    return {
      name: (c.name || '').trim() || 'Unnamed',
      life,
      cost,
      annual: cost / life,
      first,
      nextCost: cost * (1 + infl) ** first,
      replacements,
    };
  });

  const annual = sum(items.map((i) => i.annual));
  const byYear = Array.from({ length: horizon }, (_, k) => ({ year: k + 1, cost: 0 }));
  for (const it of items) for (const r of it.replacements) byYear[r.year - 1].cost += r.cost;
  const value = pos(homeValue);

  return {
    annual,
    monthly: annual / 12,
    rule1Monthly: (value * 0.01) / 12,
    rule2Monthly: (value * 0.02) / 12,
    total: sum(byYear.map((y) => y.cost)),
    byYear,
    items,
  };
}
