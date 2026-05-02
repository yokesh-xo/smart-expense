export const CATEGORIES = [
  "Food",
  "Travel",
  "Bills",
  "Shopping",
  "Entertainment",
  "Health",
  "Others",
];

export const CATEGORY_COLORS = {
  Food: "#ef4444",
  Travel: "#3b82f6",
  Bills: "#f59e0b",
  Shopping: "#8b5cf6",
  Entertainment: "#ec4899",
  Health: "#10b981",
  Others: "#6b7280",
};

const STORAGE_KEY = "smart-expense-data";

export function loadExpenses() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveExpenses(expenses) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

export function createExpense({ amount, category, date, note }) {
  return {
    id: crypto.randomUUID(),
    amount: parseFloat(amount),
    category,
    date,
    note: note.trim(),
    createdAt: Date.now(),
  };
}
