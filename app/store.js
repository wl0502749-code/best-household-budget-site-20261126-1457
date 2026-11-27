// The household's state: loads the seed once, then keeps every edit in
// localStorage (in-memory only if storage is unavailable, so the site still
// works). Every view reads through here; every form writes through here.

import { BUDGETS, BILLS, GOALS, INCOME, TRANSACTIONS } from './data.js';

const KEY = 'hearth-ledger-v1';
const TODAY = '2026-11-24';

let memory = null;

function seed() {
  return {
    transactions: TRANSACTIONS.map((t) => ({ ...t })),
    income: INCOME.map((i) => ({ ...i })),
    budgets: BUDGETS.map((b) => ({ ...b })),
    goals: GOALS.map((g) => ({ ...g })),
    bills: BILLS.map((b) => ({ ...b })),
  };
}

function readStorage() {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeStorage(state) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage blocked (private mode, hosting sandbox): keep it in memory.
  }
}

export function loadState() {
  if (memory) return memory;
  memory = readStorage() || seed();
  return memory;
}

export function saveState(state) {
  memory = state;
  writeStorage(state);
}

export function resetDemo() {
  memory = seed();
  writeStorage(memory);
  return memory;
}

export function todayIso() {
  return TODAY;
}

// ---- derived figures -------------------------------------------------------

export function totalIncome(state) {
  return state.income.reduce((sum, i) => sum + i.amount, 0);
}

export function totalSpent(state) {
  return state.transactions.reduce((sum, t) => sum + t.amount, 0);
}

export function spentByCategory(state) {
  const out = {};
  for (const t of state.transactions) out[t.category] = (out[t.category] || 0) + t.amount;
  return out;
}

export function budgetStatus(state) {
  const spent = spentByCategory(state);
  return state.budgets.map((b) => {
    const used = spent[b.category] || 0;
    return { ...b, used, left: b.limit - used, over: used > b.limit, ratio: b.limit ? used / b.limit : 0 };
  });
}

export function totalBudgeted(state) {
  return state.budgets.reduce((sum, b) => sum + b.limit, 0);
}

export function upcomingBills(state) {
  return [...state.bills]
    .filter((b) => !b.paid)
    .sort((a, b) => (a.due < b.due ? -1 : 1));
}

export function totalSaved(state) {
  return state.goals.reduce((sum, g) => sum + g.saved, 0);
}

// ---- edits -----------------------------------------------------------------

export function addTransaction(state, tx) {
  const next = { ...state, transactions: [{ id: 't-' + Date.now(), ...tx }, ...state.transactions] };
  saveState(next);
  return next;
}

export function deleteTransaction(state, id) {
  const next = { ...state, transactions: state.transactions.filter((t) => t.id !== id) };
  saveState(next);
  return next;
}

export function setBudgetLimit(state, category, limit) {
  const next = {
    ...state,
    budgets: state.budgets.map((b) => (b.category === category ? { ...b, limit } : b)),
  };
  saveState(next);
  return next;
}

export function markBillPaid(state, id, paid) {
  const next = { ...state, bills: state.bills.map((b) => (b.id === id ? { ...b, paid } : b)) };
  saveState(next);
  return next;
}

export function addToGoal(state, id, amount) {
  const next = {
    ...state,
    goals: state.goals.map((g) =>
      g.id === id ? { ...g, saved: Math.min(g.target, g.saved + amount) } : g,
    ),
  };
  saveState(next);
  return next;
}

export function addGoal(state, goal) {
  const next = { ...state, goals: [...state.goals, { id: 'goal-' + Date.now(), saved: 0, ...goal }] };
  saveState(next);
  return next;
}
