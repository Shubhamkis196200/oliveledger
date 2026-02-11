import { useState } from 'react';

export default function DebtPayoffTool() {

const [balance, setBalance] = useState(20000);
const [rate, setRate] = useState(18);
const [payment, setPayment] = useState(500);
const r=rate/100/12;const months=r>0?Math.ceil(-Math.log(1-r*balance/payment)/Math.log(1+r)):Math.ceil(balance/payment);const totalPaid=months*payment;const totalInterest=totalPaid-balance;const years=Math.floor(months/12);const remMonths=months%12;
return (<div><h2 className="text-2xl font-bold mb-4">Debt Payoff Calculator</h2>
<p className="text-gray-600 mb-6">Plan your debt payoff strategy.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Debt Balance</label>
<input type="number" value={balance} onChange={e=>setBalance(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Interest Rate (%)</label>
<input type="number" value={rate} onChange={e=>setRate(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Monthly Payment</label>
<input type="number" value={payment} onChange={e=>setPayment(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Months to Pay Off</span><span className="font-bold">{String(months)}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Years</span><span className="font-bold">{String(years+" yrs "+remMonths+" mo")}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Total Paid</span><span className="font-bold">${(totalPaid).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Total Interest</span><span className="font-bold">${(totalInterest).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
