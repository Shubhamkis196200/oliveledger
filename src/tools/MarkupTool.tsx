import { useState } from 'react';

export default function MarkupTool() {

const [cost, setCost] = useState(50);
const [markup, setMarkup] = useState(60);
const markupAmt=cost*(markup/100);const sellPrice=cost+markupAmt;const margin=sellPrice>0?(markupAmt/sellPrice*100):0;
return (<div><h2 className="text-2xl font-bold mb-4">Markup Calculator</h2>
<p className="text-gray-600 mb-6">Calculate markup and selling price.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Cost Price</label>
<input type="number" value={cost} onChange={e=>setCost(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Markup (%)</label>
<input type="number" value={markup} onChange={e=>setMarkup(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Markup Amount</span><span className="font-bold">${(markupAmt).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Selling Price</span><span className="font-bold">${(sellPrice).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Profit Margin</span><span className="font-bold">{(margin).toFixed(2)}%</span></div>
</div></div></div></div>);
}
