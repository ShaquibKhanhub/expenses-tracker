import React, { useState, useEffect } from "react";


const Filters = ({ onFilterChange }) => {
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const incomeCategories = ["Salary", "Investment", "Freelance", "Other"];
  const expenseCategories = ["Food", "Travel", "Shopping", "Bills", "Other"];

  const handleClear = () => {
    setType("");
    setCategory("");
    setStartDate("");
    setEndDate("");
    onFilterChange({});
  };

  useEffect(() => {
    onFilterChange({
      type,
      category,
      startDate,
      endDate,
    });
  }, [type, category, startDate, endDate]);

  const availableCategories =
    type === "Income"
      ? incomeCategories
      : type === "Expense"
      ? expenseCategories
      : [];

  return (
    <div className="bg-white shadow-md rounded-xl p-4 flex flex-wrap gap-4 items-end dark:bg-slate-800">
      {/* Type */}
      <div className="flex flex-col">
        <label className="text-sm font-medium text-gray-600 mb-1 dark:text-slate-100">Type</label>
        <select
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            setCategory("");
          }}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
        >
          <option value="">All</option>
          <option value="Income">Income</option>
          <option value="Expense">Expense</option>
        </select>
      </div>

      {/* Category */}
      <div className="flex flex-col">
        <label className="text-sm font-medium text-gray-600 mb-1 dark:text-slate-100">
          Category
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          disabled={!type}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 disabled:opacity-50"
        >
          <option value="">All</option>
          {availableCategories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Start Date */}
      <div className="flex flex-col ">
        <label className="text-sm font-medium text-gray-600 mb-1 dark:text-slate-100">
          Start Date
        </label>
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* End Date */}
      <div className="flex flex-col dark:text-slate-100">
        <label className="text-sm font-medium text-gray-600 mb-1 dark:text-slate-100">
          End Date
        </label>
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 dark:text-black"
        />
      </div>

      {/* Clear */}
      <button
        onClick={handleClear}
        className="ml-auto bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg"
      >
        Clear Filters
      </button>
    </div>
  );
};

export default Filters;
