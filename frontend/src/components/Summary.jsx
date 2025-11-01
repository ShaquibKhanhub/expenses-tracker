import React from 'react'
import { useSelector } from 'react-redux'

export default function Summary(){
  const items = useSelector(s=>s.transactions.items);
  const income = items.filter(i=>i.type==='income').reduce((a,b)=>a+(b.amount||0),0);
  const expense = items.filter(i=>i.type==='expense').reduce((a,b)=>a+(b.amount||0),0);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="p-4 rounded-md border bg-white dark:bg-slate-900">
        <div className="text-sm text-gray-500 dark:text-slate-300">Total Income</div>
        <div className="text-xl font-semibold dark:text-slate-100">₹{income}</div>
      </div>
      <div className="p-4 rounded-md border bg-white dark:bg-slate-900">
        <div className="text-sm text-gray-500 dark:text-slate-300">Total Expense</div>
        <div className="text-xl font-semibold dark:text-slate-100">₹{expense}</div>
      </div>
      <div className="p-4 rounded-md border bg-white dark:bg-slate-900">
        <div className="text-sm text-gray-500 dark:text-slate-300">Balance</div>
        <div className="text-xl font-semibold dark:text-slate-100">₹{income - expense}</div>
      </div>
    </div>
  )
}