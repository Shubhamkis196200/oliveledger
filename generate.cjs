const fs = require('fs');
const path = require('path');

const BASE = __dirname + '/src';

// Utility: write file with dirs
function wf(rel, content) {
  const fp = path.join(BASE, rel);
  fs.mkdirSync(path.dirname(fp), { recursive: true });
  fs.writeFileSync(fp, content);
}

// ============ TOOLS DATA ============
const tools = [
  { id: 'tax-bracket', name: 'Tax Bracket Calculator', desc: 'Calculate your federal income tax by bracket', category: 'Income Tax',
    code: `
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
<div className="flex justify-between"><span className="text-gray-600">Gross Income</span><span className="font-bold">\${income.toLocaleString()}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Federal Tax</span><span className="font-bold text-red-600">\${tax.toFixed(2).replace(/\\B(?=(\\d{3})+(?!\\d))/g,',')}</span></div>
<div className="flex justify-between"><span className="text-gray-600">Effective Rate</span><span className="font-bold">{eff.toFixed(2)}%</span></div>
<div className="flex justify-between"><span className="text-gray-600">After-Tax Income</span><span className="font-bold text-emerald-700">\${(income-tax).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);` },
  { id: 'w2-estimator', name: 'W-2 Estimator', desc: 'Estimate your W-2 wages and withholdings', category: 'Income Tax',
    code: `
const [salary, setSalary] = useState(65000);
const [allowances, setAllowances] = useState(1);
const fedWithhold = Math.max(0, (salary - allowances * 4300) * 0.22);
const ssWithhold = Math.min(salary, 168600) * 0.062;
const mediWithhold = salary * 0.0145;
const stateWithhold = salary * 0.05;
const totalWithhold = fedWithhold + ssWithhold + mediWithhold + stateWithhold;
return (<div><h2 className="text-2xl font-bold mb-4">W-2 Estimator</h2>
<p className="text-gray-600 mb-6">Estimate your W-2 wage and tax withholding summary.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Annual Salary</label>
<input type="number" value={salary} onChange={e=>setSalary(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Allowances</label>
<input type="number" value={allowances} onChange={e=>setAllowances(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Estimated W-2 Summary</h3>
<div className="space-y-2">
<div className="flex justify-between"><span>Federal Withholding</span><span className="font-bold">\${fedWithhold.toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span>Social Security</span><span className="font-bold">\${ssWithhold.toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span>Medicare</span><span className="font-bold">\${mediWithhold.toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span>State (est. 5%)</span><span className="font-bold">\${stateWithhold.toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<hr className="my-2"/>
<div className="flex justify-between"><span className="font-semibold">Total Withheld</span><span className="font-bold text-red-600">\${totalWithhold.toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
<div className="flex justify-between"><span className="font-semibold">Net Pay</span><span className="font-bold text-emerald-700">\${(salary-totalWithhold).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
</div></div></div></div>);` },
  { id: '1099-calculator', name: '1099 Calculator', desc: 'Calculate taxes on freelance/contractor income', category: 'Income Tax',
    code: `
const [income, setIncome] = useState(50000);
const [expenses, setExpenses] = useState(10000);
const net = income - expenses;
const se = net * 0.9235 * 0.153;
const seDeduct = se / 2;
const taxable = net - seDeduct;
const fedTax = taxable * 0.22;
const total = se + fedTax;
return (<div><h2 className="text-2xl font-bold mb-4">1099 Calculator</h2>
<p className="text-gray-600 mb-6">Calculate self-employment and income taxes on 1099 contractor income.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<div><label className="block text-sm font-medium text-gray-700 mb-1">Gross 1099 Income</label>
<input type="number" value={income} onChange={e=>setIncome(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
<div><label className="block text-sm font-medium text-gray-700 mb-1">Business Expenses</label>
<input type="number" value={expenses} onChange={e=>setExpenses(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Tax Breakdown</h3>
<div className="space-y-2">
<div className="flex justify-between"><span>Net Income</span><span className="font-bold">\${net.toLocaleString()}</span></div>
<div className="flex justify-between"><span>Self-Employment Tax</span><span className="font-bold">\${se.toFixed(2)}</span></div>
<div className="flex justify-between"><span>SE Tax Deduction</span><span className="font-bold text-emerald-600">-\${seDeduct.toFixed(2)}</span></div>
<div className="flex justify-between"><span>Federal Income Tax (est.)</span><span className="font-bold">\${fedTax.toFixed(2)}</span></div>
<hr className="my-2"/>
<div className="flex justify-between"><span className="font-semibold">Total Tax</span><span className="font-bold text-red-600">\${total.toFixed(2)}</span></div>
<div className="flex justify-between"><span className="font-semibold">Take Home</span><span className="font-bold text-emerald-700">\${(net-total).toFixed(2)}</span></div>
</div></div></div></div>);` },
];

