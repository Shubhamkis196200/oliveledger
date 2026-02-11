import { useState } from 'react';

export default function CurrencyConverterTool() {

const [amount, setAmount] = useState(1000);
const [fromRate, setFromRate] = useState(1);
const [toRate, setToRate] = useState(0.85);
const inUSD=amount/Math.max(fromRate,0.001);const converted=inUSD*toRate;const rate=toRate/Math.max(fromRate,0.001);
return (<div><h2 className="text-2xl font-bold mb-4">Currency Converter</h2>
<p className="text-gray-600 mb-6">Convert between currencies (approximate rates).</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
<input type="number" value={amount} onChange={e=>setAmount(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">From Currency Rate (USD=1)</label>
<input type="number" value={fromRate} onChange={e=>setFromRate(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">To Currency Rate</label>
<input type="number" value={toRate} onChange={e=>setToRate(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Converted Amount</span><span className="font-bold">${(converted).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Exchange Rate</span><span className="font-bold">{String(rate.toFixed(4))}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Inverse Rate</span><span className="font-bold">{String((1/Math.max(rate,0.001)).toFixed(4))}</span></div>
</div></div></div></div>);
}
