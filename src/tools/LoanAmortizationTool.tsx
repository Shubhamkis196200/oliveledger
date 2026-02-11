import { useState } from 'react';

export default function LoanAmortizationTool() {

const [principal, setPrincipal] = useState(300000);
const [rate, setRate] = useState(6.5);
const [years, setYears] = useState(30);
const r=rate/100/12;const n=years*12;const payment=r>0?principal*(r*Math.pow(1+r,n))/(Math.pow(1+r,n)-1):principal/n;const totalPaid=payment*n;const totalInterest=totalPaid-principal;
return (<div><h2 className="text-2xl font-bold mb-4">Loan Amortization Calculator</h2>
<p className="text-gray-600 mb-6">Calculate loan payments and amortization.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Loan Amount</label>
<input type="number" value={principal} onChange={e=>setPrincipal(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Interest Rate (%)</label>
<input type="number" value={rate} onChange={e=>setRate(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Loan Term (years)</label>
<input type="number" value={years} onChange={e=>setYears(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Monthly Payment</span><span className="font-bold">${(payment).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Total Paid</span><span className="font-bold">${(totalPaid).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Total Interest</span><span className="font-bold">${(totalInterest).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Interest/Principal Ratio</span><span className="font-bold">{String((totalInterest/principal*100).toFixed(1)+"%")}</span></div>
</div></div></div></div>);
}
