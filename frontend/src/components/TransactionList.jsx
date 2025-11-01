import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteTransaction } from "../store/transactionsSlice";

export default function TransactionList({ filters }) {
  const { items, status } = useSelector((s) => s.transactions);
  const dispatch = useDispatch();

  if (status === "loading") return <p>Loading...</p>;

  // 🧩 Apply filters
  const filteredItems = items.filter((t) => {
    const typeMatch =
      !filters.type || t.type.toLowerCase() === filters.type.toLowerCase();
    const categoryMatch =
      !filters.category ||
      t.category.toLowerCase() === filters.category.toLowerCase();
    const startDateMatch =
      !filters.startDate || new Date(t.date) >= new Date(filters.startDate);
    const endDateMatch =
      !filters.endDate || new Date(t.date) <= new Date(filters.endDate);
    return typeMatch && categoryMatch && startDateMatch && endDateMatch;
  });

  return (
    <div>
      <h3 className="text-lg font-medium mb-3 dark:text-slate-100">Transactions</h3>
      <ul className="space-y-3">
        {filteredItems.length > 0 ? (
          filteredItems.map((t) => (
            <li
              key={t._id}
              className="flex items-center justify-between p-3 rounded-md border bg-white dark:bg-slate-900"
            >
              <div>
                <div className="text-sm text-gray-500 dark:text-slate-300">
                  {t.category} • {new Date(t.date).toLocaleDateString()}
                </div>
                <div className="font-medium">
                  {t.description || (t.type === "income" ? "Income" : "Expense")}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div
                  className={
                    "px-3 py-1 rounded-md font-medium " +
                    (t.type === "income"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800")
                  }
                >
                  ₹{t.amount}
                </div>
                <button
                  onClick={() => dispatch(deleteTransaction(t._id))}
                  className="text-sm text-red-500 hover:underline"
                >
                  Delete
                </button>
              </div>
            </li>
          ))
        ) : (
          <p className="text-gray-500 dark:text-slate-400 text-center">
            No transactions found
          </p>
        )}
      </ul>
    </div>
  );
}
