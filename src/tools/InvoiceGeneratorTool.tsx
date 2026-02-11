import { useState } from 'react';

export default function InvoiceGeneratorTool() {

const [rate, setRate] = useState(150);
const [hours, setHours] = useState(40);
const [taxRate, setTaxRate] = useState(0);
const [discount, setDiscount] = useState(0);
const subtotal=rate*hours;const discountAmt=subtotal*(discount/100);const afterDiscount=subtotal-discountAmt;const tax=afterDiscount*(taxRate/100);const total=afterDiscount+tax;
return (<div><h2 className="text-2xl font-bold mb-4">Invoice Generator</h2>
<p className="text-gray-600 mb-6">Generate a simple invoice summary.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Hourly Rate</label>
<input type="number" value={rate} onChange={e=>setRate(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Hours Worked</label>
<input type="number" value={hours} onChange={e=>setHours(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Tax Rate (%)</label>
<input type="number" value={taxRate} onChange={e=>setTaxRate(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Discount (%)</label>
<input type="number" value={discount} onChange={e=>setDiscount(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Subtotal</span><span className="font-bold">${(subtotal).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Discount</span><span className="font-bold">${(discountAmt).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Tax</span><span className="font-bold">${(tax).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Total Due</span><span className="font-bold">${(total).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
