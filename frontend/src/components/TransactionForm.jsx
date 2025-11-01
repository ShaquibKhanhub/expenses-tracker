import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTransaction } from "../store/transactionsSlice";

export default function TransactionForm() {
  const [showModal, setShowModal] = useState(false);
  const [type, setType] = useState("expense");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const dispatch = useDispatch();

  const submit = async (e) => {
    e.preventDefault();
    if (!amount) return alert("Enter amount");
    dispatch(
      addTransaction({
        type,
        amount: Number(amount),
        description,
        category: category || "uncategorized",
        date,
      })
    );
    setAmount("");
    setDescription("");
    setCategory("");
    setShowModal(false);
  };

  return (
    <div className="flex flex-col items-end">
      {/* Button to open modal */}
      <button
        onClick={() => setShowModal(true)}
        className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition dark:text-slate-100"
      >
        + Add Transaction
      </button>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 w-full max-w-md relative animate-fadeIn">
            {/* Close button */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 dark:hover:text-white text-xl"
            >
              ×
            </button>

            <h2 className="text-xl font-semibold mb-4 text-center dark:text-slate-100">
              Add New Transaction
            </h2>

            <form onSubmit={submit} className="space-y-4">
              <div>
                <label className="block text-sm mb-1 dark:text-slate-100">Type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full rounded-md border px-3 py-2 bg-white dark:bg-slate-900 dark:text-slate-100"
                >
                  <option value="expense dark:text-slate-100">Expense</option>
                  <option value="income dark:text-slate-100">Income</option>
                </select>
              </div>

              <div>
                <label className="block text-sm mb-1 dark:text-slate-100">Amount</label>
                <input
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  type="number"
                  className="w-full rounded-md border px-3 py-2 bg-white dark:bg-slate-900 dark:text-slate-100"
                  placeholder="Enter amount"
                />
              </div>

              <div>
                <label className="block text-sm mb-1 dark:text-slate-100">Category</label>
                <input
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-md border px-3 py-2 bg-white dark:bg-slate-900 dark:text-slate-100"
                  placeholder="Enter category"
                />
              </div>

              <div>
                <label className="block text-sm mb-1 dark:text-slate-100">Description</label>
                <input
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-md border px-3 py-2 bg-white dark:bg-slate-900 dark:text-slate-100"
                  placeholder="Enter description"
                />
              </div>

              <div>
                <label className="block text-sm mb-1 dark:text-slate-100">Date</label>
                <input
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  type="date"
                  className="w-full rounded-md border px-3 py-2 bg-white dark:bg-slate-900  dark:text-red-100"
                  placeholder="Enter date"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-md border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-slate-700 transition dark:text-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition"
                >
                  Add
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