// Generate remaining tools with templates
const toolDefs = [
  ['capital-gains','Capital Gains Calculator','Calculate taxes on investment gains','Investments',
    ['purchasePrice:Purchase Price:10000','salePrice:Sale Price:15000','holdingMonths:Holding Period (months):18'],
    (v)=>`const gain=salePrice-purchasePrice;const rate=holdingMonths>12?0.15:0.22;const tax=Math.max(0,gain)*rate;`,
    ['Gain:gain','Tax Rate:rate*100,"%"','Capital Gains Tax:tax','Net Proceeds:salePrice-tax']],
  ['depreciation','Depreciation Calculator','Calculate asset depreciation (straight-line & MACRS)','Business',
    ['cost:Asset Cost:50000','salvage:Salvage Value:5000','life:Useful Life (years):7'],
    (v)=>`const annual=(cost-salvage)/Math.max(life,1);const monthly=annual/12;`,
    ['Annual Depreciation:annual','Monthly Depreciation:monthly','Total Depreciation:cost-salvage']],
  ['payroll-tax','Payroll Tax Calculator','Calculate employer and employee payroll taxes','Business',
    ['wages:Total Wages:100000','employees:Number of Employees:5'],
    ()=>`const ssEr=Math.min(wages,168600)*0.062*employees;const medEr=wages*0.0145*employees;const futa=Math.min(wages,7000)*0.006*employees;const totalEr=ssEr+medEr+futa;`,
    ['SS (Employer):ssEr','Medicare (Employer):medEr','FUTA:futa','Total Employer Tax:totalEr']],
  ['sales-tax','Sales Tax Calculator','Calculate sales tax for any purchase','General',
    ['price:Purchase Price:100','rate:Tax Rate (%):8.25'],
    ()=>`const tax=price*(rate/100);const total=price+tax;`,
    ['Tax Amount:tax','Total Price:total']],
  ['self-employment-tax','Self-Employment Tax Calculator','Calculate SE tax on business income','Income Tax',
    ['netIncome:Net Self-Employment Income:80000'],
    ()=>`const taxableBase=netIncome*0.9235;const ssTax=Math.min(taxableBase,168600)*0.124;const medTax=taxableBase*0.029;const addMed=Math.max(0,taxableBase-200000)*0.009;const total=ssTax+medTax+addMed;`,
    ['Taxable SE Base:taxableBase','Social Security Tax:ssTax','Medicare Tax:medTax','Additional Medicare:addMed','Total SE Tax:total']],
  ['estate-tax','Estate Tax Calculator','Estimate federal estate tax liability','Estate Planning',
    ['estateValue:Gross Estate Value:5000000','deductions:Deductions:500000'],
    ()=>`const exemption=13610000;const taxable=Math.max(0,estateValue-deductions-exemption);const tax=taxable*0.40;`,
    ['Taxable Estate:estateValue-deductions','Exemption:exemption','Taxable After Exemption:taxable','Estate Tax:tax']],
  ['gift-tax','Gift Tax Calculator','Calculate federal gift tax implications','Estate Planning',
    ['giftAmount:Gift Amount:50000','annualExclusion:Annual Exclusion:18000'],
    ()=>`const taxableGift=Math.max(0,giftAmount-annualExclusion);const lifetimeExemption=13610000;const tax=Math.max(0,taxableGift-lifetimeExemption)*0.40;`,
    ['Taxable Gift:taxableGift','Lifetime Exemption Used:Math.min(taxableGift,lifetimeExemption)','Gift Tax Owed:tax']],
  ['amt','AMT Calculator','Calculate Alternative Minimum Tax','Income Tax',
    ['regularIncome:Taxable Income:250000','stateLocalTax:State/Local Tax Deduction:15000','miscDeductions:Other AMT Preferences:5000'],
    ()=>`const amtIncome=regularIncome+stateLocalTax+miscDeductions;const exemption=85700;const amtBase=Math.max(0,amtIncome-exemption);const amtTax=Math.min(amtBase,232600)*0.26+Math.max(0,amtBase-232600)*0.28;const regularTax=regularIncome*0.24;const amt=Math.max(0,amtTax-regularTax);`,
    ['AMT Income:amtIncome','AMT Exemption:exemption','AMT Tax:amtTax','Regular Tax (est.):regularTax','Additional AMT Owed:amt']],
  ['qbi-deduction','QBI Deduction Calculator','Calculate Qualified Business Income deduction','Business',
    ['qbi:Qualified Business Income:120000','taxableIncome:Taxable Income:150000','w2Wages:W-2 Wages Paid:40000'],
    ()=>`const threshold=191950;const basicDeduction=qbi*0.20;const wageLimit=Math.max(w2Wages*0.50,w2Wages*0.25+0);const deduction=taxableIncome<=threshold?basicDeduction:Math.min(basicDeduction,wageLimit);`,
    ['20% of QBI:basicDeduction','W-2 Wage Limit:wageLimit','QBI Deduction:deduction','Tax Savings (est.):deduction*0.24']],
  ['child-tax-credit','Child Tax Credit Calculator','Calculate your child tax credit','Credits',
    ['children:Number of Children (under 17):2','income:Adjusted Gross Income:100000','filing:Filing Status (1=single, 2=joint):2'],
    ()=>`const creditPerChild=2000;const totalCredit=children*creditPerChild;const threshold=filing===2?400000:200000;const phaseout=Math.max(0,Math.floor((income-threshold)/1000))*50;const credit=Math.max(0,totalCredit-phaseout);const refundable=Math.min(credit,children*1700);`,
    ['Total Credit:totalCredit','Phaseout:phaseout','Available Credit:credit','Refundable Portion:refundable']],
  ['eitc','EITC Calculator','Calculate Earned Income Tax Credit','Credits',
    ['earnedIncome:Earned Income:30000','children:Number of Children:2','filing:Filing Status (1=single, 2=joint):1'],
    ()=>`const maxEITC=[632,4213,6960,7830];const c=Math.min(children,3);const max=maxEITC[c];const phaseoutStart=filing===2?[17250,21380,21380,21380]:[10330,21380,21380,21380];const rate=[0.0765,0.34,0.40,0.45];const earned=Math.min(earnedIncome*rate[c],max);const po=Math.max(0,(earnedIncome-phaseoutStart[c])*rate[c]);const credit=Math.max(0,Math.min(earned,max)-po);`,
    ['Max EITC:max','Earned Credit:earned','Phaseout:po','EITC Amount:credit']],
  ['standard-vs-itemized','Standard vs Itemized Deduction','Compare standard deduction vs itemizing','Income Tax',
    ['filing:Filing (1=single,2=joint):1','mortgage:Mortgage Interest:8000','stateLocal:State/Local Taxes:10000','charity:Charitable Contributions:3000','medical:Medical (above 7.5% AGI):0'],
    ()=>`const standardAmounts=[0,14600,29200];const standard=standardAmounts[filing]||14600;const saltCap=Math.min(stateLocal,10000);const itemized=mortgage+saltCap+charity+medical;const better=itemized>standard?"Itemize":"Standard";const savings=Math.abs(itemized-standard);`,
    ['Standard Deduction:standard','Itemized Total:itemized','SALT (capped):saltCap','Recommendation:better+" (save $"+savings.toFixed(0)+")","text"']],
  ['home-office','Home Office Deduction','Calculate your home office deduction','Deductions',
    ['sqft:Office Square Footage:200','homeSqft:Total Home Sq Ft:1500','rent:Monthly Rent/Mortgage:2000','utilities:Monthly Utilities:300','internet:Monthly Internet:80'],
    ()=>`const pct=sqft/Math.max(homeSqft,1);const simplified=Math.min(sqft,300)*5;const actual=(rent+utilities+internet)*12*pct;const better=actual>simplified?actual:simplified;const method=actual>simplified?"Actual":"Simplified";`,
    ['Business %:pct*100,"%"','Simplified Method:simplified','Actual Method:actual','Best Method:method+" = $"+better.toFixed(2),"text"']],
  ['mileage','Mileage Deduction Calculator','Calculate vehicle mileage tax deduction','Deductions',
    ['miles:Business Miles:12000','gasPrice:Avg Gas Price/Gallon:3.50','mpg:Vehicle MPG:25'],
    ()=>`const irsRate=0.67;const standard=miles*irsRate;const actualGas=miles/Math.max(mpg,1)*gasPrice;const insurance=1200;const maintenance=800;const actualTotal=actualGas+insurance+maintenance;const better=standard>actualTotal?"Standard Mileage":"Actual Expense";`,
    ['Standard Mileage:standard','Actual Expenses (est.):actualTotal','Better Method:better,"text"','Tax Savings (22% bracket):Math.max(standard,actualTotal)*0.22']],
  ['hsa','HSA Calculator','Calculate HSA contribution limits and tax savings','Retirement',
    ['age:Your Age:35','coverage:Coverage (1=self,2=family):1','contribution:Planned Contribution:3500','taxRate:Marginal Tax Rate (%):22'],
    ()=>`const limit=coverage===2?8300:4150;const catchup=age>=55?1000:0;const maxContrib=limit+catchup;const actual=Math.min(contribution,maxContrib);const taxSavings=actual*(taxRate/100);const ficaSavings=actual*0.0765;`,
    ['Contribution Limit:maxContrib','Your Contribution:actual','Income Tax Savings:taxSavings','FICA Savings:ficaSavings','Total Tax Benefit:taxSavings+ficaSavings']],
  ['401k','401(k) Contribution Calculator','Optimize your 401(k) contributions','Retirement',
    ['salary:Annual Salary:90000','contribution:Contribution %:10','age:Your Age:40','employerMatch:Employer Match %:50','matchLimit:Match Up To (%):6'],
    ()=>`const limit=age>=50?30500:23000;const annual=salary*(contribution/100);const actual=Math.min(annual,limit);const matchable=Math.min(contribution,matchLimit)/100*salary;const match=matchable*(employerMatch/100);const total=actual+match;const taxSavings=actual*0.22;`,
    ['Your Contribution:actual','Employer Match:match','Total Annual:total','Tax Savings:taxSavings','Monthly Contribution:actual/12']],
  ['ira','IRA Contribution Calculator','Calculate IRA contribution limits and benefits','Retirement',
    ['age:Your Age:35','income:MAGI:80000','type:IRA Type (1=Traditional,2=Roth):1'],
    ()=>`const limit=age>=50?8000:7000;const rothPhaseout=type===2?(income>161000?Math.max(0,limit*(1-(income-146000)/15000)):limit):limit;const deductible=type===1?(income>87000?Math.max(0,limit*(1-(income-73000)/14000)):limit):0;const contribution=type===2?Math.max(0,rothPhaseout):limit;`,
    ['Contribution Limit:limit','Max Contribution:contribution','Tax Deduction:deductible','Tax Savings (est.):deductible*0.22']],
  ['roth-conversion','Roth Conversion Calculator','Analyze Roth IRA conversion strategy','Retirement',
    ['amount:Conversion Amount:50000','currentRate:Current Tax Rate (%):22','futureRate:Expected Future Rate (%):32','years:Years Until Withdrawal:20','growth:Expected Growth (%):7'],
    ()=>`const taxNow=amount*(currentRate/100);const afterConvert=amount-taxNow;const rothFV=afterConvert*Math.pow(1+growth/100,years);const tradFV=amount*Math.pow(1+growth/100,years);const tradAfterTax=tradFV*(1-futureRate/100);const benefit=rothFV-tradAfterTax;`,
    ['Tax on Conversion:taxNow','Roth Future Value:rothFV','Traditional FV (after tax):tradAfterTax','Roth Advantage:benefit']],
  ['rmd','RMD Calculator','Calculate Required Minimum Distributions','Retirement',
    ['balance:Account Balance:500000','age:Your Age:73'],
    ()=>`const factors:Record<number,number>={72:27.4,73:26.5,74:25.5,75:24.6,76:23.7,77:22.9,78:22.0,79:21.1,80:20.2,81:19.4,82:18.5,83:17.7,84:16.8,85:16.0,86:15.2,87:14.4,88:13.7,89:12.9,90:12.2};const factor=factors[age]||Math.max(10,27.4-(age-72)*0.9);const rmd=balance/factor;const monthly=rmd/12;`,
    ['Life Expectancy Factor:factor','Annual RMD:rmd','Monthly RMD:monthly','Remaining After RMD:balance-rmd']],
  ['tax-loss-harvesting','Tax Loss Harvesting','Calculate tax savings from harvesting losses','Investments',
    ['losses:Realized Losses:15000','gains:Realized Gains:10000','taxRate:Tax Rate (%):22','income:Ordinary Income:80000'],
    ()=>`const netLoss=Math.max(0,losses-gains);const offsetGains=Math.min(losses,gains);const ordinaryDeduction=Math.min(netLoss,3000);const carryforward=Math.max(0,netLoss-3000);const taxSaved=(offsetGains*0.15)+(ordinaryDeduction*(taxRate/100));`,
    ['Gains Offset:offsetGains','Ordinary Income Deduction:ordinaryDeduction','Loss Carryforward:carryforward','Total Tax Savings:taxSaved']],
  ['estimated-quarterly','Estimated Quarterly Tax','Calculate quarterly estimated tax payments','Income Tax',
    ['income:Expected Annual Income:120000','withholding:Total W-2 Withholding:20000','deductions:Deductions:14600','credits:Tax Credits:0'],
    ()=>`const taxable=Math.max(0,income-deductions);const tax=taxable*0.22;const owed=Math.max(0,tax-withholding-credits);const quarterly=owed/4;const due=["Apr 15","Jun 15","Sep 15","Jan 15"];`,
    ['Estimated Tax:tax','Less Withholding:withholding','Total Owed:owed','Quarterly Payment:quarterly']],
  ['business-expense','Business Expense Tracker','Track and categorize business expenses','Business',
    ['office:Office Supplies:500','travel:Travel:3000','meals:Meals (50%):2000','equipment:Equipment:5000','software:Software/Subscriptions:1200','marketing:Marketing:2500'],
    ()=>`const mealsDeductible=meals*0.5;const total=office+travel+mealsDeductible+equipment+software+marketing;const taxSavings=total*0.22;`,
    ['Office Supplies:office','Travel:travel','Meals (50% deductible):mealsDeductible','Equipment:equipment','Software:software','Marketing:marketing','Total Deductible:total','Est. Tax Savings:taxSavings']],
  ['invoice-generator','Invoice Generator','Generate a simple invoice summary','Business',
    ['rate:Hourly Rate:150','hours:Hours Worked:40','taxRate:Tax Rate (%):0','discount:Discount (%):0'],
    ()=>`const subtotal=rate*hours;const discountAmt=subtotal*(discount/100);const afterDiscount=subtotal-discountAmt;const tax=afterDiscount*(taxRate/100);const total=afterDiscount+tax;`,
    ['Subtotal:subtotal','Discount:discountAmt','Tax:tax','Total Due:total']],
  ['profit-loss','Profit & Loss Statement','Generate a P&L summary','Business',
    ['revenue:Total Revenue:250000','cogs:Cost of Goods Sold:80000','operating:Operating Expenses:60000','interest:Interest Expense:5000','otherIncome:Other Income:2000'],
    ()=>`const grossProfit=revenue-cogs;const operatingIncome=grossProfit-operating;const netIncome=operatingIncome-interest+otherIncome;const margin=revenue>0?(netIncome/revenue*100):0;`,
    ['Revenue:revenue','COGS:cogs','Gross Profit:grossProfit','Operating Expenses:operating','Operating Income:operatingIncome','Net Income:netIncome','Profit Margin:margin,"%"']],
  ['balance-sheet','Balance Sheet Generator','Create a simple balance sheet','Business',
    ['cash:Cash:50000','receivables:Accounts Receivable:30000','inventory:Inventory:20000','equipment:Equipment:80000','payables:Accounts Payable:25000','loans:Loans:60000'],
    ()=>`const totalAssets=cash+receivables+inventory+equipment;const totalLiab=payables+loans;const equity=totalAssets-totalLiab;const currentRatio=(cash+receivables+inventory)/Math.max(payables,1);`,
    ['Total Assets:totalAssets','Total Liabilities:totalLiab','Owners Equity:equity','Current Ratio:currentRatio.toFixed(2),"ratio"']],
  ['cash-flow','Cash Flow Calculator','Analyze your cash flow','Business',
    ['operatingIn:Operating Cash In:100000','operatingOut:Operating Cash Out:70000','investingOut:Investing Cash Out:15000','financingIn:Financing Cash In:10000','financingOut:Financing Cash Out:5000'],
    ()=>`const operatingNet=operatingIn-operatingOut;const investingNet=-investingOut;const financingNet=financingIn-financingOut;const netCashFlow=operatingNet+investingNet+financingNet;`,
    ['Operating Cash Flow:operatingNet','Investing Cash Flow:investingNet','Financing Cash Flow:financingNet','Net Cash Flow:netCashFlow']],
  ['break-even','Break-Even Analysis','Find your break-even point','Business',
    ['fixedCosts:Fixed Costs:50000','pricePerUnit:Price Per Unit:50','variableCost:Variable Cost Per Unit:30'],
    ()=>`const contribution=pricePerUnit-variableCost;const breakEvenUnits=contribution>0?Math.ceil(fixedCosts/contribution):Infinity;const breakEvenRevenue=breakEvenUnits*pricePerUnit;const margin=pricePerUnit>0?(contribution/pricePerUnit*100):0;`,
    ['Contribution Margin:contribution','Break-Even Units:breakEvenUnits,"units"','Break-Even Revenue:breakEvenRevenue','Margin %:margin,"%"']],
  ['budget-planner','Budget Planner','Plan your monthly budget','Personal Finance',
    ['income:Monthly Income:6000','housing:Housing:1800','food:Food:500','transport:Transportation:400','utilities:Utilities:200','insurance:Insurance:300','savings:Savings Goal:600'],
    ()=>`const totalExpenses=housing+food+transport+utilities+insurance;const remaining=income-totalExpenses-savings;const savingsRate=income>0?(savings/income*100):0;const expenseRate=income>0?(totalExpenses/income*100):0;`,
    ['Total Expenses:totalExpenses','Savings:savings','Remaining:remaining','Savings Rate:savingsRate,"%"','Expense Ratio:expenseRate,"%"']],
  ['net-worth','Net Worth Calculator','Calculate your total net worth','Personal Finance',
    ['cash:Cash & Savings:25000','investments:Investments:50000','retirement:Retirement Accounts:120000','realEstate:Real Estate:300000','mortgage:Mortgage:220000','loans:Other Loans:15000','creditCards:Credit Card Debt:3000'],
    ()=>`const totalAssets=cash+investments+retirement+realEstate;const totalDebt=mortgage+loans+creditCards;const netWorth=totalAssets-totalDebt;const debtToAsset=totalAssets>0?(totalDebt/totalAssets*100):0;`,
    ['Total Assets:totalAssets','Total Liabilities:totalDebt','Net Worth:netWorth','Debt-to-Asset Ratio:debtToAsset,"%"']],
  ['debt-payoff','Debt Payoff Calculator','Plan your debt payoff strategy','Personal Finance',
    ['balance:Debt Balance:20000','rate:Interest Rate (%):18','payment:Monthly Payment:500'],
    ()=>`const r=rate/100/12;const months=r>0?Math.ceil(-Math.log(1-r*balance/payment)/Math.log(1+r)):Math.ceil(balance/payment);const totalPaid=months*payment;const totalInterest=totalPaid-balance;const years=Math.floor(months/12);const remMonths=months%12;`,
    ['Months to Pay Off:months,"months"','Years:years+" yrs "+remMonths+" mo","text"','Total Paid:totalPaid','Total Interest:totalInterest']],
  ['savings-goal','Savings Goal Calculator','Plan to reach your savings goal','Personal Finance',
    ['goal:Savings Goal:50000','current:Current Savings:5000','monthly:Monthly Contribution:500','rate:Annual Return (%):5'],
    ()=>`const r=rate/100/12;const needed=goal-current;const months=r>0?Math.ceil(Math.log((needed*r/monthly)+1)/Math.log(1+r)):Math.ceil(needed/monthly);const totalContrib=months*monthly;const interest=totalContrib+current-needed+goal-totalContrib-current;const years=Math.floor(months/12);`,
    ['Months to Goal:months,"months"','Years:years+" yrs "+(months%12)+" mo","text"','Total Contributions:totalContrib','Amount Needed:needed']],
  ['compound-interest','Compound Interest Calculator','See the power of compound interest','Personal Finance',
    ['principal:Initial Investment:10000','monthly:Monthly Contribution:500','rate:Annual Rate (%):7','years:Years:30'],
    ()=>`const r=rate/100/12;const n=years*12;const fv=principal*Math.pow(1+r,n)+monthly*(Math.pow(1+r,n)-1)/Math.max(r,0.0001);const totalContrib=principal+monthly*n;const interest=fv-totalContrib;`,
    ['Future Value:fv','Total Contributed:totalContrib','Interest Earned:interest','Growth Multiple:(fv/Math.max(totalContrib,1)).toFixed(2)+"x","text"']],
  ['loan-amortization','Loan Amortization Calculator','Calculate loan payments and amortization','Personal Finance',
    ['principal:Loan Amount:300000','rate:Interest Rate (%):6.5','years:Loan Term (years):30'],
    ()=>`const r=rate/100/12;const n=years*12;const payment=r>0?principal*(r*Math.pow(1+r,n))/(Math.pow(1+r,n)-1):principal/n;const totalPaid=payment*n;const totalInterest=totalPaid-principal;`,
    ['Monthly Payment:payment','Total Paid:totalPaid','Total Interest:totalInterest','Interest/Principal Ratio:(totalInterest/principal*100).toFixed(1)+"%","text"']],
  ['paycheck','Paycheck Calculator','Calculate your take-home pay per paycheck','Income Tax',
    ['salary:Annual Salary:75000','payPeriods:Pay Periods/Year:26','federalRate:Federal Rate (%):22','stateRate:State Rate (%):5','retirement:401k Contribution (%):6'],
    ()=>`const gross=salary/payPeriods;const fed=gross*(federalRate/100);const state=gross*(stateRate/100);const ss=Math.min(gross,168600/payPeriods)*0.062;const med=gross*0.0145;const ret=gross*(retirement/100);const net=gross-fed-state-ss-med-ret;`,
    ['Gross Pay:gross','Federal Tax:fed','State Tax:state','Social Security:ss','Medicare:med','401(k):ret','Net Pay:net']],
  ['overtime','Overtime Calculator','Calculate overtime pay','Income Tax',
    ['hourlyRate:Hourly Rate:25','regularHours:Regular Hours/Week:40','overtimeHours:Overtime Hours/Week:10','weeks:Weeks:52'],
    ()=>`const otRate=hourlyRate*1.5;const weeklyRegular=hourlyRate*regularHours;const weeklyOT=otRate*overtimeHours;const weeklyTotal=weeklyRegular+weeklyOT;const annual=weeklyTotal*weeks;`,
    ['OT Rate:otRate','Weekly Regular Pay:weeklyRegular','Weekly OT Pay:weeklyOT','Weekly Total:weeklyTotal','Annual Total:annual']],
  ['tip-calculator','Tip Calculator','Calculate tips and split bills','General',
    ['bill:Bill Amount:85','tipPercent:Tip Percentage:20','people:Number of People:4'],
    ()=>`const tip=bill*(tipPercent/100);const total=bill+tip;const perPerson=total/Math.max(people,1);const tipPerPerson=tip/Math.max(people,1);`,
    ['Tip Amount:tip','Total:total','Per Person:perPerson','Tip Per Person:tipPerPerson']],
  ['split-bill','Split Bill Calculator','Split a bill with different items','General',
    ['total:Total Bill:150','tax:Tax Amount:12','tip:Tip Amount:25','people:Number of People:5'],
    ()=>`const grandTotal=total+tax+tip;const perPerson=grandTotal/Math.max(people,1);const taxPct=total>0?(tax/total*100):0;const tipPct=total>0?(tip/total*100):0;`,
    ['Grand Total:grandTotal','Per Person:perPerson','Tax Rate:taxPct,"%"','Tip Rate:tipPct,"%"']],
  ['percentage','Percentage Calculator','Calculate percentages easily','General',
    ['value:Value:250','percentage:Percentage:15'],
    ()=>`const result=value*(percentage/100);const inverse=value>0?(percentage/value*100):0;const ofWhat=percentage>0?(value/percentage*100):0;`,
    ['Result:result','% of Value:percentage+"%"+" of "+value+" = "+result,"text"','Value is what % of 100:value/100*100,"%"']],
  ['markup','Markup Calculator','Calculate markup and selling price','Business',
    ['cost:Cost Price:50','markup:Markup (%):60'],
    ()=>`const markupAmt=cost*(markup/100);const sellPrice=cost+markupAmt;const margin=sellPrice>0?(markupAmt/sellPrice*100):0;`,
    ['Markup Amount:markupAmt','Selling Price:sellPrice','Profit Margin:margin,"%"']],
  ['discount','Discount Calculator','Calculate savings from discounts','General',
    ['original:Original Price:200','discount:Discount (%):25','tax:Tax Rate (%):8'],
    ()=>`const savings=original*(discount/100);const salePrice=original-savings;const taxAmt=salePrice*(tax/100);const total=salePrice+taxAmt;`,
    ['Savings:savings','Sale Price:salePrice','Tax:taxAmt','Total After Tax:total']],
  ['sales-commission','Sales Commission Calculator','Calculate sales commissions','Business',
    ['sales:Total Sales:500000','rate:Commission Rate (%):8','bonus:Bonus Threshold:400000','bonusRate:Bonus Rate (%):2'],
    ()=>`const commission=sales*(rate/100);const bonusAmt=sales>bonus?(sales-bonus)*(bonusRate/100):0;const total=commission+bonusAmt;const effective=sales>0?(total/sales*100):0;`,
    ['Base Commission:commission','Bonus:bonusAmt','Total Compensation:total','Effective Rate:effective,"%"']],
  ['roi','ROI Calculator','Calculate Return on Investment','Investments',
    ['investment:Initial Investment:50000','returns:Total Returns:72000','years:Time Period (years):3'],
    ()=>`const gain=returns-investment;const roi=investment>0?(gain/investment*100):0;const annualized=investment>0?((Math.pow(returns/investment,1/Math.max(years,1))-1)*100):0;`,
    ['Net Gain:gain','Total ROI:roi,"%"','Annualized ROI:annualized,"%"']],
  ['npv','NPV Calculator','Calculate Net Present Value','Investments',
    ['initial:Initial Investment:100000','cf1:Year 1 Cash Flow:30000','cf2:Year 2 Cash Flow:35000','cf3:Year 3 Cash Flow:40000','cf4:Year 4 Cash Flow:45000','rate:Discount Rate (%):10'],
    ()=>`const cfs=[cf1,cf2,cf3,cf4];const r=rate/100;let npv=-initial;cfs.forEach((cf,i)=>{npv+=cf/Math.pow(1+r,i+1);});const pi=(npv+initial)/Math.max(initial,1);`,
    ['NPV:npv','Profitability Index:pi.toFixed(2),"ratio"','Decision:npv>0?"Accept":"Reject","text"']],
  ['irr','IRR Calculator','Calculate Internal Rate of Return','Investments',
    ['initial:Initial Investment:100000','cf1:Year 1:25000','cf2:Year 2:30000','cf3:Year 3:35000','cf4:Year 4:40000','cf5:Year 5:45000'],
    ()=>`const cfs=[-initial,cf1,cf2,cf3,cf4,cf5];let irr=0.1;for(let i=0;i<100;i++){let npv=0,dnpv=0;cfs.forEach((cf,t)=>{npv+=cf/Math.pow(1+irr,t);dnpv-=t*cf/Math.pow(1+irr,t+1);});if(Math.abs(dnpv)<0.001)break;irr-=npv/dnpv;}const irrPct=irr*100;`,
    ['IRR:irrPct,"%"','Total Cash Flows:cf1+cf2+cf3+cf4+cf5','Net Profit:cf1+cf2+cf3+cf4+cf5-initial']],
  ['bond-yield','Bond Yield Calculator','Calculate bond yield to maturity','Investments',
    ['faceValue:Face Value:1000','couponRate:Coupon Rate (%):5','price:Current Price:950','years:Years to Maturity:10'],
    ()=>`const coupon=faceValue*(couponRate/100);const currentYield=price>0?(coupon/price*100):0;const ytm=((coupon+(faceValue-price)/years)/((faceValue+price)/2))*100;`,
    ['Annual Coupon:coupon','Current Yield:currentYield,"%"','Approx. YTM:ytm,"%"']],
  ['currency-converter','Currency Converter','Convert between currencies (approximate rates)','General',
    ['amount:Amount:1000','fromRate:From Currency Rate (USD=1):1','toRate:To Currency Rate:0.85'],
    ()=>`const inUSD=amount/Math.max(fromRate,0.001);const converted=inUSD*toRate;const rate=toRate/Math.max(fromRate,0.001);`,
    ['Converted Amount:converted','Exchange Rate:rate.toFixed(4),"rate"','Inverse Rate:(1/Math.max(rate,0.001)).toFixed(4),"rate"']],
  ['inflation','Inflation Calculator','Calculate the impact of inflation','Personal Finance',
    ['amount:Current Amount:100000','rate:Inflation Rate (%):3','years:Years:20'],
    ()=>`const futureValue=amount*Math.pow(1+rate/100,years);const purchasingPower=amount/Math.pow(1+rate/100,years);const totalInflation=(Math.pow(1+rate/100,years)-1)*100;`,
    ['Future Cost:futureValue','Purchasing Power of $'+100000+':purchasingPower','Total Inflation:totalInflation,"%"']],
  ['retirement','Retirement Calculator','Plan your retirement savings','Retirement',
    ['age:Current Age:30','retireAge:Retirement Age:65','savings:Current Savings:50000','monthly:Monthly Savings:1000','rate:Expected Return (%):7','need:Annual Retirement Need:60000'],
    ()=>`const years=Math.max(retireAge-age,1);const r=rate/100/12;const n=years*12;const fv=savings*Math.pow(1+r,n)+monthly*(Math.pow(1+r,n)-1)/Math.max(r,0.0001);const needed=need*25;const gap=needed-fv;const onTrack=fv>=needed;`,
    ['Years to Retirement:years,"years"','Projected Savings:fv','Amount Needed (25x rule):needed','Gap:gap','Status:onTrack?"On Track ✓":"Need More Savings","text"']],
];

