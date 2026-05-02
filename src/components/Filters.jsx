import { useState } from "react";
import { CATEGORIES, CATEGORY_COLORS } from "../expenseUtils";

export default function Filters({ filters, onChange }) {
  const [open, setOpen] = useState(false);

  const handleChange = (e) => {
    onChange({ ...filters, [e.target.name]: e.target.value });
  };

  const handleReset = () => {
    onChange({
      category: "",
      dateFrom: "",
      dateTo: "",
      minAmount: "",
      maxAmount: "",
      sortBy: "recent",
    });
  };

  const hasActive =
    filters.category ||
    filters.dateFrom ||
    filters.dateTo ||
    filters.minAmount ||
    filters.maxAmount;

  return (
    <div className="bg-white rounded-xl shadow p-5 space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800">Filters & Sort</h2>
        <div className="flex gap-2">
          {hasActive && (
            <button
              onClick={handleReset}
              className="text-sm text-red-500 hover:underline"
            >
              Clear
            </button>
          )}
          <button
            onClick={() => setOpen(!open)}
            className="text-sm text-indigo-600 hover:underline sm:hidden"
          >
            {open ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      <div
        className={`grid grid-cols-1 sm:grid-cols-3 gap-3 ${open ? "" : "hidden sm:grid"}`}
      >
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Category
          </label>
          <select
            name="category"
            value={filters.category}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          >
            <option value="">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            From Date
          </label>
          <input
            type="date"
            name="dateFrom"
            value={filters.dateFrom}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            To Date
          </label>
          <input
            type="date"
            name="dateTo"
            value={filters.dateTo}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Min Amount
          </label>
          <input
            type="number"
            name="minAmount"
            value={filters.minAmount}
            onChange={handleChange}
            min="0"
            placeholder="0"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Max Amount
          </label>
          <input
            type="number"
            name="maxAmount"
            value={filters.maxAmount}
            onChange={handleChange}
            min="0"
            placeholder="No limit"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Sort By
          </label>
          <select
            name="sortBy"
            value={filters.sortBy}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          >
            <option value="recent">Most Recent</option>
            <option value="oldest">Oldest First</option>
            <option value="highest">Highest Amount</option>
            <option value="lowest">Lowest Amount</option>
          </select>
        </div>
      </div>

      {/* Category quick-filter pills */}
      <div className="flex flex-wrap gap-2 pt-1">
        <button
          onClick={() => onChange({ ...filters, category: "" })}
          className={`px-3 py-1 rounded-full text-xs font-medium transition ${
            !filters.category
              ? "bg-indigo-600 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          All
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() =>
              onChange({
                ...filters,
                category: filters.category === c ? "" : c,
              })
            }
            className={`px-3 py-1 rounded-full text-xs font-medium transition`}
            style={
              filters.category === c
                ? { backgroundColor: CATEGORY_COLORS[c], color: "#fff" }
                : { backgroundColor: "#f3f4f6", color: "#4b5563" }
            }
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
