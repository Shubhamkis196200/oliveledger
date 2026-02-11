import { useState } from 'react';

export default function W2EstimatorTool() {

const [salary, setSalary] = useState(65000);
const [allowances, setAllowances] = useState(1);
const fedWithhold = Math.max(0, (salary - allowances * 4300) * 0.22);
const ssWithhold = Math.min(salary, 168600) * 0.062;
const mediWithhold = salary * 0.0145;
const stateWithhold = salary * 0.05;
const totalWithhold = fedWithhold + ssWithhold + mediWithhold + stateWithhold;
return (<div><h2 className="text-2xl font-bold mb-4">W-2 Estimator</h2>
<p className="text-gray-600 mb-6">Estimate your W-2 wage and tax withholding summary.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Annual Salary</label>
<input type="number" value={salary} onChange={e=>setSalary(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Allowances</label>
<input type="number" value={allowances} onChange={e=>setAllowances(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Estimated W-2 Summary</h3>
<div className="space-y-2">
<div className="flex justify-between"><span>Federal Withholding</span><span className="font-bold">${fedWithhold.toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span>Social Security</span><span className="font-bold">${ssWithhold.toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span>Medicare</span><span className="font-bold">${mediWithhold.toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span>State (est. 5%)</span><span className="font-bold">${stateWithhold.toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<hr className="my-2"/>
<div className="flex justify-between"><span className="font-semibold">Total Withheld</span><span className="font-bold text-red-600">${totalWithhold.toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="font-semibold">Net Pay</span><span className="font-bold text-emerald-700">${(salary-totalWithhold).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
