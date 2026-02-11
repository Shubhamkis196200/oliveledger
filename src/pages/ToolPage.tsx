import { Suspense, lazy } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { toolsList } from '../data/tools';

const toolComponents: Record<string, React.LazyExoticComponent<any>> = {
  'tax-bracket': lazy(() => import('../tools/TaxBracketTool')),
  'w2-estimator': lazy(() => import('../tools/W2EstimatorTool')),
  '1099-calculator': lazy(() => import('../tools/Calculator1099Tool')),
  'capital-gains': lazy(() => import('../tools/CapitalGainsTool')),
  'depreciation': lazy(() => import('../tools/DepreciationTool')),
  'payroll-tax': lazy(() => import('../tools/PayrollTaxTool')),
  'sales-tax': lazy(() => import('../tools/SalesTaxTool')),
  'self-employment-tax': lazy(() => import('../tools/SelfEmploymentTaxTool')),
  'estate-tax': lazy(() => import('../tools/EstateTaxTool')),
  'gift-tax': lazy(() => import('../tools/GiftTaxTool')),
  'amt': lazy(() => import('../tools/AmtTool')),
  'qbi-deduction': lazy(() => import('../tools/QbiDeductionTool')),
  'child-tax-credit': lazy(() => import('../tools/ChildTaxCreditTool')),
  'eitc': lazy(() => import('../tools/EitcTool')),
  'standard-vs-itemized': lazy(() => import('../tools/StandardVsItemizedTool')),
  'home-office': lazy(() => import('../tools/HomeOfficeTool')),
  'mileage': lazy(() => import('../tools/MileageTool')),
  'hsa': lazy(() => import('../tools/HsaTool')),
  '401k': lazy(() => import('../tools/FourO1kTool')),
  'ira': lazy(() => import('../tools/IraTool')),
  'roth-conversion': lazy(() => import('../tools/RothConversionTool')),
  'rmd': lazy(() => import('../tools/RmdTool')),
  'tax-loss-harvesting': lazy(() => import('../tools/TaxLossHarvestingTool')),
  'estimated-quarterly': lazy(() => import('../tools/EstimatedQuarterlyTool')),
  'business-expense': lazy(() => import('../tools/BusinessExpenseTool')),
  'invoice-generator': lazy(() => import('../tools/InvoiceGeneratorTool')),
  'profit-loss': lazy(() => import('../tools/ProfitLossTool')),
  'balance-sheet': lazy(() => import('../tools/BalanceSheetTool')),
  'cash-flow': lazy(() => import('../tools/CashFlowTool')),
  'break-even': lazy(() => import('../tools/BreakEvenTool')),
  'budget-planner': lazy(() => import('../tools/BudgetPlannerTool')),
  'net-worth': lazy(() => import('../tools/NetWorthTool')),
  'debt-payoff': lazy(() => import('../tools/DebtPayoffTool')),
  'savings-goal': lazy(() => import('../tools/SavingsGoalTool')),
  'compound-interest': lazy(() => import('../tools/CompoundInterestTool')),
  'loan-amortization': lazy(() => import('../tools/LoanAmortizationTool')),
  'paycheck': lazy(() => import('../tools/PaycheckTool')),
  'overtime': lazy(() => import('../tools/OvertimeTool')),
  'tip-calculator': lazy(() => import('../tools/TipCalculatorTool')),
  'split-bill': lazy(() => import('../tools/SplitBillTool')),
  'percentage': lazy(() => import('../tools/PercentageTool')),
  'markup': lazy(() => import('../tools/MarkupTool')),
  'discount': lazy(() => import('../tools/DiscountTool')),
  'sales-commission': lazy(() => import('../tools/SalesCommissionTool')),
  'roi': lazy(() => import('../tools/RoiTool')),
  'npv': lazy(() => import('../tools/NpvTool')),
  'irr': lazy(() => import('../tools/IrrTool')),
  'bond-yield': lazy(() => import('../tools/BondYieldTool')),
  'currency-converter': lazy(() => import('../tools/CurrencyConverterTool')),
  'inflation': lazy(() => import('../tools/InflationTool')),
  'retirement': lazy(() => import('../tools/RetirementTool')),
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
        <script type="application/ld+json">{`{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "${tool.name}",
          "description": "${tool.desc}",
          "url": "https://oliveledger.netlify.app/tools/${tool.id}",
          "applicationCategory": "FinanceApplication",
          "operatingSystem": "Web",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }
        }`}</script>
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
