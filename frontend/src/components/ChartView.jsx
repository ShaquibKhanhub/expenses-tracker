import React from 'react'
import { useSelector } from 'react-redux'
import { PieChart, Pie, Tooltip, ResponsiveContainer } from 'recharts'

export default function ChartView(){
  const items = useSelector(s=>s.transactions.items);
  const income = items.filter(i=>i.type==='income').reduce((a,b)=>a+(b.amount||0),0);
  const expense = items.filter(i=>i.type==='expense').reduce((a,b)=>a+(b.amount||0),0);
  const data = [{ name: 'Income', value: income }, { name: 'Expense', value: expense }];
  return (
    <div style={{ width: '100%', height: 240 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie dataKey="value" data={data} outerRadius={80} label />
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}