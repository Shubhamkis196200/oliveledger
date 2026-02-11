import { useState } from 'react';

export default function SelfEmploymentTaxTool() {

const [netIncome, setNetIncome] = useState(80000);
const taxableBase=netIncome*0.9235;const ssTax=Math.min(taxableBase,168600)*0.124;const medTax=taxableBase*0.029;const addMed=Math.max(0,taxableBase-200000)*0.009;const total=ssTax+medTax+addMed;
return (<div><h2 className="text-2xl font-bold mb-4">Self-Employment Tax Calculator</h2>
<p className="text-gray-600 mb-6">Calculate SE tax on business income.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Net Self-Employment Income</label>
<input type="number" value={netIncome} onChange={e=>setNetIncome(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Taxable SE Base</span><span className="font-bold">${(taxableBase).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Social Security Tax</span><span className="font-bold">${(ssTax).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Medicare Tax</span><span className="font-bold">${(medTax).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Additional Medicare</span><span className="font-bold">${(addMed).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Total SE Tax</span><span className="font-bold">${(total).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
