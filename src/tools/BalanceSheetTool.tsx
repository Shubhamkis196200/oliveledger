import { useState } from 'react';

export default function BalanceSheetTool() {

const [cash, setCash] = useState(50000);
const [receivables, setReceivables] = useState(30000);
const [inventory, setInventory] = useState(20000);
const [equipment, setEquipment] = useState(80000);
const [payables, setPayables] = useState(25000);
const [loans, setLoans] = useState(60000);
const totalAssets=cash+receivables+inventory+equipment;const totalLiab=payables+loans;const equity=totalAssets-totalLiab;const currentRatio=(cash+receivables+inventory)/Math.max(payables,1);
return (<div><h2 className="text-2xl font-bold mb-4">Balance Sheet Generator</h2>
<p className="text-gray-600 mb-6">Create a simple balance sheet.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Cash</label>
<input type="number" value={cash} onChange={e=>setCash(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Accounts Receivable</label>
<input type="number" value={receivables} onChange={e=>setReceivables(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Inventory</label>
<input type="number" value={inventory} onChange={e=>setInventory(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Equipment</label>
<input type="number" value={equipment} onChange={e=>setEquipment(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Accounts Payable</label>
<input type="number" value={payables} onChange={e=>setPayables(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Loans</label>
<input type="number" value={loans} onChange={e=>setLoans(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Total Assets</span><span className="font-bold">${(totalAssets).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Total Liabilities</span><span className="font-bold">${(totalLiab).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Owners Equity</span><span className="font-bold">${(equity).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Current Ratio</span><span className="font-bold">{String(currentRatio.toFixed(2))}</span></div>
</div></div></div></div>);
}
