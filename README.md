# Home Maintenance Budget

A 20-year replacement timeline for roof, furnace and more, plus the monthly amount to set aside.

**Live demo: [essa-shakeel.github.io/home-maintenance-budget/](https://essa-shakeel.github.io/home-maintenance-budget/)**

[![Home Maintenance Budget screenshot](assets/preview.png)](https://essa-shakeel.github.io/home-maintenance-budget/)

[![tests](https://github.com/Essa-Shakeel/home-maintenance-budget/actions/workflows/test.yml/badge.svg)](https://github.com/Essa-Shakeel/home-maintenance-budget/actions/workflows/test.yml) ![license: MIT](https://img.shields.io/badge/license-MIT-blue) ![dependencies: 0](https://img.shields.io/badge/dependencies-0-brightgreen)

Tool #31 of **[Finance 100](https://github.com/Essa-Shakeel/finance-100)**: 100 free, open-source money tools by [Essa Shakeel](https://www.essashakeel.com). Category: Housing & Real Estate.

## Features

- Replacement timeline for roof, furnace, AC, water heater, windows, appliances, paint and flooring
- Editable lifespans, costs and current ages for each part
- Replacement costs inflated to the year they fall due, over 20 years
- Yearly and monthly set-aside as a sinking fund
- Set-aside compared with the 1% and 2% of home value rules

## How it works

Each part is replaced every `lifespan` years, the first time in `lifespan - age` years. Future cost is `cost x (1 + inflation)^year`. The yearly set-aside is `sum(cost / lifespan)` in today's dollars, and the monthly amount is that divided by 12.

The full method, assumptions and limits are on the page under **How it works**.

## Run it locally

No build step and no dependencies. It is plain HTML, CSS and JavaScript modules.

```bash
git clone https://github.com/Essa-Shakeel/home-maintenance-budget.git
cd home-maintenance-budget
npx serve .            # or: python -m http.server 8000
```

Then open the URL it prints. Browsers block JavaScript modules on `file://`, so you need a local server rather than double-clicking `index.html`.

## Tests

```bash
node --test "test/*.test.mjs"
```

All the math lives in `js/calc.js` as pure functions with unit tests in `test/`. `js/app.js` connects them to the page, and GitHub Actions runs the tests on every push.

```
index.html        page and inputs
js/calc.js        the finance math (pure, tested)
js/app.js         UI wiring
js/fin.js         shared finance helpers (PMT, NPV, IRR, ...)
js/ui.js          formatting, forms, CSV, local storage
js/chart.js       tiny canvas charts, no libraries
test/             node:test unit tests
```

## Privacy

Everything runs in your browser. No accounts, no tracking, no server: nothing you type leaves your device.

## Disclaimer

This is an educational tool, not financial, tax, legal or investment advice. Check the results against official sources or a qualified professional before you make decisions. Government rates and limits change. They are editable in the tool, so verify them for the current year.

## Contributing

Issues and pull requests are welcome. Keep the zero-dependency approach and add a test for any change to `js/calc.js`.

## License

[MIT](LICENSE) © 2026 [Essa Shakeel](https://www.essashakeel.com)