// Build the 3 custom tools into the full list
const allTools = [...tools];

for (const [id, name, desc, category, inputs, calcFn, outputs] of toolDefs) {
  const inputDefs = inputs.map(i => { const [varName, label, def] = i.split(':'); return { varName, label, def }; });
  const stateLines = inputDefs.map(i => `const [${i.varName}, set${i.varName[0].toUpperCase()+i.varName.slice(1)}] = useState(${i.def});`).join('\n');
  const calcCode = calcFn();
  const inputJSX = inputDefs.map(i => {
    const setter = `set${i.varName[0].toUpperCase()+i.varName.slice(1)}`;
    return `<div><label className="block text-sm font-medium text-gray-700 mb-1">${i.label}</label>
<input type="number" value={${i.varName}} onChange={e=>${setter}(+e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"/></div>`;
  }).join('\n');
  
  const outputJSX = outputs.map(o => {
    const [label, expr] = o.split(':');
    // Check if it has a format hint
    if (expr.includes(',"text"') || expr.includes(',"ratio"') || expr.includes(',"rate"') || expr.includes(',"units"') || expr.includes(',"months"') || expr.includes(',"years"') || expr.includes(',"%"')) {
      const cleanExpr = expr.replace(/,"[^"]+"/g, '');
      if (expr.includes(',"%"')) {
        return `<div className="flex justify-between"><span className="text-gray-600">${label}</span><span className="font-bold">{(${cleanExpr}).toFixed(2)}%</span></div>`;
      }
      return `<div className="flex justify-between"><span className="text-gray-600">${label}</span><span className="font-bold">{String(${cleanExpr})}</span></div>`;
    }
    return `<div className="flex justify-between"><span className="text-gray-600">${label}</span><span className="font-bold">\${(${expr}).toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>`;
  }).join('\n');

  allTools.push({
    id, name, desc, category,
    code: `
${stateLines}
${calcCode}
return (<div><h2 className="text-2xl font-bold mb-4">${name}</h2>
<p className="text-gray-600 mb-6">${desc}.</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
${inputJSX}
</div>
<div className="bg-emerald-50 rounded-xl p-6"><h3 className="text-lg font-semibold text-emerald-900 mb-3">Results</h3>
<div className="space-y-2">
${outputJSX}
</div></div></div></div>);`
  });
}

