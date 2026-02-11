import { useState } from 'react';

export default function SalesCommissionTool() {

const [sales, setSales] = useState(500000);
const [rate, setRate] = useState(8);
const [bonus, setBonus] = useState(400000);
const [bonusRate, setBonusRate] = useState(2);
const commission=sales*(rate/100);const bonusAmt=sales>bonus?(sales-bonus)*(bonusRate/100):0;const total=commission+bonusAmt;const effective=sales>0?(total/sales*100):0;
return (<div><h2 className="text-2xl font-bold mb-4">Sales Commission Calculator</h2>
<p className="text-gray-600 mb-6">Calculate sales commissions.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Total Sales</label>
<input type="number" value={sales} onChange={e=>setSales(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Commission Rate (%)</label>
<input type="number" value={rate} onChange={e=>setRate(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Bonus Threshold</label>
<input type="number" value={bonus} onChange={e=>setBonus(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Bonus Rate (%)</label>
<input type="number" value={bonusRate} onChange={e=>setBonusRate(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Base Commission</span><span className="font-bold">${(commission).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Bonus</span><span className="font-bold">${(bonusAmt).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Total Compensation</span><span className="font-bold">${(total).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Effective Rate</span><span className="font-bold">{(effective).toFixed(2)}%</span></div>
</div></div></div></div>);
}
