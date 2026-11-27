// Seed data for Hearth & Ledger: the Rivera household's November 2026 budget.
// All figures are invented sample figures for the demo household. The app loads
// this seed once, then keeps the household's own edits in localStorage.

export const HOUSEHOLD = {
  name: 'The Rivera Household',
  members: 'Maya & Daniel Rivera, with Sofia (9) and Leo (6)',
  month: 'November 2026',
  monthKey: '2026-11',
  currency: 'USD',
};

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#2f6b4f' },
  { id: 'groceries', label: 'Groceries', color: '#c98a2e' },
  { id: 'utilities', label: 'Utilities', color: '#4a7fa5' },
  { id: 'transport', label: 'Transport', color: '#7a5ea3' },
  { id: 'dining', label: 'Dining out', color: '#c65a4a' },
  { id: 'kids', label: 'Kids & school', color: '#3d9b8f' },
  { id: 'health', label: 'Health', color: '#8a6d4b' },
  { id: 'fun', label: 'Fun & streaming', color: '#b0588a' },
  { id: 'pets', label: 'Pets', color: '#6b8e23' },
  { id: 'other', label: 'Everything else', color: '#8d99a6' },
];

export const INCOME = [
  { id: 'inc-1', date: '2026-11-03', source: "Maya's salary — Northgate Clinic", amount: 3850 },
  { id: 'inc-2', date: '2026-11-03', source: "Daniel's salary — Harbor Logistics", amount: 3150 },
  { id: 'inc-3', date: '2026-11-14', source: 'Weekend market stall — Maya’s preserves', amount: 186 },
  { id: 'inc-4', date: '2026-11-21', source: 'Refund — returned hiking boots', amount: 94 },
];

export const BUDGETS = [
  { category: 'housing', limit: 1850 },
  { category: 'groceries', limit: 780 },
  { category: 'utilities', limit: 320 },
  { category: 'transport', limit: 410 },
  { category: 'dining', limit: 260 },
  { category: 'kids', limit: 300 },
  { category: 'health', limit: 180 },
  { category: 'fun', limit: 120 },
  { category: 'pets', limit: 130 },
  { category: 'other', limit: 150 },
];

export const GOALS = [
  { id: 'goal-1', name: 'Emergency fund — 3 months of bills', target: 12000, saved: 8450, note: '$350 a month, automatic on payday' },
  { id: 'goal-2', name: 'Summer road trip to the coast', target: 2400, saved: 1630, note: 'July 2027 — gas, stays and ice cream' },
  { id: 'goal-3', name: 'Replace the living-room sofa', target: 1100, saved: 420, note: 'Second-hand first, then decide' },
];

export const BILLS = [
  { id: 'bill-1', name: 'Mortgage — Harbor Bank', amount: 1650, due: '2026-11-04', paid: true, repeats: 'Monthly' },
  { id: 'bill-2', name: 'Electric — City Power', amount: 132, due: '2026-11-22', paid: true, repeats: 'Monthly' },
  { id: 'bill-3', name: 'Internet — Fiberline 500', amount: 59, due: '2026-11-27', paid: false, repeats: 'Monthly' },
  { id: 'bill-4', name: 'Water — City Water', amount: 48, due: '2026-11-29', paid: false, repeats: 'Monthly' },
  { id: 'bill-5', name: 'Phones — two lines', amount: 86, due: '2026-11-30', paid: false, repeats: 'Monthly' },
  { id: 'bill-6', name: 'Home insurance', amount: 74, due: '2026-12-02', paid: false, repeats: 'Monthly' },
  { id: 'bill-7', name: 'Sofia’s piano lessons', amount: 120, due: '2026-12-01', paid: false, repeats: 'Monthly' },
];