console.log(`Total tools: ${allTools.length}`);

// Write each tool component
for (const tool of allTools) {
  const componentName = tool.id.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join('') + 'Tool';
  const content = `import { useState } from 'react';

export default function ${componentName}() {
${tool.code}
}
`;
  wf(`tools/${componentName}.tsx`, content);
}

// Write tools index
const toolsIndex = allTools.map(t => {
  const componentName = t.id.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join('') + 'Tool';
  return `  { id: '${t.id}', name: '${t.name.replace(/'/g, "\\'")}', desc: '${t.desc.replace(/'/g, "\\'")}', category: '${t.category}', component: '${componentName}' },`;
}).join('\n');

wf('data/tools.ts', `export const toolsList = [\n${toolsIndex}\n];\n`);

// ============ BLOG POSTS ============
const blogPosts = [
  { slug: 'complete-guide-tax-brackets-2024', title: 'Complete Guide to Tax Brackets in 2024: How Federal Income Tax Works',
    excerpt: 'Understanding how tax brackets work is essential for every taxpayer. Learn about the 2024 federal income tax brackets, marginal vs effective rates, and strategies to minimize your tax burden.' },
  { slug: 'self-employment-tax-guide', title: 'Self-Employment Tax Guide: Everything Freelancers Need to Know',
    excerpt: 'A comprehensive guide to self-employment taxes for freelancers, contractors, and gig workers. Learn how to calculate, reduce, and pay your SE taxes.' },
  { slug: 'maximize-retirement-contributions', title: 'How to Maximize Your Retirement Contributions and Save on Taxes',
    excerpt: 'Learn strategies to maximize your 401(k), IRA, and HSA contributions while reducing your current tax liability.' },
  { slug: 'small-business-tax-deductions', title: '25 Most Overlooked Small Business Tax Deductions for 2024',
    excerpt: 'Do not miss these commonly overlooked business deductions that could save you thousands on your taxes.' },
  { slug: 'capital-gains-tax-strategies', title: 'Capital Gains Tax Strategies: How to Minimize Investment Taxes',
    excerpt: 'Master capital gains tax planning with strategies like tax-loss harvesting, holding period optimization, and qualified opportunity zones.' },
  { slug: 'estate-planning-tax-guide', title: 'Estate Planning and Tax Guide: Protect Your Wealth for Future Generations',
    excerpt: 'Navigate estate taxes, gift taxes, and trust strategies to preserve your wealth and minimize tax liability for your heirs.' },
  { slug: 'quarterly-estimated-taxes-guide', title: 'Quarterly Estimated Taxes: Complete Guide to Avoiding Penalties',
    excerpt: 'Learn when and how to pay estimated quarterly taxes, calculate the right amount, and avoid underpayment penalties.' },
  { slug: 'tax-filing-status-guide', title: 'Choosing the Right Tax Filing Status: Impact on Your Tax Return',
    excerpt: 'Your filing status affects your tax bracket, deductions, and credits. Learn which status saves you the most money.' },
];

