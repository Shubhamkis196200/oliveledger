import { useState } from 'react';

export default function BreakEvenTool() {

const [fixedCosts, setFixedCosts] = useState(50000);
const [pricePerUnit, setPricePerUnit] = useState(50);
const [variableCost, setVariableCost] = useState(30);
const contribution=pricePerUnit-variableCost;const breakEvenUnits=contribution>0?Math.ceil(fixedCosts/contribution):Infinity;const breakEvenRevenue=breakEvenUnits*pricePerUnit;const margin=pricePerUnit>0?(contribution/pricePerUnit*100):0;
return (<div><h2 className="text-2xl font-bold mb-4">Break-Even Analysis</h2>
<p className="text-gray-600 mb-6">Find your break-even point.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Fixed Costs</label>
<input type="number" value={fixedCosts} onChange={e=>setFixedCosts(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Price Per Unit</label>
<input type="number" value={pricePerUnit} onChange={e=>setPricePerUnit(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Variable Cost Per Unit</label>
<input type="number" value={variableCost} onChange={e=>setVariableCost(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Contribution Margin</span><span className="font-bold">${(contribution).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Break-Even Units</span><span className="font-bold">{String(breakEvenUnits)}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Break-Even Revenue</span><span className="font-bold">${(breakEvenRevenue).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Margin %</span><span className="font-bold">{(margin).toFixed(2)}%</span></div>
</div></div></div></div>);
}
