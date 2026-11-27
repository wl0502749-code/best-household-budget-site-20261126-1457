// Entry point: hash router, nav state, render loop. No framework, no fetch,
// no network — the whole site is these files plus the seed data.

import { HOUSEHOLD } from './data.js';
import { loadState, resetDemo } from './store.js';
import {
  bindView,
  renderBills,
  renderBudgets,
  renderDashboard,
  renderGoals,
  renderInsights,
  renderTransactions,
} from './views.js';

const ROUTES = {
  '': { title: 'Dashboard', render: renderDashboard },
  transactions: { title: 'Transactions', render: (s) => renderTransactions(s, filter) },
  budgets: { title: 'Budgets', render: renderBudgets },
  goals: { title: 'Savings goals', render: renderGoals },
  bills: { title: 'Bills', render: renderBills },
  insights: { title: 'Insights', render: renderInsights },
};

const app = document.getElementById('app');
const nav = document.getElementById('nav');
let filter = { category: '', q: '' };

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return ROUTES[hash] ? hash : '';
}

function render() {
  const route = currentRoute();
  const state = loadState();
  const page = ROUTES[route];
  document.title = `${page.title} · Hearth & Ledger`;
  app.innerHTML = page.render(state);
  nav.querySelectorAll('a').forEach((a) => {
    const r = a.getAttribute('href').replace(/^#\/?/, '');
    const active = r === route;
    if (active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  bindView(route, state, render, (next) => {
    filter = next;
    render();
  });
  window.scrollTo(0, 0);
}

document.getElementById('brand-name').textContent = 'Hearth & Ledger';
document.getElementById('brand-sub').textContent = HOUSEHOLD.name + ' · ' + HOUSEHOLD.month;

document.getElementById('reset-demo')?.addEventListener('click', () => {
  resetDemo();
  filter = { category: '', q: '' };
  render();
});

window.addEventListener('hashchange', render);
render();
