import { useState } from 'react';

export default function EitcTool() {

const [earnedIncome, setEarnedIncome] = useState(30000);
const [children, setChildren] = useState(2);
const [filing, setFiling] = useState(1);
const maxEITC=[632,4213,6960,7830];const c=Math.min(children,3);const max=maxEITC[c];const phaseoutStart=filing===2?[17250,21380,21380,21380]:[10330,21380,21380,21380];const rate=[0.0765,0.34,0.40,0.45];const earned=Math.min(earnedIncome*rate[c],max);const po=Math.max(0,(earnedIncome-phaseoutStart[c])*rate[c]);const credit=Math.max(0,Math.min(earned,max)-po);
return (<div><h2 className="text-2xl font-bold mb-4">EITC Calculator</h2>
<p className="text-gray-600 mb-6">Calculate Earned Income Tax Credit.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Earned Income</label>
<input type="number" value={earnedIncome} onChange={e=>setEarnedIncome(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Number of Children</label>
<input type="number" value={children} onChange={e=>setChildren(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Filing Status (1=single, 2=joint)</label>
<input type="number" value={filing} onChange={e=>setFiling(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Max EITC</span><span className="font-bold">${(max).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Earned Credit</span><span className="font-bold">${(earned).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Phaseout</span><span className="font-bold">${(po).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">EITC Amount</span><span className="font-bold">${(credit).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
