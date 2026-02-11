import { useState } from 'react';

export default function EstimatedQuarterlyTool() {

const [income, setIncome] = useState(120000);
const [withholding, setWithholding] = useState(20000);
const [deductions, setDeductions] = useState(14600);
const [credits, setCredits] = useState(0);
const taxable=Math.max(0,income-deductions);const tax=taxable*0.22;const owed=Math.max(0,tax-withholding-credits);const quarterly=owed/4;const due=["Apr 15","Jun 15","Sep 15","Jan 15"];
return (<div><h2 className="text-2xl font-bold mb-4">Estimated Quarterly Tax</h2>
<p className="text-gray-600 mb-6">Calculate quarterly estimated tax payments.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Expected Annual Income</label>
<input type="number" value={income} onChange={e=>setIncome(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Total W-2 Withholding</label>
<input type="number" value={withholding} onChange={e=>setWithholding(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Deductions</label>
<input type="number" value={deductions} onChange={e=>setDeductions(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Tax Credits</label>
<input type="number" value={credits} onChange={e=>setCredits(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Estimated Tax</span><span className="font-bold">${(tax).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Less Withholding</span><span className="font-bold">${(withholding).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Total Owed</span><span className="font-bold">${(owed).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Quarterly Payment</span><span className="font-bold">${(quarterly).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