// November spending so far (through Nov 24). Amounts are what the household spent.
export const TRANSACTIONS = [
  { id: 't-01', date: '2026-11-24', desc: 'Weekly shop — GreenMart', category: 'groceries', amount: 98.40 },
  { id: 't-02', date: '2026-11-24', desc: 'Bus passes — Sofia & Leo', category: 'transport', amount: 48.00 },
  { id: 't-03', date: '2026-11-23', desc: 'Pizza night — Tony’s', category: 'dining', amount: 38.40 },
  { id: 't-04', date: '2026-11-23', desc: 'Dog food & treats — Biscuit', category: 'pets', amount: 54.90 },
  { id: 't-05', date: '2026-11-22', desc: 'Electric bill — City Power', category: 'utilities', amount: 132.00 },
  { id: 't-06', date: '2026-11-22', desc: 'Cinema — family film, 4 tickets', category: 'fun', amount: 46.00 },
  { id: 't-07', date: '2026-11-21', desc: 'Weekly shop — GreenMart', category: 'groceries', amount: 96.20 },
  { id: 't-08', date: '2026-11-21', desc: 'Gas — Shell, Daniel’s car', category: 'transport', amount: 52.10 },
  { id: 't-09', date: '2026-11-20', desc: 'Pharmacy — Leo’s cough syrup', category: 'health', amount: 18.75 },
  { id: 't-10', date: '2026-11-20', desc: 'School lunch money — Sofia', category: 'kids', amount: 40.00 },
  { id: 't-11', date: '2026-11-19', desc: 'Takeaway Thai — late work night', category: 'dining', amount: 44.80 },
  { id: 't-12', date: '2026-11-18', desc: 'Weekly shop — GreenMart', category: 'groceries', amount: 104.75 },
  { id: 't-13', date: '2026-11-18', desc: 'Kids’ winter boots — Leo', category: 'kids', amount: 62.00 },
  { id: 't-14', date: '2026-11-17', desc: 'Streaming — movies & music', category: 'fun', amount: 24.98 },
  { id: 't-15', date: '2026-11-16', desc: 'Gas — Shell, Maya’s car', category: 'transport', amount: 47.60 },
  { id: 't-16', date: '2026-11-15', desc: 'Weekly shop — GreenMart', category: 'groceries', amount: 101.30 },
  { id: 't-17', date: '2026-11-15', desc: 'Dentist check-up — Maya', category: 'health', amount: 85.00 },
  { id: 't-18', date: '2026-11-14', desc: 'Birthday gift — Grandma Rosa', category: 'other', amount: 35.00 },
  { id: 't-19', date: '2026-11-13', desc: 'School trip — Sofia’s museum day', category: 'kids', amount: 28.50 },
  { id: 't-20', date: '2026-11-12', desc: 'Weekly shop — GreenMart', category: 'groceries', amount: 99.80 },
  { id: 't-21', date: '2026-11-11', desc: 'Lunch out — Daniel & co-workers', category: 'dining', amount: 22.60 },
  { id: 't-22', date: '2026-11-10', desc: 'Heating oil top-up', category: 'utilities', amount: 59.00 },
  { id: 't-23', date: '2026-11-09', desc: 'Weekly shop — GreenMart', category: 'groceries', amount: 94.60 },
  { id: 't-24', date: '2026-11-08', desc: 'Vet check — Biscuit', category: 'pets', amount: 65.00 },
  { id: 't-25', date: '2026-11-07', desc: 'Kids’ art supplies', category: 'kids', amount: 31.40 },
  { id: 't-26', date: '2026-11-06', desc: 'Gas — Shell, Daniel’s car', category: 'transport', amount: 49.90 },
  { id: 't-28', date: '2026-11-04', desc: 'Mortgage — Harbor Bank', category: 'housing', amount: 1650.00 },
  { id: 't-29', date: '2026-11-03', desc: 'Trash collection — quarterly fee', category: 'utilities', amount: 32.00 },
  { id: 't-30', date: '2026-11-02', desc: 'Haircuts — Sofia & Leo', category: 'other', amount: 44.00 },
  { id: 't-31', date: '2026-11-10', desc: 'Car insurance — Harbor Mutual', category: 'transport', amount: 142.00 },
  { id: 't-32', date: '2026-11-12', desc: 'Home insurance — Harbor Mutual', category: 'housing', amount: 74.00 },
  { id: 't-33', date: '2026-11-15', desc: 'Gym membership — Maya & Daniel', category: 'health', amount: 68.00 },
  { id: 't-34', date: '2026-11-17', desc: 'Sofia’s art class — November', category: 'kids', amount: 85.00 },
  { id: 't-35', date: '2026-11-19', desc: 'Winter hats & gloves — Sofia & Leo', category: 'kids', amount: 48.00 },
  { id: 't-36', date: '2026-11-08', desc: 'Dinner with friends — The Old Mill', category: 'dining', amount: 86.50 },
  { id: 't-37', date: '2026-11-06', desc: 'Household — cleaning & paper goods', category: 'other', amount: 52.30 },
  { id: 't-38', date: '2026-11-13', desc: 'Car wash & oil top-up', category: 'transport', amount: 38.00 },
  { id: 't-39', date: '2026-11-21', desc: 'Board games — family night', category: 'fun', amount: 32.00 },
];

// Six-month trend for the dashboard bar chart (income vs spending).
export const TREND = [
  { month: 'Jun', income: 7280, spent: 5210 },
  { month: 'Jul', income: 7280, spent: 5480 },
  { month: 'Aug', income: 7280, spent: 5190 },
  { month: 'Sep', income: 7280, spent: 5020 },
  { month: 'Oct', income: 7280, spent: 5340 },
  { month: 'Nov', income: 7280, spent: 0 }, // November fills in from the transactions above
];
