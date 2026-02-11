import { useState } from 'react';

export default function CashFlowTool() {

const [operatingIn, setOperatingIn] = useState(100000);
const [operatingOut, setOperatingOut] = useState(70000);
const [investingOut, setInvestingOut] = useState(15000);
const [financingIn, setFinancingIn] = useState(10000);
const [financingOut, setFinancingOut] = useState(5000);
const operatingNet=operatingIn-operatingOut;const investingNet=-investingOut;const financingNet=financingIn-financingOut;const netCashFlow=operatingNet+investingNet+financingNet;
return (<div><h2 className="text-2xl font-bold mb-4">Cash Flow Calculator</h2>
<p className="text-gray-600 mb-6">Analyze your cash flow.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Operating Cash In</label>
<input type="number" value={operatingIn} onChange={e=>setOperatingIn(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Operating Cash Out</label>
<input type="number" value={operatingOut} onChange={e=>setOperatingOut(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Investing Cash Out</label>
<input type="number" value={investingOut} onChange={e=>setInvestingOut(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Financing Cash In</label>
<input type="number" value={financingIn} onChange={e=>setFinancingIn(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Financing Cash Out</label>
<input type="number" value={financingOut} onChange={e=>setFinancingOut(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Operating Cash Flow</span><span className="font-bold">${(operatingNet).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Investing Cash Flow</span><span className="font-bold">${(investingNet).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Financing Cash Flow</span><span className="font-bold">${(financingNet).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Net Cash Flow</span><span className="font-bold">${(netCashFlow).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