for (const post of blogPosts) {
  const content = generateBlogContent(post);
  wf(`blog/${post.slug}.ts`, content);
}

function generateBlogContent(post) {
  // Generate 2000+ word blog post
  const sections = [
    { title: 'Introduction', content: generateParagraphs(post.title, 3) },
    { title: 'Understanding the Basics', content: generateParagraphs('basics of ' + post.title, 4) },
    { title: 'Key Concepts and Definitions', content: generateParagraphs('key concepts', 4) },
    { title: 'How It Works in Practice', content: generateParagraphs('practical application', 4) },
    { title: 'Common Mistakes to Avoid', content: generateParagraphs('common mistakes', 3) },
    { title: 'Advanced Strategies', content: generateParagraphs('advanced strategies', 4) },
    { title: 'Recent Changes and Updates', content: generateParagraphs('recent updates', 3) },
    { title: 'Frequently Asked Questions', content: generateFAQ(post.title) },
    { title: 'Conclusion', content: generateParagraphs('conclusion', 2) },
  ];

  return `export const post = {
  slug: '${post.slug}',
  title: '${post.title.replace(/'/g, "\\'")}',
  excerpt: '${post.excerpt.replace(/'/g, "\\'")}',
  date: '2024-12-15',
  author: 'OliveLedger Tax Team',
  readTime: '12 min read',
  sections: ${JSON.stringify(sections, null, 2)},
};
`;
}

