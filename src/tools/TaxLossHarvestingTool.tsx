import { useState } from 'react';

export default function TaxLossHarvestingTool() {

const [losses, setLosses] = useState(15000);
const [gains, setGains] = useState(10000);
const [taxRate, setTaxRate] = useState(22);
const [income, setIncome] = useState(80000);
const netLoss=Math.max(0,losses-gains);const offsetGains=Math.min(losses,gains);const ordinaryDeduction=Math.min(netLoss,3000);const carryforward=Math.max(0,netLoss-3000);const taxSaved=(offsetGains*0.15)+(ordinaryDeduction*(taxRate/100));
return (<div><h2 className="text-2xl font-bold mb-4">Tax Loss Harvesting</h2>
<p className="text-gray-600 mb-6">Calculate tax savings from harvesting losses.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Realized Losses</label>
<input type="number" value={losses} onChange={e=>setLosses(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Realized Gains</label>
<input type="number" value={gains} onChange={e=>setGains(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Tax Rate (%)</label>
<input type="number" value={taxRate} onChange={e=>setTaxRate(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Ordinary Income</label>
<input type="number" value={income} onChange={e=>setIncome(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Gains Offset</span><span className="font-bold">${(offsetGains).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Ordinary Income Deduction</span><span className="font-bold">${(ordinaryDeduction).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Loss Carryforward</span><span className="font-bold">${(carryforward).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Total Tax Savings</span><span className="font-bold">${(taxSaved).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
