import { useState } from 'react';

export default function QbiDeductionTool() {

const [qbi, setQbi] = useState(120000);
const [taxableIncome, setTaxableIncome] = useState(150000);
const [w2Wages, setW2Wages] = useState(40000);
const threshold=191950;const basicDeduction=qbi*0.20;const wageLimit=Math.max(w2Wages*0.50,w2Wages*0.25+0);const deduction=taxableIncome<=threshold?basicDeduction:Math.min(basicDeduction,wageLimit);
return (<div><h2 className="text-2xl font-bold mb-4">QBI Deduction Calculator</h2>
<p className="text-gray-600 mb-6">Calculate Qualified Business Income deduction.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Qualified Business Income</label>
<input type="number" value={qbi} onChange={e=>setQbi(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Taxable Income</label>
<input type="number" value={taxableIncome} onChange={e=>setTaxableIncome(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">W-2 Wages Paid</label>
<input type="number" value={w2Wages} onChange={e=>setW2Wages(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">20% of QBI</span><span className="font-bold">${(basicDeduction).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">W-2 Wage Limit</span><span className="font-bold">${(wageLimit).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">QBI Deduction</span><span className="font-bold">${(deduction).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Tax Savings (est.)</span><span className="font-bold">${(deduction*0.24).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
