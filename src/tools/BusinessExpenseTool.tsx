import { useState } from 'react';

export default function BusinessExpenseTool() {

const [office, setOffice] = useState(500);
const [travel, setTravel] = useState(3000);
const [meals, setMeals] = useState(2000);
const [equipment, setEquipment] = useState(5000);
const [software, setSoftware] = useState(1200);
const [marketing, setMarketing] = useState(2500);
const mealsDeductible=meals*0.5;const total=office+travel+mealsDeductible+equipment+software+marketing;const taxSavings=total*0.22;
return (<div><h2 className="text-2xl font-bold mb-4">Business Expense Tracker</h2>
<p className="text-gray-600 mb-6">Track and categorize business expenses.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Office Supplies</label>
<input type="number" value={office} onChange={e=>setOffice(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Travel</label>
<input type="number" value={travel} onChange={e=>setTravel(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Meals (50%)</label>
<input type="number" value={meals} onChange={e=>setMeals(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Equipment</label>
<input type="number" value={equipment} onChange={e=>setEquipment(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Software/Subscriptions</label>
<input type="number" value={software} onChange={e=>setSoftware(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Marketing</label>
<input type="number" value={marketing} onChange={e=>setMarketing(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Office Supplies</span><span className="font-bold">${(office).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Travel</span><span className="font-bold">${(travel).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Meals (50% deductible)</span><span className="font-bold">${(mealsDeductible).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Equipment</span><span className="font-bold">${(equipment).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Software</span><span className="font-bold">${(software).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Marketing</span><span className="font-bold">${(marketing).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Total Deductible</span><span className="font-bold">${(total).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Est. Tax Savings</span><span className="font-bold">${(taxSavings).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
