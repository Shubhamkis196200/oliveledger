import { useState } from 'react';

export default function RoiTool() {

const [investment, setInvestment] = useState(50000);
const [returns, setReturns] = useState(72000);
const [years, setYears] = useState(3);
const gain=returns-investment;const roi=investment>0?(gain/investment*100):0;const annualized=investment>0?((Math.pow(returns/investment,1/Math.max(years,1))-1)*100):0;
return (<div><h2 className="text-2xl font-bold mb-4">ROI Calculator</h2>
<p className="text-gray-600 mb-6">Calculate Return on Investment.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Initial Investment</label>
<input type="number" value={investment} onChange={e=>setInvestment(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Total Returns</label>
<input type="number" value={returns} onChange={e=>setReturns(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Time Period (years)</label>
<input type="number" value={years} onChange={e=>setYears(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Net Gain</span><span className="font-bold">${(gain).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Total ROI</span><span className="font-bold">{(roi).toFixed(2)}%</span></div>
<div className="flex justify-between"><span className="text-gray-600">Annualized ROI</span><span className="font-bold">{(annualized).toFixed(2)}%</span></div>
</div></div></div></div>);
}
