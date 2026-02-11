import { useState } from 'react';

export default function IraTool() {

const [age, setAge] = useState(35);
const [income, setIncome] = useState(80000);
const [type, setType] = useState(1);
const limit=age>=50?8000:7000;const rothPhaseout=type===2?(income>161000?Math.max(0,limit*(1-(income-146000)/15000)):limit):limit;const deductible=type===1?(income>87000?Math.max(0,limit*(1-(income-73000)/14000)):limit):0;const contribution=type===2?Math.max(0,rothPhaseout):limit;
return (<div><h2 className="text-2xl font-bold mb-4">IRA Contribution Calculator</h2>
<p className="text-gray-600 mb-6">Calculate IRA contribution limits and benefits.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Your Age</label>
<input type="number" value={age} onChange={e=>setAge(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">MAGI</label>
<input type="number" value={income} onChange={e=>setIncome(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">IRA Type (1=Traditional,2=Roth)</label>
<input type="number" value={type} onChange={e=>setType(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Contribution Limit</span><span className="font-bold">${(limit).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Max Contribution</span><span className="font-bold">${(contribution).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Tax Deduction</span><span className="font-bold">${(deductible).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Tax Savings (est.)</span><span className="font-bold">${(deductible*0.22).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
