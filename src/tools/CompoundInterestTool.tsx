import { useState } from 'react';

export default function CompoundInterestTool() {

const [principal, setPrincipal] = useState(10000);
const [monthly, setMonthly] = useState(500);
const [rate, setRate] = useState(7);
const [years, setYears] = useState(30);
const r=rate/100/12;const n=years*12;const fv=principal*Math.pow(1+r,n)+monthly*(Math.pow(1+r,n)-1)/Math.max(r,0.0001);const totalContrib=principal+monthly*n;const interest=fv-totalContrib;
return (<div><h2 className="text-2xl font-bold mb-4">Compound Interest Calculator</h2>
<p className="text-gray-600 mb-6">See the power of compound interest.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Initial Investment</label>
<input type="number" value={principal} onChange={e=>setPrincipal(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Monthly Contribution</label>
<input type="number" value={monthly} onChange={e=>setMonthly(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Annual Rate (%)</label>
<input type="number" value={rate} onChange={e=>setRate(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Years</label>
<input type="number" value={years} onChange={e=>setYears(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Future Value</span><span className="font-bold">${(fv).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Total Contributed</span><span className="font-bold">${(totalContrib).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Interest Earned</span><span className="font-bold">${(interest).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Growth Multiple</span><span className="font-bold">{String((fv/Math.max(totalContrib,1)).toFixed(2)+"x")}</span></div>
</div></div></div></div>);
}
