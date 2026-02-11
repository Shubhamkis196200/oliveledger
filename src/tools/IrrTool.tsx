import { useState } from 'react';

export default function IrrTool() {

const [initial, setInitial] = useState(100000);
const [cf1, setCf1] = useState(25000);
const [cf2, setCf2] = useState(30000);
const [cf3, setCf3] = useState(35000);
const [cf4, setCf4] = useState(40000);
const [cf5, setCf5] = useState(45000);
const cfs=[-initial,cf1,cf2,cf3,cf4,cf5];let irr=0.1;for(let i=0;i<100;i++){let npv=0,dnpv=0;cfs.forEach((cf,t)=>{npv+=cf/Math.pow(1+irr,t);dnpv-=t*cf/Math.pow(1+irr,t+1);});if(Math.abs(dnpv)<0.001)break;irr-=npv/dnpv;}const irrPct=irr*100;
return (<div><h2 className="text-2xl font-bold mb-4">IRR Calculator</h2>
<p className="text-gray-600 mb-6">Calculate Internal Rate of Return.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Initial Investment</label>
<input type="number" value={initial} onChange={e=>setInitial(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Year 1</label>
<input type="number" value={cf1} onChange={e=>setCf1(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Year 2</label>
<input type="number" value={cf2} onChange={e=>setCf2(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Year 3</label>
<input type="number" value={cf3} onChange={e=>setCf3(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Year 4</label>
<input type="number" value={cf4} onChange={e=>setCf4(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Year 5</label>
<input type="number" value={cf5} onChange={e=>setCf5(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">IRR</span><span className="font-bold">{(irrPct).toFixed(2)}%</span></div>
<div className="flex justify-between"><span className="text-gray-600">Total Cash Flows</span><span className="font-bold">${(cf1+cf2+cf3+cf4+cf5).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Net Profit</span><span className="font-bold">${(cf1+cf2+cf3+cf4+cf5-initial).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
