import { useState } from 'react';

export default function EstateTaxTool() {

const [estateValue, setEstateValue] = useState(5000000);
const [deductions, setDeductions] = useState(500000);
const exemption=13610000;const taxable=Math.max(0,estateValue-deductions-exemption);const tax=taxable*0.40;
return (<div><h2 className="text-2xl font-bold mb-4">Estate Tax Calculator</h2>
<p className="text-gray-600 mb-6">Estimate federal estate tax liability.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Gross Estate Value</label>
<input type="number" value={estateValue} onChange={e=>setEstateValue(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Deductions</label>
<input type="number" value={deductions} onChange={e=>setDeductions(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Taxable Estate</span><span className="font-bold">${(estateValue-deductions).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Exemption</span><span className="font-bold">${(exemption).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Taxable After Exemption</span><span className="font-bold">${(taxable).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Estate Tax</span><span className="font-bold">${(tax).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
