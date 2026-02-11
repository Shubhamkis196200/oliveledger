import { Link } from 'react-router-dom';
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
          <Link key={post.slug} to={`/blog/${post.slug}`} className="group">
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
