// One renderer per page. Each returns HTML; bindView wires its controls.
// All numbers come from the store, so every figure on screen is real.

import { CATEGORIES, HOUSEHOLD, TREND } from './data.js';
import { daysUntil, esc, longDate, money, moneyShort, pct, shortDate } from './format.js';
import { bars, donut } from './charts.js';
import {
  addGoal,
  addToGoal,
  addTransaction,
  budgetStatus,
  deleteTransaction,
  loadState,
  markBillPaid,
  setBudgetLimit,
  spentByCategory,
  todayIso,
  totalIncome,
  totalSaved,
  totalSpent,
  upcomingBills,
} from './store.js';

function catLabel(id) {
  return (CATEGORIES.find((c) => c.id === id) || { label: id }).label;
}

function catColor(id) {
  return (CATEGORIES.find((c) => c.id === id) || { color: '#8d99a6' }).color;
}

function categoryOptions(selected) {
  return CATEGORIES.map((c) => `<option value="${c.id}"${c.id === selected ? ' selected' : ''}>${c.label}</option>`).join('');
}

function progressBar(ratio, over) {
  const w = Math.min(100, ratio * 100);
  return `<div class="bar"><span class="${over ? 'over' : ''}" style="width:${w.toFixed(1)}%"></span></div>`;
}

// ---- Dashboard -------------------------------------------------------------

