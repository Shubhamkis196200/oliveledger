import { useState } from 'react';

export default function Calculator1099Tool() {

const [income, setIncome] = useState(50000);
const [expenses, setExpenses] = useState(10000);
const net = income - expenses;
const se = net * 0.9235 * 0.153;
const seDeduct = se / 2;
const taxable = net - seDeduct;
const fedTax = taxable * 0.22;
const total = se + fedTax;
return (<div><h2 className="text-2xl font-bold mb-4">1099 Calculator</h2>
<p className="text-gray-600 mb-6">Calculate self-employment and income taxes on 1099 contractor income.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Gross 1099 Income</label>
<input type="number" value={income} onChange={e=>setIncome(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Business Expenses</label>
<input type="number" value={expenses} onChange={e=>setExpenses(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Tax Breakdown</h3>
<div className="space-y-2">
<div className="flex justify-between"><span>Net Income</span><span className="font-bold">${net.toLocaleString()}</span></div>
<div className="flex justify-between"><span>Self-Employment Tax</span><span className="font-bold">${se.toFixed(2)}</span></div>
<div className="flex justify-between"><span>SE Tax Deduction</span><span className="font-bold text-emerald-600">-${seDeduct.toFixed(2)}</span></div>
<div className="flex justify-between"><span>Federal Income Tax (est.)</span><span className="font-bold">${fedTax.toFixed(2)}</span></div>
<hr className="my-2"/>
<div className="flex justify-between"><span className="font-semibold">Total Tax</span><span className="font-bold text-red-600">${total.toFixed(2)}</span></div>
<div className="flex justify-between"><span className="font-semibold">Take Home</span><span className="font-bold text-emerald-700">${(net-total).toFixed(2)}</span></div>
</div></div></div></div>);
}
