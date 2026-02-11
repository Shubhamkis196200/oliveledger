import { useState } from 'react';

export default function ProfitLossTool() {

const [revenue, setRevenue] = useState(250000);
const [cogs, setCogs] = useState(80000);
const [operating, setOperating] = useState(60000);
const [interest, setInterest] = useState(5000);
const [otherIncome, setOtherIncome] = useState(2000);
const grossProfit=revenue-cogs;const operatingIncome=grossProfit-operating;const netIncome=operatingIncome-interest+otherIncome;const margin=revenue>0?(netIncome/revenue*100):0;
return (<div><h2 className="text-2xl font-bold mb-4">Profit & Loss Statement</h2>
<p className="text-gray-600 mb-6">Generate a P&L summary.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Total Revenue</label>
<input type="number" value={revenue} onChange={e=>setRevenue(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Cost of Goods Sold</label>
<input type="number" value={cogs} onChange={e=>setCogs(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Operating Expenses</label>
<input type="number" value={operating} onChange={e=>setOperating(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Interest Expense</label>
<input type="number" value={interest} onChange={e=>setInterest(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Other Income</label>
<input type="number" value={otherIncome} onChange={e=>setOtherIncome(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Revenue</span><span className="font-bold">${(revenue).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">COGS</span><span className="font-bold">${(cogs).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Gross Profit</span><span className="font-bold">${(grossProfit).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Operating Expenses</span><span className="font-bold">${(operating).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Operating Income</span><span className="font-bold">${(operatingIncome).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Net Income</span><span className="font-bold">${(netIncome).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Profit Margin</span><span className="font-bold">{(margin).toFixed(2)}%</span></div>
</div></div></div></div>);
}
