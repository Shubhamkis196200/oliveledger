import { useState } from 'react';

export default function BondYieldTool() {

const [faceValue, setFaceValue] = useState(1000);
const [couponRate, setCouponRate] = useState(5);
const [price, setPrice] = useState(950);
const [years, setYears] = useState(10);
const coupon=faceValue*(couponRate/100);const currentYield=price>0?(coupon/price*100):0;const ytm=((coupon+(faceValue-price)/years)/((faceValue+price)/2))*100;
return (<div><h2 className="text-2xl font-bold mb-4">Bond Yield Calculator</h2>
<p className="text-gray-600 mb-6">Calculate bond yield to maturity.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Face Value</label>
<input type="number" value={faceValue} onChange={e=>setFaceValue(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Coupon Rate (%)</label>
<input type="number" value={couponRate} onChange={e=>setCouponRate(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Current Price</label>
<input type="number" value={price} onChange={e=>setPrice(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Years to Maturity</label>
<input type="number" value={years} onChange={e=>setYears(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
<div className="flex justify-between"><span className="text-gray-600">Annual Coupon</span><span className="font-bold">${(coupon).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Current Yield</span><span className="font-bold">{(currentYield).toFixed(2)}%</span></div>
<div className="flex justify-between"><span className="text-gray-600">Approx. YTM</span><span className="font-bold">{(ytm).toFixed(2)}%</span></div>
</div></div></div></div>);
}
