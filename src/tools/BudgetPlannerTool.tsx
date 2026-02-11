import { useState } from 'react';

export default function BudgetPlannerTool() {

const [income, setIncome] = useState(6000);
const [housing, setHousing] = useState(1800);
const [food, setFood] = useState(500);
const [transport, setTransport] = useState(400);
const [utilities, setUtilities] = useState(200);
const [insurance, setInsurance] = useState(300);
const [savings, setSavings] = useState(600);
const totalExpenses=housing+food+transport+utilities+insurance;const remaining=income-totalExpenses-savings;const savingsRate=income>0?(savings/income*100):0;const expenseRate=income>0?(totalExpenses/income*100):0;
return (<div><h2 className="text-2xl font-bold mb-4">Budget Planner</h2>
<p className="text-gray-600 mb-6">Plan your monthly budget.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Monthly Income</label>
<input type="number" value={income} onChange={e=>setIncome(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Housing</label>
<input type="number" value={housing} onChange={e=>setHousing(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Food</label>
<input type="number" value={food} onChange={e=>setFood(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Transportation</label>
<input type="number" value={transport} onChange={e=>setTransport(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Utilities</label>
<input type="number" value={utilities} onChange={e=>setUtilities(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Insurance</label>
<input type="number" value={insurance} onChange={e=>setInsurance(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Savings Goal</label>
<input type="number" value={savings} onChange={e=>setSavings(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Total Expenses</span><span className="font-bold">${(totalExpenses).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Savings</span><span className="font-bold">${(savings).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Remaining</span><span className="font-bold">${(remaining).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Savings Rate</span><span className="font-bold">{(savingsRate).toFixed(2)}%</span></div>
<div className="flex justify-between"><span className="text-gray-600">Expense Ratio</span><span className="font-bold">{(expenseRate).toFixed(2)}%</span></div>
</div></div></div></div>);
}
