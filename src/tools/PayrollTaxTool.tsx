import { useState } from 'react';

export default function PayrollTaxTool() {

const [wages, setWages] = useState(100000);
const [employees, setEmployees] = useState(5);
const ssEr=Math.min(wages,168600)*0.062*employees;const medEr=wages*0.0145*employees;const futa=Math.min(wages,7000)*0.006*employees;const totalEr=ssEr+medEr+futa;
return (<div><h2 className="text-2xl font-bold mb-4">Payroll Tax Calculator</h2>
<p className="text-gray-600 mb-6">Calculate employer and employee payroll taxes.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Total Wages</label>
<input type="number" value={wages} onChange={e=>setWages(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Number of Employees</label>
<input type="number" value={employees} onChange={e=>setEmployees(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">SS (Employer)</span><span className="font-bold">${(ssEr).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Medicare (Employer)</span><span className="font-bold">${(medEr).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">FUTA</span><span className="font-bold">${(futa).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Total Employer Tax</span><span className="font-bold">${(totalEr).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);
}
