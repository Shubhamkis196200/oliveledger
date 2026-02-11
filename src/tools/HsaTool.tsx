import { useState } from 'react';

export default function HsaTool() {

const [age, setAge] = useState(35);
const [coverage, setCoverage] = useState(1);
const [contribution, setContribution] = useState(3500);
const [taxRate, setTaxRate] = useState(22);
const limit=coverage===2?8300:4150;const catchup=age>=55?1000:0;const maxContrib=limit+catchup;const actual=Math.min(contribution,maxContrib);const taxSavings=actual*(taxRate/100);const ficaSavings=actual*0.0765;
return (<div><h2 className="text-2xl font-bold mb-4">HSA Calculator</h2>
<p className="text-gray-600 mb-6">Calculate HSA contribution limits and tax savings.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Your Age</label>
<input type="number" value={age} onChange={e=>setAge(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Coverage (1=self,2=family)</label>
<input type="number" value={coverage} onChange={e=>setCoverage(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Planned Contribution</label>
<input type="number" value={contribution} onChange={e=>setContribution(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Marginal Tax Rate (%)</label>
<input type="number" value={taxRate} onChange={e=>setTaxRate(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Contribution Limit</span><span className="font-bold">${(maxContrib).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Your Contribution</span><span className="font-bold">${(actual).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Income Tax Savings</span><span className="font-bold">${(taxSavings).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">FICA Savings</span><span className="font-bold">${(ficaSavings).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Total Tax Benefit</span><span className="font-bold">${(taxSavings+ficaSavings).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
