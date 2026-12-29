# MoneyMap India

A beginner-friendly finance website with calculators for monthly balance, EMI, and home loan prepayment.

## Pages

- `index.html` — homepage
- `monthly-balance.html` — monthly income, expenses, and EMI balance
- `emi-calculator.html` — estimated monthly loan EMI
- `prepayment-calculator.html` — estimated time and interest saved with extra monthly payments

## Project folders

- `css/` — shared website styles
- `js/` — calculator behavior
- `tests/` — independent Python reference tests for the calculations

## Open the website

Open `index.html` in a browser. The site uses plain HTML, CSS, and JavaScript and needs no build step.

## Run the calculation reference tests

From the project folder, run:

```text
py -m unittest discover -s tests -v