import { useState } from "react";
import ExpenseForm from "./src/components/ExpenseForm";
import ExpenseList from "./src/components/ExpenseList";
import CategoryFilter from "./src/components/CategoryFilter";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const addExpense = (expenseData) => {
    setExpenses((prev) => [
      ...prev,
      { ...expenseData, id: Date.now() }
    ]);
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  };

  const filteredExpenses =
    selectedCategory === "All"
      ? expenses
      : expenses.filter((e) => e.category === selectedCategory);

  const totalAmount = filteredExpenses.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  return (
    <div className="app">
      <div className="header">
        <div className="brand">
          <div className="logo">PE</div>
          <h1>Personal Expense Tracker</h1>
        </div>
        <div className="header-actions">
          <small style={{ color: "var(--muted)" }}>Manage your spending</small>
        </div>
      </div>

      <div className="controls">
        <div>
          <ExpenseForm onAddExpense={addExpense} />
        </div>

        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <strong>Filters</strong>
            <span className="badge">Total: ₹{totalAmount}</span>
          </div>

          <CategoryFilter onSelectCategory={setSelectedCategory} />
        </div>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <ExpenseList
          expenses={filteredExpenses}
          onDelete={deleteExpense}
        />

        <div className="total-row">
          <div style={{ color: "var(--muted)" }}>Showing: {selectedCategory}</div>
          <div style={{ fontWeight: 800 }}>Total Spent: ₹{totalAmount}</div>
        </div>
      </div>

      <div className="footer-note">Tip: Add recurring expenses to keep track of monthly spending.</div>
    </div>
  );
}

export default App;
