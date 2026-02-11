import { Link } from 'react-router-dom';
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
        <script type="application/ld+json">{`{
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "OliveLedger",
          "url": "https://oliveledger.netlify.app",
          "description": "Professional tax and accounting tools"
        }`}</script>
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
              <Link key={cat} to={`/tools?category=${encodeURIComponent(cat)}`}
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
              <Link key={tool.id} to={`/tools/${tool.id}`}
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
              <Link key={post.slug} to={`/blog/${post.slug}`}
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
