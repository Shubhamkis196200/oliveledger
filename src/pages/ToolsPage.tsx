import { useState } from 'react';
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
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCat === cat ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
            {cat}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(tool => (
          <Link key={tool.id} to={`/tools/${tool.id}`}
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
