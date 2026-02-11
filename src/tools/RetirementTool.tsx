import { useState } from 'react';

export default function RetirementTool() {

const [age, setAge] = useState(30);
const [retireAge, setRetireAge] = useState(65);
const [savings, setSavings] = useState(50000);
const [monthly, setMonthly] = useState(1000);
const [rate, setRate] = useState(7);
const [need, setNeed] = useState(60000);
const years=Math.max(retireAge-age,1);const r=rate/100/12;const n=years*12;const fv=savings*Math.pow(1+r,n)+monthly*(Math.pow(1+r,n)-1)/Math.max(r,0.0001);const needed=need*25;const gap=needed-fv;const onTrack=fv>=needed;
return (<div><h2 className="text-2xl font-bold mb-4">Retirement Calculator</h2>
<p className="text-gray-600 mb-6">Plan your retirement savings.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Current Age</label>
<input type="number" value={age} onChange={e=>setAge(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Retirement Age</label>
<input type="number" value={retireAge} onChange={e=>setRetireAge(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Current Savings</label>
<input type="number" value={savings} onChange={e=>setSavings(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Monthly Savings</label>
<input type="number" value={monthly} onChange={e=>setMonthly(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Expected Return (%)</label>
<input type="number" value={rate} onChange={e=>setRate(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Annual Retirement Need</label>
<input type="number" value={need} onChange={e=>setNeed(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Years to Retirement</span><span className="font-bold">{String(years)}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Projected Savings</span><span className="font-bold">${(fv).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Amount Needed (25x rule)</span><span className="font-bold">${(needed).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Gap</span><span className="font-bold">${(gap).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Status</span><span className="font-bold">{onTrack ? "On Track ✓" : "Need More Savings"}</span></div>
</div></div></div></div>);
}