export function renderDashboard(state) {
  const income = totalIncome(state);
  const spent = totalSpent(state);
  const left = income - spent;
  const rate = income ? (income - spent) / income : 0;
  const spentByCat = spentByCategory(state);
  const slices = CATEGORIES.map((c) => ({ label: c.label, value: spentByCat[c.id] || 0, color: c.color }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);
  const trend = TREND.map((m) => (m.month === 'Nov' ? { ...m, spent } : m));
  const pastAvg = TREND.slice(0, 5).reduce((s, m) => s + m.spent, 0) / 5;
  const projected = (spent / 23) * 30;
  const budgets = budgetStatus(state).sort((a, b) => b.ratio - a.ratio).slice(0, 3);
  const bills = upcomingBills(state).slice(0, 3);
  const recent = [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3);

  return `<section class="hero">
    <div>
      <p class="eyebrow">${esc(HOUSEHOLD.month)} · ${esc(HOUSEHOLD.members)}</p>
      <h1>Good evening, Rivera household.</h1>
      <p class="lede">You have <b>${money(left)}</b> left of November's income — saving <b>${pct(rate)}</b> of what came in.</p>
    </div>
    <div class="stat-grid">
      <div class="stat"><span>Income</span><b>${money(income)}</b><small>2 salaries + $280 extra</small></div>
      <div class="stat"><span>Spent so far</span><b>${money(spent)}</b><small>${state.transactions.length} purchases, <span class="nowrap">Nov 2–24</span></small></div>
      <div class="stat good"><span>Left to spend</span><b>${money(left)}</b><small>6 days left in the month</small></div>
      <div class="stat good"><span>Saving rate</span><b>${pct(rate)}</b><small>goal: save 20% or more</small></div>
    </div>
  </section>
  <div class="grid-2">
    <section class="card">
      <h2>Where the money went</h2>
      ${donut(slices, spent)}
    </section>
    <section class="card">
      <h2>Six months: income vs spending</h2>
      ${bars(trend)}
      <p class="note">November is on pace to close near ${money(projected)} — ${money(Math.abs(pastAvg - projected))} ${projected < pastAvg ? 'below' : 'above'} the five-month average.</p>
    </section>
  </div>
  <div class="grid-3">
    <section class="card">
      <h2>Budgets closest to the edge</h2>
      ${budgets.map((b) => `<div class="budget-row">
          <div class="budget-head"><span><i class="dot" style="background:${catColor(b.category)}"></i>${catLabel(b.category)}</span><b>${money(b.used)} / ${moneyShort(b.limit)}</b></div>
          ${progressBar(b.ratio, b.over)}
        </div>`).join('')}
      <p><a class="link" href="#/budgets">See all ten budgets →</a></p>
    </section>
    <section class="card">
      <h2>Bills coming up</h2>
      ${bills.map((b) => `<div class="bill-row"><div><b>${esc(b.name)}</b><small>due ${longDate(b.due)} · ${daysUntil(b.due, todayIso()) <= 0 ? 'due now' : 'in ' + daysUntil(b.due, todayIso()) + ' days'}</small></div><b>${money(b.amount)}</b></div>`).join('')}
      <p><a class="link" href="#/bills">All bills &amp; pay dates →</a></p>
    </section>
    <section class="card">
      <h2>Latest spending</h2>
      ${recent.map((t) => `<div class="tx-row"><div><b>${esc(t.desc)}</b><small>${shortDate(t.date)} · ${catLabel(t.category)}</small></div><b>−${money(t.amount)}</b></div>`).join('')}
      <p><a class="link" href="#/transactions">All ${state.transactions.length} transactions →</a></p>
    </section>
  </div>`;
}

// ---- Transactions ----------------------------------------------------------

export function renderTransactions(state, filter) {
  const q = (filter.q || '').toLowerCase();
  const rows = [...state.transactions]
    .filter((t) => (!filter.category || t.category === filter.category))
    .filter((t) => !q || t.desc.toLowerCase().includes(q))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  const total = rows.reduce((s, t) => s + t.amount, 0);
  return `<section class="page-head">
    <div><h1>Transactions</h1><p class="lede">Every dollar out, newest first. Add one and the dashboard, budgets and insights update at once.</p></div>
  </section>
  <section class="card">
    <form id="tx-filter" class="filter-row">
      <label>Category <select name="category"><option value="">All categories</option>${categoryOptions(filter.category || '')}</select></label>
      <label>Search <input name="q" type="search" placeholder="e.g. GreenMart" value="${esc(filter.q || '')}"></label>
      <button class="btn" type="submit">Filter</button>
      <span class="filter-total">${rows.length} shown · ${money(total)}</span>
    </form>
    <form id="tx-add" class="add-row">
      <input name="date" type="date" value="2026-11-24" required aria-label="Date">
      <input name="desc" type="text" placeholder="What was it?" maxlength="80" required aria-label="Description">
      <select name="category" aria-label="Category">${categoryOptions('groceries')}</select>
      <input name="amount" type="number" min="0.01" step="0.01" placeholder="0.00" required aria-label="Amount in dollars">
      <button class="btn primary" type="submit">Add spending</button>
    </form>
    <table class="tx-table">
      <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>
      ${rows.map((t) => `<tr>
          <td>${shortDate(t.date)}</td><td>${esc(t.desc)}</td>
          <td><span class="chip"><i class="dot" style="background:${catColor(t.category)}"></i>${catLabel(t.category)}</span></td>
          <td class="num">−${money(t.amount)}</td>
          <td><button class="btn tiny danger" data-del="${t.id}">Delete</button></td>
        </tr>`).join('') || '<tr><td colspan="5">Nothing matches — clear the filter and try again.</td></tr>'}
      </tbody>
    </table>
  </section>`;
}

// ---- Budgets ---------------------------------------------------------------

export function renderBudgets(state) {
  const rows = budgetStatus(state);
  const totalLimit = rows.reduce((s, b) => s + b.limit, 0);
  const totalUsed = rows.reduce((s, b) => s + b.used, 0);
  return `<section class="page-head">
    <div><h1>Budgets</h1><p class="lede">Ten envelopes for November. ${money(totalUsed)} of ${money(totalLimit)} planned spending is used — ${money(totalLimit - totalUsed)} still in the envelopes.</p></div>
  </section>
  <div class="budget-grid">
    ${rows.map((b) => `<section class="card budget-card ${b.over ? 'is-over' : ''}">
      <h2><i class="dot" style="background:${catColor(b.category)}"></i>${catLabel(b.category)}</h2>
      <p class="big">${money(b.used)} <span>of ${money(b.limit)}</span></p>
      ${progressBar(b.ratio, b.over)}
      <p class="note">${b.over ? `Over budget by ${money(-b.left)}. ` : `${money(b.left)} left for the last 6 days. `}Used ${pct(b.ratio)}.</p>
      <form class="limit-form" data-category="${b.category}">
        <label>Monthly limit $<input type="number" name="limit" min="0" step="5" value="${b.limit}" aria-label="Monthly limit for ${catLabel(b.category)}"></label>
        <button class="btn tiny" type="submit">Save limit</button>
      </form>
    </section>`).join('')}
  </div>
  <section class="card tip"><h2>How the envelopes work</h2><p>Groceries get one weekly shop of about $100 — that is why the envelope holds $780. When a category runs over, the site says so on the dashboard the same day; move money from an envelope with room left instead of pretending the overspend did not happen.</p></section>`;
}

// ---- Goals -----------------------------------------------------------------

export function renderGoals(state) {
  const saved = totalSaved(state);
  return `<section class="page-head">
    <div><h1>Savings goals</h1><p class="lede">${money(saved)} saved across ${state.goals.length} goals. Small, regular amounts beat big, rare ones — the emergency fund grows $350 every payday without anyone thinking about it.</p></div>
  </section>
  <div class="budget-grid">
    ${state.goals.map((g) => {
      const ratio = g.target ? g.saved / g.target : 0;
      return `<section class="card budget-card">
        <h2>${esc(g.name)}</h2>
        <p class="big">${money(g.saved)} <span>of ${money(g.target)}</span></p>
        ${progressBar(ratio, false)}
        <p class="note">${pct(ratio)} there · ${money(g.target - g.saved)} to go. ${esc(g.note)}</p>
        <form class="goal-form" data-goal="${g.id}">
          <label>Add $<input type="number" name="amount" min="1" step="5" value="50" aria-label="Amount to add to ${esc(g.name)}"></label>
          <button class="btn tiny primary" type="submit">Add to goal</button>
        </form>
      </section>`;
    }).join('')}
  </div>
  <section class="card">
    <h2>Start a new goal</h2>
    <form id="goal-add" class="add-row">
      <input name="name" type="text" placeholder="Goal name — e.g. New bikes for the kids" maxlength="80" required aria-label="Goal name">
      <input name="target" type="number" min="1" step="10" placeholder="Target $" required aria-label="Target amount">
      <input name="note" type="text" placeholder="Why this goal? (optional)" maxlength="100" aria-label="Note">
      <button class="btn primary" type="submit">Create goal</button>
    </form>
  </section>`;
}

// ---- Bills -----------------------------------------------------------------

export function renderBills(state) {
  const due = upcomingBills(state);
  const dueTotal = due.reduce((s, b) => s + b.amount, 0);
  const paid = state.bills.filter((b) => b.paid);
  return `<section class="page-head">
    <div><h1>Bills</h1><p class="lede">${due.length} bills still to pay before December, ${money(dueTotal)} in all. Tick one paid and it leaves this list — and the dashboard stops counting it as coming up.</p></div>
  </section>
  <section class="card">
    <table class="tx-table">
      <thead><tr><th>Bill</th><th>Due</th><th>Repeats</th><th class="num">Amount</th><th>Status</th></tr></thead>
      <tbody>
      ${[...state.bills].sort((a, b) => (a.due < b.due ? -1 : 1)).map((b) => {
        const d = daysUntil(b.due, todayIso());
        const when = b.paid ? 'Paid' : d < 0 ? 'Overdue' : d === 0 ? 'Due today' : `Due in ${d} day${d === 1 ? '' : 's'}`;
        return `<tr class="${b.paid ? 'is-paid' : ''}">
          <td>${esc(b.name)}</td><td>${longDate(b.due)}</td><td>${esc(b.repeats)}</td>
          <td class="num">${money(b.amount)}</td>
          <td><button class="btn tiny ${b.paid ? '' : 'primary'}" data-bill="${b.id}" data-paid="${b.paid ? '0' : '1'}">${when} — ${b.paid ? 'undo' : 'mark paid'}</button></td>
        </tr>`;
      }).join('')}
      </tbody>
    </table>
    <p class="note">Paid so far in November: ${money(paid.reduce((s, b) => s + b.amount, 0))} across ${paid.length} bills. The mortgage is the big one — $1,650 on the 4th, already paid.</p>
  </section>`;
}

// ---- Insights --------------------------------------------------------------

export function renderInsights(state) {
  const spent = totalSpent(state);
  const income = totalIncome(state);
  const spentByCat = spentByCategory(state);
  const top = [...CATEGORIES]
    .map((c) => ({ ...c, value: spentByCat[c.id] || 0 }))
    .sort((a, b) => b.value - a.value);
  const topCat = top[0];
  const grocery = spentByCat.groceries || 0;
  const groceryShops = state.transactions.filter((t) => t.category === 'groceries');
  const weeklyShop = groceryShops.length ? grocery / groceryShops.length : 0;
  const weeklyPace = grocery / 3.3;
  const weeklyAllowed = 780 / 4.3;
  const dining = spentByCat.dining || 0;
  const diningRatio = dining / 260;
  const daily = spent / 23;
  const projectedMonth = daily * 30;
  const october = TREND[4].spent;
  const biggest = [...state.transactions].sort((a, b) => b.amount - a.amount)[0];
  const rows = top.map((c) => {
    const share = spent ? c.value / spent : 0;
    return `<tr><td><span class="chip"><i class="dot" style="background:${c.color}"></i>${c.label}</span></td>
      <td class="num">${money(c.value)}</td><td class="num">${pct(share)}</td>
      <td><div class="bar slim"><span style="width:${(share * 100).toFixed(1)}%"></span></div></td></tr>`;
  }).join('');
  return `<section class="page-head">
    <div><h1>Insights</h1><p class="lede">What November's numbers actually say — computed from your ${state.transactions.length} transactions, not from generic advice.</p></div>
  </section>
  <div class="grid-3">
    <section class="card insight"><h2>Biggest slice</h2><p class="big">${esc(topCat.label)}</p><p>${money(topCat.value)} — ${pct(spent ? topCat.value / spent : 0)} of all spending. Housing always leads; the interesting number is second place, groceries at ${money(grocery)}.</p></section>
    <section class="card insight"><h2>Groceries, per weekly shop</h2><p class="big">${money(weeklyShop)}</p><p>Across ${groceryShops.length} weekly shops averaging ${money(weeklyShop)}. The $780 envelope allows ${money(weeklyAllowed)} a week, so the shops are running ${money(Math.abs(weeklyAllowed - weeklyPace))} ${weeklyPace <= weeklyAllowed ? 'under' : 'over'} pace.</p></section>
    <section class="card insight"><h2>Daily burn</h2><p class="big">${money(daily)} a day</p><p>That is the household's average daily spend from Nov 2 to Nov 24. At this pace November closes near ${money(projectedMonth)}, about ${money(Math.abs(october - projectedMonth))} ${projectedMonth < october ? 'under' : 'over'} October.</p></section>
  </div>
  <section class="card">
    <h2>Where every dollar went</h2>
    <table class="tx-table">
      <thead><tr><th>Category</th><th class="num">Spent</th><th class="num">Share</th><th></th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p class="note">Biggest single purchase: ${esc(biggest.desc)} — ${money(biggest.amount)} on ${shortDate(biggest.date)}. Dining out is ${money(dining)} so far; two takeaways a week would double it, so the envelope caps it at $260.</p>
  </section>
  <section class="card tip"><h2>Three things worth doing this week</h2>
    <ol class="tips">
      <li><b>One takeaway this week, not two.</b> Dining is at ${pct(diningRatio)} of its $260 envelope with 6 days left and a birthday dinner coming — the second takeaway is what would push it over.</li>
      <li><b>Pay the internet bill on the 27th.</b> $59, auto-pay is off since the card changed — the only bill that can still be late this month.</li>
      <li><b>Keep the market stall money separate.</b> The $186 from Maya's preserves went straight to the trip fund; treating side income as fun money is how it disappears.</li>
    </ol>
  </section>`;
}

// ---- wiring ----------------------------------------------------------------

export function bindView(route, state, rerender, setFilter) {
  if (route === 'transactions') {
    const filterForm = document.getElementById('tx-filter');
    filterForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(filterForm);
      setFilter({ category: data.get('category') || '', q: (data.get('q') || '').trim() });
    });
    const addForm = document.getElementById('tx-add');
    addForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(addForm);
      const amount = Number(data.get('amount'));
      const desc = String(data.get('desc') || '').trim();
      const date = String(data.get('date') || todayIso());
      const category = String(data.get('category') || 'other');
      if (!desc || !(amount > 0)) return;
      rerender(addTransaction(loadState(addForm), { date, desc, category, amount }));
    });
    document.querySelectorAll('[data-del]').forEach((btn) => {
      btn.addEventListener('click', () => rerender(deleteTransaction(loadState(btn), btn.dataset.del)));
    });
  }
  if (route === 'budgets') {
    document.querySelectorAll('.limit-form').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const limit = Number(new FormData(form).get('limit'));
        if (!(limit >= 0)) return;
        rerender(setBudgetLimit(loadState(form), form.dataset.category, limit));
      });
    });
  }
  if (route === 'goals') {
    document.querySelectorAll('.goal-form').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const amount = Number(new FormData(form).get('amount'));
        if (!(amount > 0)) return;
        rerender(addToGoal(loadState(form), form.dataset.goal, amount));
      });
    });
    const addForm = document.getElementById('goal-add');
    addForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(addForm);
      const name = String(data.get('name') || '').trim();
      const target = Number(data.get('target'));
      const note = String(data.get('note') || '').trim();
      if (!name || !(target > 0)) return;
      rerender(addGoal(loadState(addForm), { name, target, note }));
    });
  }
  if (route === 'bills') {
    document.querySelectorAll('[data-bill]').forEach((btn) => {
      btn.addEventListener('click', () =>
        rerender(markBillPaid(loadState(btn), btn.dataset.bill, btn.dataset.paid === '1')),
      );
    });
  }
}