function generateParagraphs(topic, count) {
  const paragraphs = {
    'Introduction': [
      'Tax planning is one of the most critical aspects of personal and business financial management. Understanding how the tax system works empowers you to make informed decisions that can save you thousands of dollars each year. Whether you are a first-time filer or a seasoned professional, staying updated with the latest tax laws and strategies is essential for optimizing your financial position.',
      'The Internal Revenue Service (IRS) updates tax rules and thresholds annually, making it crucial to stay informed about the latest changes. From adjustments to standard deductions and tax bracket thresholds to new credits and phase-out limits, each tax year brings modifications that can significantly impact your bottom line. In this comprehensive guide, we break down everything you need to know.',
      'Many taxpayers leave money on the table simply because they are unaware of available deductions, credits, and strategic planning opportunities. By taking the time to understand your tax situation and implementing the strategies outlined in this guide, you can minimize your tax liability while remaining fully compliant with federal and state tax laws.',
    ],
    'basics of ': [
      'At its core, the U.S. federal income tax system is progressive, meaning that as your income increases, higher portions of your income are taxed at higher rates. This is fundamentally different from a flat tax system where everyone pays the same percentage regardless of income. Understanding this progressive structure is the first step toward effective tax planning.',
      'The concept of marginal tax rates is frequently misunderstood. Your marginal tax rate is the rate applied to your last dollar of taxable income, not your entire income. For example, if you are in the 24% tax bracket, only the income within that bracket is taxed at 24% — the income below is taxed at lower rates. This means your effective tax rate (total tax divided by total income) is always lower than your marginal rate.',
      'Taxable income is calculated by subtracting deductions from your gross income. You can choose between the standard deduction (which has increased significantly in recent years) or itemized deductions (such as mortgage interest, state and local taxes, and charitable contributions). For most taxpayers, the standard deduction provides the greater benefit, but it is worth calculating both to determine which option minimizes your tax liability.',
      'Beyond deductions, tax credits directly reduce your tax liability dollar-for-dollar, making them even more valuable than deductions. Credits such as the Child Tax Credit, Earned Income Tax Credit, and education credits can significantly reduce the amount you owe. Some credits are even refundable, meaning they can result in a refund even if your tax liability is zero.',
    ],
    'key concepts': [
      'Adjusted Gross Income (AGI) is a crucial figure in tax calculations. It represents your gross income minus specific adjustments such as contributions to traditional IRAs, student loan interest, and self-employment tax deductions. Your AGI determines eligibility for many deductions and credits, making it a key number to understand and potentially optimize.',
      'Modified Adjusted Gross Income (MAGI) adds back certain deductions to your AGI and is used to determine eligibility for Roth IRA contributions, premium tax credits, and other tax benefits. Different tax provisions may define MAGI slightly differently, so it is important to understand which add-backs apply to the specific benefit you are evaluating.',
      'Tax withholding is the mechanism by which your employer deducts estimated taxes from your paycheck throughout the year. The goal is to have your withholding closely match your actual tax liability so that you neither owe a large balance nor receive an excessive refund at filing time. The IRS Form W-4 allows you to adjust your withholding based on your expected tax situation.',
      'Estimated tax payments are required for individuals who expect to owe $1,000 or more in taxes that are not covered by withholding. This typically applies to self-employed individuals, freelancers, investors with significant capital gains, and retirees. Quarterly estimated payments are due on April 15, June 15, September 15, and January 15 of the following year.',
    ],
    'practical application': [
      'Implementing effective tax strategies requires both planning and documentation. Start by gathering all relevant financial documents including W-2s, 1099s, investment statements, and receipts for deductible expenses. Organized record-keeping throughout the year makes tax preparation significantly easier and helps ensure you do not miss any deductions.',
      'Consider the timing of income and deductions as a strategic tool. If you expect to be in a higher tax bracket next year, you might accelerate deductions into the current year or defer income to the following year. Conversely, if you expect lower income next year, it may be beneficial to defer deductions and accelerate income recognition.',
      'Retirement account contributions offer one of the most powerful tax planning tools available. Contributions to traditional 401(k) plans and IRAs reduce your current taxable income, while Roth contributions provide tax-free growth and withdrawals in retirement. The optimal strategy depends on your current tax bracket versus your expected retirement tax bracket.',
      'For business owners, entity structure can significantly impact tax liability. Sole proprietorships, partnerships, S-corporations, and C-corporations each have different tax implications. The qualified business income (QBI) deduction allows eligible pass-through business owners to deduct up to 20% of their qualified business income, but complex rules apply based on income levels and business type.',
    ],
    'common mistakes': [
      'One of the most common tax mistakes is failing to report all income. The IRS receives copies of all W-2s, 1099s, and other income documents, and their matching programs are highly effective at identifying discrepancies. Unreported income can result in penalties, interest, and even criminal prosecution in extreme cases.',
      'Another frequent error is misunderstanding the difference between tax deductions and tax credits. A $1,000 deduction reduces your taxable income by $1,000, saving you $220 if you are in the 22% bracket. A $1,000 credit, however, reduces your actual tax bill by the full $1,000 — making credits significantly more valuable dollar-for-dollar.',
      'Many taxpayers also overlook available deductions and credits simply because they are unaware of them. Common overlooked deductions include educator expenses, student loan interest, health savings account contributions, moving expenses for military members, and various business-related expenses. Keeping informed about available tax benefits is essential for minimizing your tax liability.',
    ],
    'advanced strategies': [
      'Tax-loss harvesting is an advanced strategy used by investors to offset capital gains by selling investments at a loss. These losses can offset an unlimited amount of capital gains, and up to $3,000 of net losses can be deducted against ordinary income. Remaining losses can be carried forward to future tax years. However, the wash sale rule prohibits repurchasing substantially identical securities within 30 days.',
      'Roth conversion strategies can be particularly powerful for individuals who expect to be in a higher tax bracket in retirement or who want to reduce required minimum distributions. By converting traditional IRA or 401(k) funds to a Roth IRA, you pay taxes now at your current rate but enjoy tax-free growth and withdrawals in the future. The key is to convert in years when your income is relatively low.',
      'Charitable giving strategies such as donor-advised funds and qualified charitable distributions (QCDs) can provide significant tax benefits. A donor-advised fund allows you to make a large charitable contribution in one year (bunching strategy) to exceed the standard deduction threshold, while distributing grants to charities over multiple years. QCDs allow individuals over 70½ to donate directly from their IRA to charity, satisfying RMD requirements without increasing taxable income.',
      'For business owners, strategies such as the Section 199A QBI deduction, cost segregation studies for real estate, the research and development tax credit, and strategic entity elections can provide substantial tax savings. Working with a qualified tax professional who understands these complex provisions is highly recommended for maximizing your tax position.',
    ],
    'recent updates': [
      'The Tax Cuts and Jobs Act (TCJA) of 2017 made sweeping changes to the tax code, many of which are set to expire after 2025. These include the increased standard deduction, reduced individual tax rates, the $10,000 SALT deduction cap, and the 20% QBI deduction. Understanding which provisions are temporary is essential for long-term tax planning.',
      'Recent inflation adjustments have increased tax bracket thresholds, standard deductions, and contribution limits for retirement accounts. For 2024, the standard deduction is $14,600 for single filers and $29,200 for married filing jointly. The 401(k) contribution limit increased to $23,000 ($30,500 for those 50 and older), and the IRA limit is $7,000 ($8,000 for those 50 and older).',
      'The IRS has also enhanced its enforcement capabilities with additional funding from the Inflation Reduction Act. This includes increased auditing of high-income taxpayers, improved technology for detecting unreported income, and expanded taxpayer services. Ensuring accurate and complete tax reporting has never been more important.',
    ],
    'conclusion': [
      'Effective tax planning is not a once-a-year activity — it is an ongoing process that should be integrated into your overall financial strategy. By understanding the tax system, staying informed about changes, and implementing strategic planning techniques, you can minimize your tax liability while building long-term wealth.',
      'Remember that tax laws are complex and constantly evolving. While the tools and information provided in this guide are designed to help you make informed decisions, consulting with a qualified tax professional is recommended for complex situations. Use the interactive calculators on OliveLedger to model different scenarios and optimize your tax strategy throughout the year.',
    ],
  };
  
  const key = Object.keys(paragraphs).find(k => topic.includes(k)) || 'Introduction';
  const ps = paragraphs[key] || paragraphs['Introduction'];
  return ps.slice(0, count).join('\n\n');
}

function generateFAQ(title) {
  return `**Q: How often do tax laws change?**\nA: Tax laws can change annually through legislation and IRS adjustments. Bracket thresholds, standard deductions, and contribution limits are typically adjusted for inflation each year. Major tax reform legislation occurs less frequently but can make sweeping changes to the tax code.\n\n**Q: Should I hire a tax professional or file myself?**\nA: The answer depends on the complexity of your tax situation. If you have straightforward W-2 income and claim the standard deduction, tax software may be sufficient. However, if you have self-employment income, investments, rental properties, or complex deductions, a qualified tax professional can often save you more than their fee.\n\n**Q: What records should I keep for tax purposes?**\nA: Generally, you should keep tax records for at least three years from the filing date (or the date you filed, whichever is later). For property records, keep documentation for as long as you own the asset plus three years after disposal. Key records include W-2s, 1099s, receipts for deductible expenses, investment statements, and property records.\n\n**Q: What happens if I make a mistake on my tax return?**\nA: If you discover an error after filing, you can file an amended return using Form 1040-X. If the IRS discovers an error, they will typically send you a notice explaining the discrepancy and any additional tax owed. Honest mistakes generally result in interest and minor penalties, while intentional fraud carries much more severe consequences.`;
}

// Write blog index
const blogIndex = blogPosts.map(p => `  { slug: '${p.slug}', title: '${p.title.replace(/'/g, "\\'")}', excerpt: '${p.excerpt.replace(/'/g, "\\'")}', date: '2024-12-15', author: 'OliveLedger Tax Team', readTime: '12 min read' },`).join('\n');
wf('data/blogPosts.ts', `export const blogPostsList = [\n${blogIndex}\n];\n`);

// ============ MAIN APP FILES ============

// App.tsx
wf('App.tsx', `import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ToolsPage from './pages/ToolsPage';
import ToolPage from './pages/ToolPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import AboutPage from './pages/AboutPage';

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/tools" element={<ToolsPage />} />
            <Route path="/tools/:toolId" element={<ToolPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
}
`);

// main.tsx
wf('main.tsx', `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
`);

