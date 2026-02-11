import { useState } from 'react';

export default function RmdTool() {

const [balance, setBalance] = useState(500000);
const [age, setAge] = useState(73);
const factors:Record<number,number>={72:27.4,73:26.5,74:25.5,75:24.6,76:23.7,77:22.9,78:22.0,79:21.1,80:20.2,81:19.4,82:18.5,83:17.7,84:16.8,85:16.0,86:15.2,87:14.4,88:13.7,89:12.9,90:12.2};const factor=factors[age]||Math.max(10,27.4-(age-72)*0.9);const rmd=balance/factor;const monthly=rmd/12;
return (<div><h2 className="text-2xl font-bold mb-4">RMD Calculator</h2>
<p className="text-gray-600 mb-6">Calculate Required Minimum Distributions.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Account Balance</label>
<input type="number" value={balance} onChange={e=>setBalance(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Your Age</label>
<input type="number" value={age} onChange={e=>setAge(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Life Expectancy Factor</span><span className="font-bold">${(factor).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Annual RMD</span><span className="font-bold">${(rmd).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Monthly RMD</span><span className="font-bold">${(monthly).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Remaining After RMD</span><span className="font-bold">${(balance-rmd).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
