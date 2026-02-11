import { useState } from 'react';

export default function SavingsGoalTool() {

const [goal, setGoal] = useState(50000);
const [current, setCurrent] = useState(5000);
const [monthly, setMonthly] = useState(500);
const [rate, setRate] = useState(5);
const r=rate/100/12;const needed=goal-current;const months=r>0?Math.ceil(Math.log((needed*r/monthly)+1)/Math.log(1+r)):Math.ceil(needed/monthly);const totalContrib=months*monthly;const interest=totalContrib+current-needed+goal-totalContrib-current;const years=Math.floor(months/12);
return (<div><h2 className="text-2xl font-bold mb-4">Savings Goal Calculator</h2>
<p className="text-gray-600 mb-6">Plan to reach your savings goal.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Savings Goal</label>
<input type="number" value={goal} onChange={e=>setGoal(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Current Savings</label>
<input type="number" value={current} onChange={e=>setCurrent(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Monthly Contribution</label>
<input type="number" value={monthly} onChange={e=>setMonthly(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Annual Return (%)</label>
<input type="number" value={rate} onChange={e=>setRate(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Months to Goal</span><span className="font-bold">{String(months)}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Years</span><span className="font-bold">{String(years+" yrs "+(months%12)+" mo")}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Total Contributions</span><span className="font-bold">${(totalContrib).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Amount Needed</span><span className="font-bold">${(needed).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
