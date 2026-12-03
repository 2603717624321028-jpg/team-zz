# Budjii

**One-line pitch:** Helps Guna, a college hostel student, split his pocket money into categories, track expenses, and see how much money is left.

## 1. The person and the problem

**Person:** Guna, a college hostel student managing his own pocket money on his phone.

**Pain:** He spends too quickly on snacks, online food orders, shopping, outings, and small daily expenses. He often runs out of money halfway through the month and asks parents or friends for more.

## 2. When and where they use it

In his college hostel room after returning from classes, on his phone, when he receives his monthly pocket money or spends money.

## 3. Features (most important first)

1. Budget Splitter: Divide the budget into 50% Needs, 40% Daily Expenses, and 10% Emergency.
2. Expense Tracker: Record expenses and automatically update category balances.
3. Money Dashboard: Display total spent and overall remaining balance.
4. Low-Balance Alert: Show a warning inside the app when only 20% of a category's budget remains.

## 4. The story of use

1. Guna sits in his college hostel room after classes and opens Budjii after getting ₹5,000 monthly pocket money.
2. Guna enters ₹5,000 as his total available budget and taps Set Budget.
3. Budjii automatically splits it into Needs (50%: ₹2,500), Daily Expenses (40%: ₹2,000), and Emergency (10%: ₹500).
4. Later, Guna spends ₹150 on snacks, enters ₹150, selects Daily Expenses, and taps Add Expense.
5. Budjii updates Daily Expenses to ₹1,850, total spent to ₹150, and overall remaining balance to ₹4,850.
6. When Daily Expenses drops to 20% remaining (₹400), Budjii shows the warning `"Daily Expenses budget is running low! Only ₹400 remaining."`, so Guna slows down his spending.

## 5. What the app remembers

- Total budget (example: ₹5,000).
- Category balances: Needs (₹2,500), Daily Expenses (₹1,850), Emergency (₹500).
- Total spent (₹150) and overall remaining balance (₹4,850).
- Every recorded expense separately (with amount and category; sample weekly items: Snacks ₹150 in Daily Expenses, Online food order ₹250 in Daily Expenses, Notebook and pens ₹200 in Needs).

## 6. Checks

**Check 1: Budget splitting**
- Start: Open Budjii for the first time (no budget entered, all balances are ₹0).
- Do: Enter 5000 as the total budget and tap Set Budget.
- See: Needs (50%) shows ₹2,500, Daily Expenses (40%) shows ₹2,000, Emergency (10%) shows ₹500, and total/remaining shows ₹5,000.

**Check 2: Adding an expense**
- Start: Open Budjii for the first time (no budget entered, all balances are ₹0).
- Do: Enter 5000 as the budget and tap Set Budget. Enter 150 as the expense amount, select Daily Expenses, and tap Add Expense.
- See: Needs balance is ₹2,500, Daily Expenses balance is ₹1,850, Emergency balance is ₹500, Total spent is ₹150, and Overall remaining balance is ₹4,850.

**Check 3: Low-balance warning**
- Start: Open Budjii for the first time (no budget entered, all balances are ₹0).
- Do: Enter 5000 as the budget and tap Set Budget. Add expenses under Daily Expenses until its remaining balance reaches ₹400 (₹1,600 spent in Daily Expenses).
- See: Needs balance is ₹2,500, Daily Expenses balance is ₹400, Emergency balance is ₹500, Total spent is ₹1,600, Overall remaining balance is ₹3,400, and the warning `"Daily Expenses budget is running low! Only ₹400 remaining."` appears.

**Check 4: Adding 100 expenses**
- Start: Open Budjii for the first time (no budget entered, all balances are ₹0). Enter 5000 as the budget and tap Set Budget (Daily Expenses budget is ₹2,000).
- Do: Add 100 expenses of 10 each under Daily Expenses.
- See: Number of expenses recorded is 100, Total Daily Expenses spent is ₹1,000, Daily Expenses remaining is ₹1,000, Total spent is ₹1,000, and Overall remaining balance is ₹4,000.

**Check 5: Empty input**
- Start: Open Budjii for the first time (no budget entered, all balances are ₹0).
- Do: Leave the budget box empty and tap Set Budget. Leave the expense box empty and tap Add Expense.
- See: For budget, shows `"Please enter your budget amount."` and creates no budget. For expense, shows `"Please enter an expense amount."` and adds no expense or balance change.

**Check 6: Zero or negative amount**
- Start: Open Budjii for the first time (no budget entered, all balances are ₹0).
- Do: Enter 0 and tap Set Budget, then enter -500 and tap Set Budget. Enter 0 and tap Add Expense, then enter -150 and tap Add Expense.
- See: For 0 budget, shows `"Budget must be greater than ₹0."`. For -500 budget, shows `"Please enter a valid positive budget."`. For 0 expense, shows `"Expense must be greater than ₹0."`. For -150 expense, shows `"Please enter a valid positive expense."`. No budget is created and no balance changes.

**Check 7: Letters in number boxes**
- Start: Open Budjii for the first time (no budget entered, all balances are ₹0).
- Do: Enter `abc` in the budget box and tap Set Budget. Enter `abc` in the expense box and tap Add Expense.
- See: For budget, shows `"Invalid budget! Please enter numbers only."` and saves no budget. For expense, shows `"Invalid expense! Please enter numbers only."` and adds no expense or balance change.

## 7. Edge cases

- Empty budget box: Shows `"Please enter your budget amount."` and does not create a budget.
- Empty expense box: Shows `"Please enter an expense amount."` and does not add an expense or change any balance.
- Zero budget: Shows `"Budget must be greater than ₹0."` and does not create or update the budget.
- Negative budget: Shows `"Please enter a valid positive budget."` and does not create or update the budget.
- Zero expense: Shows `"Expense must be greater than ₹0."` and does not add the expense or change any balance.
- Negative expense: Shows `"Please enter a valid positive expense."` and does not add the expense or change any balance.
- Letters in budget box: Shows `"Invalid budget! Please enter numbers only."` and does not save the budget.
- Letters in expense box: Shows `"Invalid expense! Please enter numbers only."` and does not add the expense or change any balance.
- 100 expenses: Stores all 100 expenses separately without crashing, losing data, or miscalculating totals.

## 8. Look and feel

Simple, smart, reliable.

## 9. Not doing

- No money transfers (will not send or receive money from bank accounts or UPI).
- No sharing (will not share personal budgets or expenses between friends).
- No background alerts (will not send notifications when the app is closed).
- No login or server (works on one phone and saves on that phone only).

## 10. Later

- Monthly Reports (show weekly and monthly spending charts).
- Smart Saving Tips (suggest ways to reduce unnecessary spending).
- Recurring Expense Reminder (remind users about regular payments when they open the app).
