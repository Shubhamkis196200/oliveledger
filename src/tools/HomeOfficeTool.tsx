import { useState } from 'react';

export default function HomeOfficeTool() {

const [sqft, setSqft] = useState(200);
const [homeSqft, setHomeSqft] = useState(1500);
const [rent, setRent] = useState(2000);
const [utilities, setUtilities] = useState(300);
const [internet, setInternet] = useState(80);
const pct=sqft/Math.max(homeSqft,1);const simplified=Math.min(sqft,300)*5;const actual=(rent+utilities+internet)*12*pct;const better=actual>simplified?actual:simplified;const method=actual>simplified?"Actual":"Simplified";
return (<div><h2 className="text-2xl font-bold mb-4">Home Office Deduction</h2>
<p className="text-gray-600 mb-6">Calculate your home office deduction.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Office Square Footage</label>
<input type="number" value={sqft} onChange={e=>setSqft(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Total Home Sq Ft</label>
<input type="number" value={homeSqft} onChange={e=>setHomeSqft(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Monthly Rent/Mortgage</label>
<input type="number" value={rent} onChange={e=>setRent(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Monthly Utilities</label>
<input type="number" value={utilities} onChange={e=>setUtilities(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Monthly Internet</label>
<input type="number" value={internet} onChange={e=>setInternet(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Business %</span><span className="font-bold">{(pct*100).toFixed(2)}%</span></div>
<div className="flex justify-between"><span className="text-gray-600">Simplified Method</span><span className="font-bold">${(simplified).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Actual Method</span><span className="font-bold">${(actual).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Best Method</span><span className="font-bold">{String(method+" = $"+better.toFixed(2))}</span></div>
</div></div></div></div>);
}
