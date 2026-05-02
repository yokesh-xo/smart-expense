import { CATEGORIES, CATEGORY_COLORS } from "../expenseUtils";

export default function Summary({ expenses }) {
  const total = expenses.reduce((s, e) => s + e.amount, 0);

  const byCategory = {};
  for (const c of CATEGORIES) byCategory[c] = 0;
  for (const e of expenses)
    byCategory[e.category] = (byCategory[e.category] || 0) + e.amount;

  const activeCats = CATEGORIES.filter((c) => byCategory[c] > 0);

  return (
    <div className="bg-white rounded-xl shadow p-5 space-y-4">
      <div className="text-center">
        <p className="text-sm text-gray-500">Total Spending</p>
        <p className="text-3xl font-bold text-gray-900">₹{total.toFixed(2)}</p>
        <p className="text-xs text-gray-400 mt-1">
          {expenses.length} expense{expenses.length !== 1 ? "s" : ""}
        </p>
      </div>

      {activeCats.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-600">
            Category Breakdown
          </p>
          {activeCats.map((c) => {
            const pct = total > 0 ? (byCategory[c] / total) * 100 : 0;
            return (
              <div key={c} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-700">{c}</span>
                  <span className="text-gray-500">
                    ₹{byCategory[c].toFixed(2)} ({pct.toFixed(1)}%)
                  </span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: CATEGORY_COLORS[c],
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
