import { Helmet } from 'react-helmet-async';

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
