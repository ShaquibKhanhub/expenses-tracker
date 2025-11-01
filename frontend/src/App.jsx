import React, { useEffect, useState } from "react";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import Summary from "./components/Summary";
import ChartView from "./components/ChartView";
import { useDispatch } from "react-redux";
import { fetchTransactions } from "./store/transactionsSlice";
import ThemeToggle from "./components/ThemeToggle";
import Filters from "./components/Filters"; 

export default function App() {
  const dispatch = useDispatch();
  const [filters, setFilters] = useState({});

  useEffect(() => {
    dispatch(fetchTransactions());
  }, [dispatch]);

  const handleFilterChange = (filters) => {
    setFilters(filters);
   
    console.log("Filters applied:", filters);
  };

  return (
    <div className="min-h-screen py-8 px-4 md:px-10">
      <div className="max-w-5xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold dark:text-slate-100">Expense Tracker</h1>
          <div className="flex items-center gap-3">
            <ThemeToggle />
          </div>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT */}
          <section className="lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-slate-800 shadow-sm rounded-lg p-4">
              <Summary />
            </div>

            <div className="bg-white dark:bg-slate-800 shadow-sm rounded-lg p-4">
              <ChartView />
            </div>

            <div className="bg-white dark:bg-slate-800 shadow-sm rounded-lg p-4">
              <TransactionForm />
            </div>

            <div className="bg-white dark:bg-slate-800 shadow-sm rounded-lg p-4">
              <TransactionList filters={filters} />
            </div>
          </section>

          {/* RIGHT */}
          <aside className="space-y-4">
            <div className="bg-white dark:bg-slate-800 shadow-sm rounded-lg p-4">
              <h3 className="text-lg font-medium mb-2 dark:text-slate-100">Filters</h3>
             
               <Filters onFilterChange={setFilters} />
            </div>

          
          </aside>
        </main>
      </div>
    </div>
  );
}
