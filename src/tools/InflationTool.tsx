import { useState } from 'react';

export default function InflationTool() {

const [amount, setAmount] = useState(100000);
const [rate, setRate] = useState(3);
const [years, setYears] = useState(20);
const futureValue=amount*Math.pow(1+rate/100,years);const purchasingPower=amount/Math.pow(1+rate/100,years);const totalInflation=(Math.pow(1+rate/100,years)-1)*100;
return (<div><h2 className="text-2xl font-bold mb-4">Inflation Calculator</h2>
<p className="text-gray-600 mb-6">Calculate the impact of inflation.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Current Amount</label>
<input type="number" value={amount} onChange={e=>setAmount(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Inflation Rate (%)</label>
<input type="number" value={rate} onChange={e=>setRate(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Years</label>
<input type="number" value={years} onChange={e=>setYears(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Future Cost</span><span className="font-bold">${(futureValue).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Purchasing Power of $100000</span><span className="font-bold">${(purchasingPower).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Total Inflation</span><span className="font-bold">{(totalInflation).toFixed(2)}%</span></div>
</div></div></div></div>);
}
