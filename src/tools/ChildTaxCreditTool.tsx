import { useState } from 'react';

export default function ChildTaxCreditTool() {

const [children, setChildren] = useState(2);
const [income, setIncome] = useState(100000);
const [filing, setFiling] = useState(2);
const creditPerChild=2000;const totalCredit=children*creditPerChild;const threshold=filing===2?400000:200000;const phaseout=Math.max(0,Math.floor((income-threshold)/1000))*50;const credit=Math.max(0,totalCredit-phaseout);const refundable=Math.min(credit,children*1700);
return (<div><h2 className="text-2xl font-bold mb-4">Child Tax Credit Calculator</h2>
<p className="text-gray-600 mb-6">Calculate your child tax credit.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Number of Children (under 17)</label>
<input type="number" value={children} onChange={e=>setChildren(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Adjusted Gross Income</label>
<input type="number" value={income} onChange={e=>setIncome(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Filing Status (1=single, 2=joint)</label>
<input type="number" value={filing} onChange={e=>setFiling(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Total Credit</span><span className="font-bold">${(totalCredit).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Phaseout</span><span className="font-bold">${(phaseout).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Available Credit</span><span className="font-bold">${(credit).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Refundable Portion</span><span className="font-bold">${(refundable).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
