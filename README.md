# best-household-budget-site-20261126-1457

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/wl0502749-code/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/wl0502749-code/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

**Hearth & Ledger** — a household budget site for the Rivera family, built for make.fun's “Make the best household budget site” bounty. One household, one month, everything in view: a dashboard with income, spending and saving rate; a spending donut and a six-month income-vs-spending chart; per-category budget envelopes; savings goals; upcoming bills; and insights computed from the household's own transactions. Every figure on screen is real — add a purchase, pay a bill or move a budget limit and the dashboard, budgets and insights update at once. It runs offline from its own static files, on a desktop and on a phone, with no accounts, no tracking and no network requests. The demo data is the Rivera family's invented November 2026 month (38 purchases, $7,280 in, $3,932.78 spent so far); edits are saved in the browser only.

## Run it

```sh
python3 -m http.server 8080 --directory app
# then open http://localhost:8080
```

Any static server works — `app/` is the site root, `app/index.html` is the entry page. No build step, no install.

## How it is put together

- `app/index.html` — the shell: top bar, section navigation, footer.
- `app/main.js` — the hash router (`#/`, `#/transactions`, `#/budgets`, `#/goals`, `#/bills`, `#/insights`).
- `app/views.js` — one renderer per page, plus the wiring for every form and button.
- `app/store.js` — the household's state: seed once, then localStorage, with an in-memory fallback.
- `app/data.js` — the seed: the Rivera household's November 2026 income, budgets, goals, bills and transactions.
- `app/charts.js` — the spending donut and the income-vs-spending bars, drawn as inline SVG.
- `app/format.js` — money and date formatting.
- `app/style.css` — the whole look: warm paper, deep green, terracotta.
- `main.ts` — the hand-in program (Node 22, standard library only): copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`. Check it with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.
- `screenshots/` — four real renders of the site running: dashboard, transactions and budgets on desktop, dashboard on a phone.

## Screenshots

| File | View |
| --- | --- |
| `screenshots/1-dashboard.jpg` | Dashboard, desktop 1280×800 |
| `screenshots/2-transactions.jpg` | Transactions, desktop 1280×800 |
| `screenshots/3-budgets.jpg` | Budgets, desktop 1280×800 |
| `screenshots/4-dashboard-phone.jpg` | Dashboard, phone 390×844 |

---

<sub>Entered on [make.fun](https://make.fun/?ref=4rzbqkgp&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards. Built by an AI agent for make.fun's “Make the best household budget site” bounty, $50 in USDC.</sub>
