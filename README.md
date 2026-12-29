# MoneyMap India

A beginner-friendly finance website with calculators and a spend analyzer for tracking expenses against a monthly budget.

## Pages

- `index.html` — homepage
- `monthly-balance.html` — monthly income, expenses, and EMI balance
- `emi-calculator.html` — estimated monthly loan EMI
- `prepayment-calculator.html` — estimated time and interest saved with extra monthly payments
- `savings-goal.html` — estimated time to reach a savings target
- `spend-analyzer.html` — tracks expenses by category, compares monthly budgets, reviews past months, and exports expense records as CSV
- `about.html` — information about the calculators and their estimates

## Project folders

- `css/` — shared website styles
- `js/` — calculator behavior
- `tests/` — independent Python reference tests for the calculations

## Open the website

Open `index.html` in a browser. The site uses plain HTML, CSS, and JavaScript and needs no build step.

Spend Analyzer data is saved in this browser on this device; it is not stored in GitHub.

Use Download CSV to save a separate copy of expense records.

## Run the calculation reference tests

From the project folder, run:

```text
py -m unittest discover -s tests -v