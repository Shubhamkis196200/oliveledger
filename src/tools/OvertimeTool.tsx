import { useState } from 'react';

export default function OvertimeTool() {

const [hourlyRate, setHourlyRate] = useState(25);
const [regularHours, setRegularHours] = useState(40);
const [overtimeHours, setOvertimeHours] = useState(10);
const [weeks, setWeeks] = useState(52);
const otRate=hourlyRate*1.5;const weeklyRegular=hourlyRate*regularHours;const weeklyOT=otRate*overtimeHours;const weeklyTotal=weeklyRegular+weeklyOT;const annual=weeklyTotal*weeks;
return (<div><h2 className="text-2xl font-bold mb-4">Overtime Calculator</h2>
<p className="text-gray-600 mb-6">Calculate overtime pay.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Hourly Rate</label>
<input type="number" value={hourlyRate} onChange={e=>setHourlyRate(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Regular Hours/Week</label>
<input type="number" value={regularHours} onChange={e=>setRegularHours(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Overtime Hours/Week</label>
<input type="number" value={overtimeHours} onChange={e=>setOvertimeHours(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Weeks</label>
<input type="number" value={weeks} onChange={e=>setWeeks(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">OT Rate</span><span className="font-bold">${(otRate).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Weekly Regular Pay</span><span className="font-bold">${(weeklyRegular).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Weekly OT Pay</span><span className="font-bold">${(weeklyOT).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Weekly Total</span><span className="font-bold">${(weeklyTotal).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Annual Total</span><span className="font-bold">${(annual).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
