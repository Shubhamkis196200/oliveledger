import { useState } from 'react';

export default function TaxBracketTool() {

const [income, setIncome] = useState(75000);
const [filing, setFiling] = useState('single');
const brackets: Record<string, [number,number][]> = {
  single: [[11600,0.10],[47150,0.12],[100525,0.22],[191950,0.24],[243725,0.32],[609350,0.35],[Infinity,0.37]],
  married: [[23200,0.10],[94300,0.12],[201050,0.22],[383900,0.24],[487450,0.32],[731200,0.35],[Infinity,0.37]],
};
const calc = () => {
  const b = brackets[filing] || brackets.single;
  let tax=0, prev=0;
  for(const [limit,rate] of b){
    if(income<=limit){tax+=(income-prev)*rate;break;}
    tax+=(limit-prev)*rate;prev=limit;
  }
  return tax;
};
const tax = calc();
const eff = income>0?(tax/income*100):0;
return (<div><h2 className="text-2xl font-bold mb-4">Tax Bracket Calculator</h2>
<p className="text-gray-600 mb-6">Calculate your 2024 federal income tax based on filing status and income.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Annual Income</label>
<input type="number" value={income} onChange={e=>setIncome(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent" /></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Filing Status</label>
<select value={filing} onChange={e=>setFiling(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500">
<option value="single">Single</option><option value="married">Married Filing Jointly</option></select></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6">
<h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Gross Income</span><span className="font-bold">${income.toLocaleString()}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Federal Tax</span><span className="font-bold text-red-600">${tax.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,',')}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Effective Rate</span><span className="font-bold">{eff.toFixed(2)}%</span></div>
<div className="flex justify-between"><span className="text-gray-600">After-Tax Income</span><span className="font-bold text-emerald-700">${(income-tax).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
