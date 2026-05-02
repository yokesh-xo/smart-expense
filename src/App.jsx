import { useState, useEffect, useMemo } from "react";
import { loadExpenses, saveExpenses, createExpense } from "./expenseUtils";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Filters from "./components/Filters";
import Summary from "./components/Summary";
import Charts from "./components/Charts";

const defaultFilters = {
  category: "",
  dateFrom: "",
  dateTo: "",
  minAmount: "",
  maxAmount: "",
  sortBy: "recent",
};

export default function App() {
  const [expenses, setExpenses] = useState(loadExpenses);
  const [filters, setFilters] = useState(defaultFilters);

  useEffect(() => {
    saveExpenses(expenses);
  }, [expenses]);

  const handleAdd = (formData) => {
    setExpenses((prev) => [createExpense(formData), ...prev]);
  };

  const handleDelete = (id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const filtered = useMemo(() => {
    let result = [...expenses];

    if (filters.category)
      result = result.filter((e) => e.category === filters.category);
    if (filters.dateFrom)
      result = result.filter((e) => e.date >= filters.dateFrom);
    if (filters.dateTo) result = result.filter((e) => e.date <= filters.dateTo);
    if (filters.minAmount)
      result = result.filter((e) => e.amount >= parseFloat(filters.minAmount));
    if (filters.maxAmount)
      result = result.filter((e) => e.amount <= parseFloat(filters.maxAmount));

    switch (filters.sortBy) {
      case "recent":
        result.sort(
          (a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt,
        );
        break;
      case "oldest":
        result.sort(
          (a, b) => a.date.localeCompare(b.date) || a.createdAt - b.createdAt,
        );
        break;
      case "highest":
        result.sort((a, b) => b.amount - a.amount);
        break;
      case "lowest":
        result.sort((a, b) => a.amount - b.amount);
        break;
    }

    return result;
  }, [expenses, filters]);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-indigo-600">
            💰 Smart Expense Tracker
          </h1>
          <span className="text-sm text-gray-400">
            {expenses.length} entries
          </span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column */}
          <div className="lg:col-span-2 space-y-6">
            <ExpenseForm onAdd={handleAdd} />
            <Filters filters={filters} onChange={setFilters} />
            <ExpenseList expenses={filtered} onDelete={handleDelete} />
          </div>

          {/* Right column */}
          <div className="space-y-6">
            <Summary expenses={expenses} />
            <Charts expenses={expenses} />
          </div>
        </div>
      </main>
    </div>
  );
}
