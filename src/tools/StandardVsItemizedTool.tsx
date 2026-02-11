import { useState } from 'react';

export default function StandardVsItemizedTool() {

const [filing, setFiling] = useState(1);
const [mortgage, setMortgage] = useState(8000);
const [stateLocal, setStateLocal] = useState(10000);
const [charity, setCharity] = useState(3000);
const [medical, setMedical] = useState(0);
const standardAmounts=[0,14600,29200];const standard=standardAmounts[filing]||14600;const saltCap=Math.min(stateLocal,10000);const itemized=mortgage+saltCap+charity+medical;const better=itemized>standard?"Itemize":"Standard";const savings=Math.abs(itemized-standard);
return (<div><h2 className="text-2xl font-bold mb-4">Standard vs Itemized Deduction</h2>
<p className="text-gray-600 mb-6">Compare standard deduction vs itemizing.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Filing (1=single,2=joint)</label>
<input type="number" value={filing} onChange={e=>setFiling(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Mortgage Interest</label>
<input type="number" value={mortgage} onChange={e=>setMortgage(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">State/Local Taxes</label>
<input type="number" value={stateLocal} onChange={e=>setStateLocal(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Charitable Contributions</label>
<input type="number" value={charity} onChange={e=>setCharity(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Medical (above 7.5% AGI)</label>
<input type="number" value={medical} onChange={e=>setMedical(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Standard Deduction</span><span className="font-bold">${(standard).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Itemized Total</span><span className="font-bold">${(itemized).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">SALT (capped)</span><span className="font-bold">${(saltCap).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Recommendation</span><span className="font-bold">{String(better+" (save $"+savings.toFixed(0)+")")}</span></div>
</div></div></div></div>);
}
