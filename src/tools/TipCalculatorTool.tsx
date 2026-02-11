import { useState } from 'react';

export default function TipCalculatorTool() {

const [bill, setBill] = useState(85);
const [tipPercent, setTipPercent] = useState(20);
const [people, setPeople] = useState(4);
const tip=bill*(tipPercent/100);const total=bill+tip;const perPerson=total/Math.max(people,1);const tipPerPerson=tip/Math.max(people,1);
return (<div><h2 className="text-2xl font-bold mb-4">Tip Calculator</h2>
<p className="text-gray-600 mb-6">Calculate tips and split bills.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Bill Amount</label>
<input type="number" value={bill} onChange={e=>setBill(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Tip Percentage</label>
<input type="number" value={tipPercent} onChange={e=>setTipPercent(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Number of People</label>
<input type="number" value={people} onChange={e=>setPeople(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Tip Amount</span><span className="font-bold">${(tip).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Total</span><span className="font-bold">${(total).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Per Person</span><span className="font-bold">${(perPerson).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Tip Per Person</span><span className="font-bold">${(tipPerPerson).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
