import { useState } from 'react';

export default function PercentageTool() {

const [value, setValue] = useState(250);
const [percentage, setPercentage] = useState(15);
const result=value*(percentage/100);const inverse=value>0?(percentage/value*100):0;const ofWhat=percentage>0?(value/percentage*100):0;
return (<div><h2 className="text-2xl font-bold mb-4">Percentage Calculator</h2>
<p className="text-gray-600 mb-6">Calculate percentages easily.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Value</label>
<input type="number" value={value} onChange={e=>setValue(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Percentage</label>
<input type="number" value={percentage} onChange={e=>setPercentage(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Result</span><span className="font-bold">${(result).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">% of Value</span><span className="font-bold">{String(percentage+"%"+" of "+value+" = "+result)}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Value is what % of 100</span><span className="font-bold">{(value/100*100).toFixed(2)}%</span></div>
</div></div></div></div>);
}
