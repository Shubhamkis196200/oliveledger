import { useState } from 'react';

export default function GiftTaxTool() {

const [giftAmount, setGiftAmount] = useState(50000);
const [annualExclusion, setAnnualExclusion] = useState(18000);
const taxableGift=Math.max(0,giftAmount-annualExclusion);const lifetimeExemption=13610000;const tax=Math.max(0,taxableGift-lifetimeExemption)*0.40;
return (<div><h2 className="text-2xl font-bold mb-4">Gift Tax Calculator</h2>
<p className="text-gray-600 mb-6">Calculate federal gift tax implications.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Gift Amount</label>
<input type="number" value={giftAmount} onChange={e=>setGiftAmount(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Annual Exclusion</label>
<input type="number" value={annualExclusion} onChange={e=>setAnnualExclusion(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Taxable Gift</span><span className="font-bold">${(taxableGift).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Lifetime Exemption Used</span><span className="font-bold">${(Math.min(taxableGift,lifetimeExemption)).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Gift Tax Owed</span><span className="font-bold">${(tax).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
