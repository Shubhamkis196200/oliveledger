import { useState } from 'react';

export default function NpvTool() {

const [initial, setInitial] = useState(100000);
const [cf1, setCf1] = useState(30000);
const [cf2, setCf2] = useState(35000);
const [cf3, setCf3] = useState(40000);
const [cf4, setCf4] = useState(45000);
const [rate, setRate] = useState(10);
const cfs=[cf1,cf2,cf3,cf4];const r=rate/100;let npv=-initial;cfs.forEach((cf,i)=>{npv+=cf/Math.pow(1+r,i+1);});const pi=(npv+initial)/Math.max(initial,1);
return (<div><h2 className="text-2xl font-bold mb-4">NPV Calculator</h2>
<p className="text-gray-600 mb-6">Calculate Net Present Value.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Initial Investment</label>
<input type="number" value={initial} onChange={e=>setInitial(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Year 1 Cash Flow</label>
<input type="number" value={cf1} onChange={e=>setCf1(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Year 2 Cash Flow</label>
<input type="number" value={cf2} onChange={e=>setCf2(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Year 3 Cash Flow</label>
<input type="number" value={cf3} onChange={e=>setCf3(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Year 4 Cash Flow</label>
<input type="number" value={cf4} onChange={e=>setCf4(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Discount Rate (%)</label>
<input type="number" value={rate} onChange={e=>setRate(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">NPV</span><span className="font-bold">${(npv).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Profitability Index</span><span className="font-bold">{String(pi.toFixed(2))}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Decision</span><span className="font-bold">{npv > 0 ? "Accept" : "Reject"}</span></div>
</div></div></div></div>);
}
