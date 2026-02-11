import { useState } from 'react';

export default function FourO1kTool() {

const [salary, setSalary] = useState(90000);
const [contribution, setContribution] = useState(10);
const [age, setAge] = useState(40);
const [employerMatch, setEmployerMatch] = useState(50);
const [matchLimit, setMatchLimit] = useState(6);
const limit=age>=50?30500:23000;const annual=salary*(contribution/100);const actual=Math.min(annual,limit);const matchable=Math.min(contribution,matchLimit)/100*salary;const match=matchable*(employerMatch/100);const total=actual+match;const taxSavings=actual*0.22;
return (<div><h2 className="text-2xl font-bold mb-4">401(k) Contribution Calculator</h2>
<p className="text-gray-600 mb-6">Optimize your 401(k) contributions.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Annual Salary</label>
<input type="number" value={salary} onChange={e=>setSalary(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Contribution %</label>
<input type="number" value={contribution} onChange={e=>setContribution(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Your Age</label>
<input type="number" value={age} onChange={e=>setAge(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Employer Match %</label>
<input type="number" value={employerMatch} onChange={e=>setEmployerMatch(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Match Up To (%)</label>
<input type="number" value={matchLimit} onChange={e=>setMatchLimit(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Your Contribution</span><span className="font-bold">${(actual).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Employer Match</span><span className="font-bold">${(match).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Total Annual</span><span className="font-bold">${(total).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Tax Savings</span><span className="font-bold">${(taxSavings).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Monthly Contribution</span><span className="font-bold">${(actual/12).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
