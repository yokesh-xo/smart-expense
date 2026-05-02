import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";
import { useState } from "react";
import { CATEGORIES, CATEGORY_COLORS } from "../expenseUtils";

export default function Charts({ expenses }) {
  const [view, setView] = useState("pie");

  const byCategory = {};
  for (const c of CATEGORIES) byCategory[c] = 0;
  for (const e of expenses)
    byCategory[e.category] = (byCategory[e.category] || 0) + e.amount;

  const data = CATEGORIES.filter((c) => byCategory[c] > 0).map((c) => ({
    name: c,
    value: parseFloat(byCategory[c].toFixed(2)),
  }));

  if (data.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow p-8 text-center text-gray-400">
        Add expenses to see charts
      </div>
    );
  }

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const d = payload[0];
      return (
        <div className="bg-white shadow-lg rounded-lg px-3 py-2 border text-sm">
          <p
            className="font-medium"
            style={{ color: CATEGORY_COLORS[d.name || d.payload?.name] }}
          >
            {d.name || d.payload?.name}
          </p>
          <p className="text-gray-600">₹{d.value.toFixed(2)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-xl shadow p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800">Spending Chart</h2>
        <div className="flex bg-gray-100 rounded-lg p-0.5">
          <button
            onClick={() => setView("pie")}
            className={`px-3 py-1 rounded-md text-xs font-medium transition ${
              view === "pie"
                ? "bg-white shadow text-indigo-600"
                : "text-gray-500"
            }`}
          >
            Pie
          </button>
          <button
            onClick={() => setView("bar")}
            className={`px-3 py-1 rounded-md text-xs font-medium transition ${
              view === "bar"
                ? "bg-white shadow text-indigo-600"
                : "text-gray-500"
            }`}
          >
            Bar
          </button>
        </div>
      </div>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          {view === "pie" ? (
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                outerRadius={100}
                innerRadius={50}
                dataKey="value"
                paddingAngle={2}
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
              >
                {data.map((entry) => (
                  <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          ) : (
            <BarChart
              data={data}
              margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {data.map((entry) => (
                  <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name]} />
                ))}
              </Bar>
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
