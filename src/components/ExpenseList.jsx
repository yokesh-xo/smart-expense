import { CATEGORY_COLORS } from "../expenseUtils";

export default function ExpenseList({ expenses, onDelete }) {
  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow p-8 text-center text-gray-400">
        No expenses found. Add one above!
      </div>
    );
  }

  // Group by date
  const grouped = {};
  for (const exp of expenses) {
    if (!grouped[exp.date]) grouped[exp.date] = [];
    grouped[exp.date].push(exp);
  }

  const formatDate = (dateStr) => {
    const d = new Date(dateStr + "T00:00:00");
    return d.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-4">
      {Object.entries(grouped).map(([date, items]) => {
        const dayTotal = items.reduce((s, e) => s + e.amount, 0);
        return (
          <div
            key={date}
            className="bg-white rounded-xl shadow overflow-hidden"
          >
            <div className="flex justify-between items-center px-5 py-3 bg-gray-50 border-b">
              <span className="text-sm font-medium text-gray-600">
                {formatDate(date)}
              </span>
              <span className="text-sm font-semibold text-gray-800">
                ₹{dayTotal.toFixed(2)}
              </span>
            </div>
            <ul className="divide-y divide-gray-100">
              {items.map((exp) => (
                <li
                  key={exp.id}
                  className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 transition"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{
                        backgroundColor:
                          CATEGORY_COLORS[exp.category] || "#6b7280",
                      }}
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">
                        {exp.category}
                        {exp.note && (
                          <span className="text-gray-400 font-normal">
                            {" "}
                            — {exp.note}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 ml-3">
                    <span className="text-sm font-semibold text-gray-800">
                      ₹{exp.amount.toFixed(2)}
                    </span>
                    <button
                      onClick={() => onDelete(exp.id)}
                      className="text-gray-300 hover:text-red-500 transition"
                      title="Delete"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
