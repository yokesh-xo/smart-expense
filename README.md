# Smart Expense Tracker

A smart expense tracking application built with React JS that allows users to track daily expenses by category, filter and analyze them over time, and visualize spending using charts. Data is persisted using localStorage.

## Tech Stack

- **React JS** — UI framework
- **TailwindCSS** — Styling
- **Recharts** — Charts (Pie & Bar)
- **localStorage** — Data persistence
- **Vite** — Build tool

## Features

- **Expense Entry** — Add expenses with amount, category, date, and note
- **Predefined Categories** — Food, Travel, Bills, Shopping, Entertainment, Health, Others
- **Category-wise Tracking** — Total spent per category with percentage breakdown
- **Filters & Sorting** — Filter by date range, category, or amount range; sort by recent/oldest/highest/lowest
- **Quick Filter Pills** — One-click category filtering
- **Charts** — Pie chart and bar chart showing category-wise expense distribution (toggle between views)
- **Delete Expenses** — Remove any expense entry
- **Persistent Data** — All data saved to localStorage across sessions
- **Responsive Design** — Works on desktop and mobile

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── main.jsx                  # Entry point
├── App.jsx                   # Main app with state management & layout
├── index.css                 # Tailwind imports
├── expenseUtils.js           # Categories, colors, localStorage helpers
└── components/
    ├── ExpenseForm.jsx       # Add expense form
    ├── ExpenseList.jsx       # Expense list grouped by date
    ├── Filters.jsx           # Filter & sort controls
    ├── Summary.jsx           # Total & category breakdown
    └── Charts.jsx            # Pie & bar chart visualization
```