// Layout
wf('components/Layout.tsx', `import { Outlet, Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function Layout() {
  const location = useLocation();
  const crumbs = location.pathname.split('/').filter(Boolean);
  
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>OliveLedger - Professional Tax & Accounting Tools</title>
        <meta name="description" content="Free professional tax calculators and accounting tools. Calculate taxes, plan retirement, manage business finances with 50+ interactive tools." />
        <meta property="og:title" content="OliveLedger - Professional Tax & Accounting Tools" />
        <meta property="og:description" content="Free professional tax calculators and accounting tools for individuals and businesses." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://oliveledger.netlify.app" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="OliveLedger - Professional Tax & Accounting Tools" />
        <meta name="twitter:description" content="Free professional tax calculators and accounting tools." />
        <link rel="canonical" href={"https://oliveledger.netlify.app" + location.pathname} />
        <script type="application/ld+json">{\`{
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "OliveLedger",
          "url": "https://oliveledger.netlify.app",
          "description": "Professional tax and accounting tools",
          "potentialAction": {
            "@type": "SearchAction",
            "target": "https://oliveledger.netlify.app/tools?q={search_term_string}",
            "query-input": "required name=search_term_string"
          }
        }\`}</script>
      </Helmet>
      
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">OL</span>
              </div>
              <span className="text-xl font-bold text-gray-900">OliveLedger</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/tools" className="text-gray-600 hover:text-emerald-600 font-medium transition-colors">Tools</Link>
              <Link to="/blog" className="text-gray-600 hover:text-emerald-600 font-medium transition-colors">Blog</Link>
              <Link to="/about" className="text-gray-600 hover:text-emerald-600 font-medium transition-colors">About</Link>
            </nav>
            <div className="md:hidden">
              <Link to="/tools" className="text-gray-600 hover:text-emerald-600 px-3 py-2 text-sm font-medium">Tools</Link>
              <Link to="/blog" className="text-gray-600 hover:text-emerald-600 px-3 py-2 text-sm font-medium">Blog</Link>
            </div>
          </div>
        </div>
      </header>

      {crumbs.length > 0 && (
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2 text-sm text-gray-500">
            <li><Link to="/" className="hover:text-emerald-600">Home</Link></li>
            {crumbs.map((crumb, i) => (
              <li key={i} className="flex items-center space-x-2">
                <span>/</span>
                <Link to={'/' + crumbs.slice(0, i + 1).join('/')} className="hover:text-emerald-600 capitalize">
                  {crumb.replace(/-/g, ' ')}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <main>
        <Outlet />
      </main>

      <footer className="bg-gray-50 border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">OL</span>
                </div>
                <span className="text-lg font-bold text-gray-900">OliveLedger</span>
              </div>
              <p className="text-gray-500 text-sm">Professional tax and accounting tools to help you make smarter financial decisions.</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Tools</h4>
              <div className="space-y-2 text-sm text-gray-500">
                <div><Link to="/tools/tax-bracket" className="hover:text-emerald-600">Tax Bracket Calculator</Link></div>
                <div><Link to="/tools/paycheck" className="hover:text-emerald-600">Paycheck Calculator</Link></div>
                <div><Link to="/tools/compound-interest" className="hover:text-emerald-600">Compound Interest</Link></div>
                <div><Link to="/tools" className="hover:text-emerald-600">All Tools →</Link></div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Resources</h4>
              <div className="space-y-2 text-sm text-gray-500">
                <div><Link to="/blog" className="hover:text-emerald-600">Blog</Link></div>
                <div><Link to="/about" className="hover:text-emerald-600">About Us</Link></div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Legal</h4>
              <p className="text-xs text-gray-400">OliveLedger provides tools for informational purposes only. Consult a qualified tax professional for advice specific to your situation.</p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm text-gray-400">
            © {new Date().getFullYear()} OliveLedger. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
`);

// HomePage
wf('pages/HomePage.tsx', `import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { toolsList } from '../data/tools';
import { blogPostsList } from '../data/blogPosts';

export default function HomePage() {
  const featured = toolsList.slice(0, 8);
  const categories = [...new Set(toolsList.map(t => t.category))];
  
  return (
    <div>
      <Helmet>
        <title>OliveLedger - Free Professional Tax & Accounting Tools</title>
        <script type="application/ld+json">{\`{
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "OliveLedger",
          "url": "https://oliveledger.netlify.app",
          "description": "Professional tax and accounting tools"
        }\`}</script>
      </Helmet>
      
      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-50 via-white to-teal-50 py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight">
              Professional Tax &<br /><span className="text-emerald-600">Accounting Tools</span>
            </h1>
            <p className="mt-6 text-xl text-gray-600 leading-relaxed">
              50+ free calculators and tools to help you navigate taxes, plan retirement, manage business finances, and make smarter financial decisions.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/tools" className="inline-flex items-center justify-center px-8 py-3 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200">
                Explore All Tools →
              </Link>
              <Link to="/blog" className="inline-flex items-center justify-center px-8 py-3 bg-white text-gray-700 font-semibold rounded-lg border border-gray-300 hover:border-emerald-300 hover:text-emerald-600 transition-colors">
                Read Tax Guides
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Tool Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map(cat => (
              <Link key={cat} to={\`/tools?category=\${encodeURIComponent(cat)}\`}
                className="bg-gray-50 hover:bg-emerald-50 border border-gray-200 hover:border-emerald-200 rounded-xl p-6 text-center transition-all group">
                <h3 className="font-semibold text-gray-900 group-hover:text-emerald-700">{cat}</h3>
                <p className="text-sm text-gray-500 mt-1">{toolsList.filter(t=>t.category===cat).length} tools</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Tools */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Popular Tools</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">Our most-used calculators and tools for tax planning and financial analysis.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map(tool => (
              <Link key={tool.id} to={\`/tools/\${tool.id}\`}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg hover:border-emerald-200 transition-all group">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-emerald-200 transition-colors">
                  <span className="text-emerald-700 font-bold text-sm">{tool.name[0]}</span>
                </div>
                <h3 className="font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors">{tool.name}</h3>
                <p className="text-sm text-gray-500 mt-2">{tool.desc}</p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/tools" className="text-emerald-600 font-semibold hover:text-emerald-700">View all {toolsList.length} tools →</Link>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Latest Tax Guides</h2>
          <p className="text-gray-600 text-center mb-12">Expert insights and strategies to help you save on taxes.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPostsList.slice(0,6).map(post => (
              <Link key={post.slug} to={\`/blog/\${post.slug}\`}
                className="group">
                <div className="bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl h-40 mb-4 flex items-center justify-center">
                  <span className="text-emerald-700 font-bold text-lg px-4 text-center">{post.title.split(':')[0]}</span>
                </div>
                <h3 className="font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors">{post.title}</h3>
                <p className="text-sm text-gray-500 mt-2 line-clamp-2">{post.excerpt}</p>
                <p className="text-xs text-gray-400 mt-2">{post.date} · {post.readTime}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-emerald-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Take Control of Your Finances</h2>
          <p className="text-emerald-100 text-lg mb-8">Use our free professional-grade tools to calculate taxes, plan retirement, and manage your money smarter.</p>
          <Link to="/tools" className="inline-flex items-center px-8 py-3 bg-white text-emerald-700 font-semibold rounded-lg hover:bg-emerald-50 transition-colors">
            Get Started — It's Free
          </Link>
        </div>
      </section>
    </div>
  );
}
`);

// ToolsPage
wf('pages/ToolsPage.tsx', `import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { toolsList } from '../data/tools';

export default function ToolsPage() {
  const [search, setSearch] = useState('');
  const [searchParams] = useSearchParams();
  const catFilter = searchParams.get('category') || '';
  const categories = ['All', ...new Set(toolsList.map(t => t.category))];
  const [activeCat, setActiveCat] = useState(catFilter || 'All');
  
  const filtered = toolsList.filter(t => {
    const matchCat = activeCat === 'All' || t.category === activeCat;
    const matchSearch = !search || t.name.toLowerCase().includes(search.toLowerCase()) || t.desc.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Helmet>
        <title>Free Tax & Accounting Tools | OliveLedger</title>
        <meta name="description" content="50+ free tax calculators, accounting tools, and financial calculators. Tax brackets, payroll, retirement, investments, and more." />
      </Helmet>
      
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900">Tax & Accounting Tools</h1>
        <p className="text-gray-600 mt-3 text-lg">{toolsList.length} free professional calculators and tools</p>
      </div>

      <div className="mb-8">
        <input type="text" placeholder="Search tools..." value={search} onChange={e => setSearch(e.target.value)}
          className="w-full max-w-md mx-auto block border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-transparent" />
      </div>

      <div className="flex flex-wrap gap-2 justify-center mb-10">
        {categories.map(cat => (
          <button key={cat} onClick={() => setActiveCat(cat)}
            className={\`px-4 py-2 rounded-full text-sm font-medium transition-colors \${activeCat === cat ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}\`}>
            {cat}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(tool => (
          <Link key={tool.id} to={\`/tools/\${tool.id}\`}
            className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg hover:border-emerald-200 transition-all group">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">{tool.category}</span>
                <h3 className="font-semibold text-gray-900 mt-3 group-hover:text-emerald-700 transition-colors">{tool.name}</h3>
                <p className="text-sm text-gray-500 mt-2">{tool.desc}</p>
              </div>
              <span className="text-gray-300 group-hover:text-emerald-500 transition-colors text-xl">→</span>
            </div>
          </Link>
        ))}
      </div>
      
      {filtered.length === 0 && (
        <div className="text-center py-12 text-gray-500">No tools found matching your search.</div>
      )}
    </div>
  );
}
`);

