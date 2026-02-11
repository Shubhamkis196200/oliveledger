import { useState } from 'react';

export default function PaycheckTool() {

const [salary, setSalary] = useState(75000);
const [payPeriods, setPayPeriods] = useState(26);
const [federalRate, setFederalRate] = useState(22);
const [stateRate, setStateRate] = useState(5);
const [retirement, setRetirement] = useState(6);
const gross=salary/payPeriods;const fed=gross*(federalRate/100);const state=gross*(stateRate/100);const ss=Math.min(gross,168600/payPeriods)*0.062;const med=gross*0.0145;const ret=gross*(retirement/100);const net=gross-fed-state-ss-med-ret;
return (<div><h2 className="text-2xl font-bold mb-4">Paycheck Calculator</h2>
<p className="text-gray-600 mb-6">Calculate your take-home pay per paycheck.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Annual Salary</label>
<input type="number" value={salary} onChange={e=>setSalary(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Pay Periods/Year</label>
<input type="number" value={payPeriods} onChange={e=>setPayPeriods(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Federal Rate (%)</label>
<input type="number" value={federalRate} onChange={e=>setFederalRate(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">State Rate (%)</label>
<input type="number" value={stateRate} onChange={e=>setStateRate(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">401k Contribution (%)</label>
<input type="number" value={retirement} onChange={e=>setRetirement(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Gross Pay</span><span className="font-bold">${(gross).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Federal Tax</span><span className="font-bold">${(fed).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">State Tax</span><span className="font-bold">${(state).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Social Security</span><span className="font-bold">${(ss).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Medicare</span><span className="font-bold">${(med).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">401(k)</span><span className="font-bold">${(ret).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Net Pay</span><span className="font-bold">${(net).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
