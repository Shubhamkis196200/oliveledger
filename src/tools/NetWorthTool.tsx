import { useState } from 'react';

export default function NetWorthTool() {

const [cash, setCash] = useState(25000);
const [investments, setInvestments] = useState(50000);
const [retirement, setRetirement] = useState(120000);
const [realEstate, setRealEstate] = useState(300000);
const [mortgage, setMortgage] = useState(220000);
const [loans, setLoans] = useState(15000);
const [creditCards, setCreditCards] = useState(3000);
const totalAssets=cash+investments+retirement+realEstate;const totalDebt=mortgage+loans+creditCards;const netWorth=totalAssets-totalDebt;const debtToAsset=totalAssets>0?(totalDebt/totalAssets*100):0;
return (<div><h2 className="text-2xl font-bold mb-4">Net Worth Calculator</h2>
<p className="text-gray-600 mb-6">Calculate your total net worth.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Cash & Savings</label>
<input type="number" value={cash} onChange={e=>setCash(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Investments</label>
<input type="number" value={investments} onChange={e=>setInvestments(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Retirement Accounts</label>
<input type="number" value={retirement} onChange={e=>setRetirement(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Real Estate</label>
<input type="number" value={realEstate} onChange={e=>setRealEstate(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Mortgage</label>
<input type="number" value={mortgage} onChange={e=>setMortgage(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Other Loans</label>
<input type="number" value={loans} onChange={e=>setLoans(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Credit Card Debt</label>
<input type="number" value={creditCards} onChange={e=>setCreditCards(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Total Assets</span><span className="font-bold">${(totalAssets).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Total Liabilities</span><span className="font-bold">${(totalDebt).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Net Worth</span><span className="font-bold">${(netWorth).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Debt-to-Asset Ratio</span><span className="font-bold">{(debtToAsset).toFixed(2)}%</span></div>
</div></div></div></div>);
}