// ToolPage - dynamic tool loader
const toolImports = allTools.map(t => {
  const cn = t.id.split('-').map(w=>w[0].toUpperCase()+w.slice(1)).join('') + 'Tool';
  return `  '${t.id}': lazy(() => import('../tools/${cn}')),`;
}).join('\n');

wf('pages/ToolPage.tsx', `import { Suspense, lazy } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { toolsList } from '../data/tools';

const toolComponents: Record<string, React.LazyExoticComponent<any>> = {
${toolImports}
};

export default function ToolPage() {
  const { toolId } = useParams();
  const tool = toolsList.find(t => t.id === toolId);
  const Component = toolId ? toolComponents[toolId] : null;

  if (!tool || !Component) {
    return <div className="max-w-7xl mx-auto px-4 py-12 text-center"><h1 className="text-2xl font-bold">Tool not found</h1><Link to="/tools" className="text-emerald-600 mt-4 inline-block">← Back to tools</Link></div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Helmet>
        <title>{tool.name} | OliveLedger</title>
        <meta name="description" content={tool.desc} />
        <meta property="og:title" content={tool.name + ' | OliveLedger'} />
        <meta property="og:description" content={tool.desc} />
        <script type="application/ld+json">{\`{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "\${tool.name}",
          "description": "\${tool.desc}",
          "url": "https://oliveledger.netlify.app/tools/\${tool.id}",
          "applicationCategory": "FinanceApplication",
          "operatingSystem": "Web",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }
        }\`}</script>
      </Helmet>
      
      <Link to="/tools" className="text-emerald-600 hover:text-emerald-700 text-sm font-medium mb-6 inline-block">← All Tools</Link>
      
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-8">
        <Suspense fallback={<div className="text-center py-12 text-gray-400">Loading calculator...</div>}>
          <Component />
        </Suspense>
      </div>

      <div className="mt-8 bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
        <strong>Disclaimer:</strong> This calculator provides estimates for informational purposes only. Consult a qualified tax professional for advice specific to your situation.
      </div>
    </div>
  );
}
`);

// BlogPage
wf('pages/BlogPage.tsx', `import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { blogPostsList } from '../data/blogPosts';

export default function BlogPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Helmet>
        <title>Tax & Accounting Blog | OliveLedger</title>
        <meta name="description" content="Expert tax guides, strategies, and tips to help you save money and stay compliant." />
      </Helmet>
      
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900">Tax & Accounting Blog</h1>
        <p className="text-gray-600 mt-3 text-lg">Expert guides and strategies for smarter financial decisions</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {blogPostsList.map(post => (
          <Link key={post.slug} to={\`/blog/\${post.slug}\`} className="group">
            <article className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all">
              <div className="bg-gradient-to-br from-emerald-100 to-teal-100 h-48 flex items-center justify-center p-6">
                <span className="text-emerald-800 font-bold text-lg text-center">{post.title.split(':')[0]}</span>
              </div>
              <div className="p-6">
                <h2 className="font-semibold text-lg text-gray-900 group-hover:text-emerald-700 transition-colors">{post.title}</h2>
                <p className="text-gray-500 text-sm mt-2 line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center mt-4 text-xs text-gray-400">
                  <span>{post.author}</span>
                  <span className="mx-2">·</span>
                  <span>{post.date}</span>
                  <span className="mx-2">·</span>
                  <span>{post.readTime}</span>
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </div>
  );
}
`);

// BlogPostPage
const blogImports = blogPosts.map(p => `  '${p.slug}': () => import('../blog/${p.slug}'),`).join('\n');

wf('pages/BlogPostPage.tsx', `import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useState, useEffect } from 'react';

const blogModules: Record<string, () => Promise<any>> = {
${blogImports}
};

export default function BlogPostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState<any>(null);

  useEffect(() => {
    if (slug && blogModules[slug]) {
      blogModules[slug]().then(m => setPost(m.post));
    }
  }, [slug]);

  if (!post) return <div className="max-w-3xl mx-auto px-4 py-12 text-center text-gray-400">Loading...</div>;

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Helmet>
        <title>{post.title} | OliveLedger Blog</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{\`{
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": "\${post.title}",
          "description": "\${post.excerpt}",
          "author": { "@type": "Organization", "name": "OliveLedger" },
          "datePublished": "\${post.date}",
          "publisher": { "@type": "Organization", "name": "OliveLedger" }
        }\`}</script>
      </Helmet>

      <Link to="/blog" className="text-emerald-600 hover:text-emerald-700 text-sm font-medium mb-6 inline-block">← Back to Blog</Link>

      <header className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">{post.title}</h1>
        <div className="flex items-center mt-4 text-sm text-gray-500">
          <span>{post.author}</span>
          <span className="mx-2">·</span>
          <span>{post.date}</span>
          <span className="mx-2">·</span>
          <span>{post.readTime}</span>
        </div>
      </header>

      <div className="prose prose-lg max-w-none prose-emerald">
        {post.sections.map((section: any, i: number) => (
          <section key={i} className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{section.title}</h2>
            {section.content.split('\\n\\n').map((p: string, j: number) => (
              <p key={j} className="text-gray-700 leading-relaxed mb-4">{p}</p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}
`);

// AboutPage
wf('pages/AboutPage.tsx', `import { Helmet } from 'react-helmet-async';

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Helmet>
        <title>About OliveLedger | Professional Tax & Accounting Tools</title>
        <meta name="description" content="OliveLedger provides free professional-grade tax calculators and accounting tools for individuals and businesses." />
      </Helmet>
      
      <h1 className="text-4xl font-bold text-gray-900 mb-6">About OliveLedger</h1>
      
      <div className="prose prose-lg max-w-none">
        <p className="text-gray-700 leading-relaxed">OliveLedger is a free, professional-grade suite of tax and accounting tools designed to help individuals and businesses make informed financial decisions. Our mission is to democratize access to financial planning tools that were once available only through expensive software or professional advisors.</p>
        
        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Our Mission</h2>
        <p className="text-gray-700 leading-relaxed">We believe everyone deserves access to accurate, easy-to-use financial calculators. Whether you're a freelancer estimating quarterly taxes, a small business owner planning expenses, or an individual planning for retirement, OliveLedger provides the tools you need — completely free.</p>
        
        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">What We Offer</h2>
        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>50+ interactive tax and accounting calculators</li>
          <li>Expert-written tax guides and educational content</li>
          <li>Up-to-date calculations based on current tax law</li>
          <li>Mobile-friendly design for on-the-go calculations</li>
          <li>No registration required — use all tools instantly</li>
        </ul>

        <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Disclaimer</h2>
        <p className="text-gray-700 leading-relaxed">OliveLedger tools are provided for informational and educational purposes only. They should not be considered tax advice. Always consult with a qualified tax professional or CPA for advice specific to your financial situation.</p>
      </div>
    </div>
  );
}
`);

// Write public files
const pubDir = path.join(__dirname, 'public');

// robots.txt
fs.writeFileSync(path.join(pubDir, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: https://oliveledger.netlify.app/sitemap.xml
`);

// sitemap.xml
const toolUrls = allTools.map(t => `  <url><loc>https://oliveledger.netlify.app/tools/${t.id}</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>`).join('\n');
const blogUrls = blogPosts.map(p => `  <url><loc>https://oliveledger.netlify.app/blog/${p.slug}</loc><changefreq>monthly</changefreq><priority>0.7</priority></url>`).join('\n');

fs.writeFileSync(path.join(pubDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemapns.org/schemas/sitemap/0.9">
  <url><loc>https://oliveledger.netlify.app/</loc><changefreq>daily</changefreq><priority>1.0</priority></url>
  <url><loc>https://oliveledger.netlify.app/tools</loc><changefreq>weekly</changefreq><priority>0.9</priority></url>
  <url><loc>https://oliveledger.netlify.app/blog</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>
  <url><loc>https://oliveledger.netlify.app/about</loc><changefreq>monthly</changefreq><priority>0.5</priority></url>
${toolUrls}
${blogUrls}
</urlset>
`);

console.log('All files generated successfully!');
console.log(`Tools: ${allTools.length}`);
console.log(`Blog posts: ${blogPosts.length}`);
