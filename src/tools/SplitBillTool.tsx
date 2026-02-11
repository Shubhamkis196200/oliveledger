import { useState } from 'react';

export default function SplitBillTool() {

const [total, setTotal] = useState(150);
const [tax, setTax] = useState(12);
const [tip, setTip] = useState(25);
const [people, setPeople] = useState(5);
const grandTotal=total+tax+tip;const perPerson=grandTotal/Math.max(people,1);const taxPct=total>0?(tax/total*100):0;const tipPct=total>0?(tip/total*100):0;
return (<div><h2 className="text-2xl font-bold mb-4">Split Bill Calculator</h2>
<p className="text-gray-600 mb-6">Split a bill with different items.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Total Bill</label>
<input type="number" value={total} onChange={e=>setTotal(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Tax Amount</label>
<input type="number" value={tax} onChange={e=>setTax(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Tip Amount</label>
<input type="number" value={tip} onChange={e=>setTip(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Number of People</label>
<input type="number" value={people} onChange={e=>setPeople(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Grand Total</span><span className="font-bold">${(grandTotal).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Per Person</span><span className="font-bold">${(perPerson).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Tax Rate</span><span className="font-bold">{(taxPct).toFixed(2)}%</span></div>
<div className="flex justify-between"><span className="text-gray-600">Tip Rate</span><span className="font-bold">{(tipPct).toFixed(2)}%</span></div>
</div></div></div></div>);
}
