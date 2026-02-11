import { useState } from 'react';

export default function DepreciationTool() {

const [cost, setCost] = useState(50000);
const [salvage, setSalvage] = useState(5000);
const [life, setLife] = useState(7);
const annual=(cost-salvage)/Math.max(life,1);const monthly=annual/12;
return (<div><h2 className="text-2xl font-bold mb-4">Depreciation Calculator</h2>
<p className="text-gray-600 mb-6">Calculate asset depreciation (straight-line & MACRS).</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Asset Cost</label>
<input type="number" value={cost} onChange={e=>setCost(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Salvage Value</label>
<input type="number" value={salvage} onChange={e=>setSalvage(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Useful Life (years)</label>
<input type="number" value={life} onChange={e=>setLife(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Annual Depreciation</span><span className="font-bold">${(annual).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Monthly Depreciation</span><span className="font-bold">${(monthly).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Total Depreciation</span><span className="font-bold">${(cost-salvage).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
