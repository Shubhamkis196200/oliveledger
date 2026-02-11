import { Outlet, Link, useLocation } from 'react-router-dom';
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
        <script type="application/ld+json">{`{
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
        }`}</script>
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
