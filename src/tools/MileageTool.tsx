import { useState } from 'react';

export default function MileageTool() {

const [miles, setMiles] = useState(12000);
const [gasPrice, setGasPrice] = useState(3.50);
const [mpg, setMpg] = useState(25);
const irsRate=0.67;const standard=miles*irsRate;const actualGas=miles/Math.max(mpg,1)*gasPrice;const insurance=1200;const maintenance=800;const actualTotal=actualGas+insurance+maintenance;const better=standard>actualTotal?"Standard Mileage":"Actual Expense";
return (<div><h2 className="text-2xl font-bold mb-4">Mileage Deduction Calculator</h2>
<p className="text-gray-600 mb-6">Calculate vehicle mileage tax deduction.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Business Miles</label>
<input type="number" value={miles} onChange={e=>setMiles(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Avg Gas Price/Gallon</label>
<input type="number" value={gasPrice} onChange={e=>setGasPrice(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Vehicle MPG</label>
<input type="number" value={mpg} onChange={e=>setMpg(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Standard Mileage</span><span className="font-bold">${(standard).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Actual Expenses (est.)</span><span className="font-bold">${(actualTotal).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Better Method</span><span className="font-bold">{String(better)}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Tax Savings (22% bracket)</span><span className="font-bold">${(Math.max(standard,actualTotal)*0.22).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
