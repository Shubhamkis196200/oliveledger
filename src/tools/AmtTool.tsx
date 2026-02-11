import { useState } from 'react';

export default function AmtTool() {

const [regularIncome, setRegularIncome] = useState(250000);
const [stateLocalTax, setStateLocalTax] = useState(15000);
const [miscDeductions, setMiscDeductions] = useState(5000);
const amtIncome=regularIncome+stateLocalTax+miscDeductions;const exemption=85700;const amtBase=Math.max(0,amtIncome-exemption);const amtTax=Math.min(amtBase,232600)*0.26+Math.max(0,amtBase-232600)*0.28;const regularTax=regularIncome*0.24;const amt=Math.max(0,amtTax-regularTax);
return (<div><h2 className="text-2xl font-bold mb-4">AMT Calculator</h2>
<p className="text-gray-600 mb-6">Calculate Alternative Minimum Tax.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Taxable Income</label>
<input type="number" value={regularIncome} onChange={e=>setRegularIncome(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">State/Local Tax Deduction</label>
<input type="number" value={stateLocalTax} onChange={e=>setStateLocalTax(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Other AMT Preferences</label>
<input type="number" value={miscDeductions} onChange={e=>setMiscDeductions(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">AMT Income</span><span className="font-bold">${(amtIncome).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">AMT Exemption</span><span className="font-bold">${(exemption).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">AMT Tax</span><span className="font-bold">${(amtTax).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Regular Tax (est.)</span><span className="font-bold">${(regularTax).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Additional AMT Owed</span><span className="font-bold">${(amt).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
