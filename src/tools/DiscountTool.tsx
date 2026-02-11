import { useState } from 'react';

export default function DiscountTool() {

const [original, setOriginal] = useState(200);
const [discount, setDiscount] = useState(25);
const [tax, setTax] = useState(8);
const savings=original*(discount/100);const salePrice=original-savings;const taxAmt=salePrice*(tax/100);const total=salePrice+taxAmt;
return (<div><h2 className="text-2xl font-bold mb-4">Discount Calculator</h2>
<p className="text-gray-600 mb-6">Calculate savings from discounts.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Original Price</label>
<input type="number" value={original} onChange={e=>setOriginal(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Discount (%)</label>
<input type="number" value={discount} onChange={e=>setDiscount(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Tax Rate (%)</label>
<input type="number" value={tax} onChange={e=>setTax(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Savings</span><span className="font-bold">${(savings).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Sale Price</span><span className="font-bold">${(salePrice).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Tax</span><span className="font-bold">${(taxAmt).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Total After Tax</span><span className="font-bold">${(total).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
