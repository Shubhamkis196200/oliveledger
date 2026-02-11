import { useState } from 'react';

export default function RothConversionTool() {

const [amount, setAmount] = useState(50000);
const [currentRate, setCurrentRate] = useState(22);
const [futureRate, setFutureRate] = useState(32);
const [years, setYears] = useState(20);
const [growth, setGrowth] = useState(7);
const taxNow=amount*(currentRate/100);const afterConvert=amount-taxNow;const rothFV=afterConvert*Math.pow(1+growth/100,years);const tradFV=amount*Math.pow(1+growth/100,years);const tradAfterTax=tradFV*(1-futureRate/100);const benefit=rothFV-tradAfterTax;
return (<div><h2 className="text-2xl font-bold mb-4">Roth Conversion Calculator</h2>
<p className="text-gray-600 mb-6">Analyze Roth IRA conversion strategy.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Conversion Amount</label>
<input type="number" value={amount} onChange={e=>setAmount(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Current Tax Rate (%)</label>
<input type="number" value={currentRate} onChange={e=>setCurrentRate(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Expected Future Rate (%)</label>
<input type="number" value={futureRate} onChange={e=>setFutureRate(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Years Until Withdrawal</label>
<input type="number" value={years} onChange={e=>setYears(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Expected Growth (%)</label>
<input type="number" value={growth} onChange={e=>setGrowth(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Tax on Conversion</span><span className="font-bold">${(taxNow).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Roth Future Value</span><span className="font-bold">${(rothFV).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Traditional FV (after tax)</span><span className="font-bold">${(tradAfterTax).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Roth Advantage</span><span className="font-bold">${(benefit).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
