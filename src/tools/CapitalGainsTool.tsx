import { useState } from 'react';

export default function CapitalGainsTool() {

const [purchasePrice, setPurchasePrice] = useState(10000);
const [salePrice, setSalePrice] = useState(15000);
const [holdingMonths, setHoldingMonths] = useState(18);
const gain=salePrice-purchasePrice;const rate=holdingMonths>12?0.15:0.22;const tax=Math.max(0,gain)*rate;
return (<div><h2 className="text-2xl font-bold mb-4">Capital Gains Calculator</h2>
<p className="text-gray-600 mb-6">Calculate taxes on investment gains.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Purchase Price</label>
<input type="number" value={purchasePrice} onChange={e=>setPurchasePrice(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Sale Price</label>
<input type="number" value={salePrice} onChange={e=>setSalePrice(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Holding Period (months)</label>
<input type="number" value={holdingMonths} onChange={e=>setHoldingMonths(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Gain</span><span className="font-bold">${(gain).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Tax Rate</span><span className="font-bold">{(rate*100).toFixed(2)}%</span></div>
<div className="flex justify-between"><span className="text-gray-600">Capital Gains Tax</span><span className="font-bold">${(tax).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Net Proceeds</span><span className="font-bold">${(salePrice-tax).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
