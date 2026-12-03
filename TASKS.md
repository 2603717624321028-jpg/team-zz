# TASKS.md: our plan

## Handoff note

- Done: Part 1 (main view with sample data)
- Next: Part 2
- Known problem: none yet

## Parts

- [x] **Part 1: Main view with sample data.** Budjii opens in a simple, smart, reliable look and shows Guna's sample budget (₹5,000), category balances (Needs ₹2,500, Daily Expenses ₹1,850, Emergency ₹500), total spent (₹150), remaining balance (₹4,850), and sample weekly expenses. Checks: none yet.
- [ ] **Part 2: Budget Splitter.** Enter a total budget and tap Set Budget. Budjii divides it into 50% Needs, 40% Daily Expenses, and 10% Emergency, and saves it on this phone. Checks: 1.
- [ ] **Part 3: Expense Tracker.** Enter an expense amount, select a category, and tap Add Expense. Budjii saves each expense and updates that category's balance. Checks: 2.
- [ ] **Part 4: Money Dashboard.** Display total spent, overall remaining balance, category balances, and recorded expenses, and keep everything saved when Budjii is closed and reopened. Checks: 2.
- [ ] **Part 5: Low-Balance Alert.** Show the low-balance warning inside the app when only 20% of a category's budget remains (for example, `"Daily Expenses budget is running low! Only ₹400 remaining."`). Checks: 3.
- [ ] **Part 6: Edge cases.** Show the exact error messages for empty boxes, zero, negative numbers, and letters, and handle 100 expenses without losing data or miscalculating. Checks: 4, 5, 6, 7.
