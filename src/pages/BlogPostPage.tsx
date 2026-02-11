import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useState, useEffect } from 'react';

const blogModules: Record<string, () => Promise<any>> = {
  'complete-guide-tax-brackets-2024': () => import('../blog/complete-guide-tax-brackets-2024'),
  'self-employment-tax-guide': () => import('../blog/self-employment-tax-guide'),
  'maximize-retirement-contributions': () => import('../blog/maximize-retirement-contributions'),
  'small-business-tax-deductions': () => import('../blog/small-business-tax-deductions'),
  'capital-gains-tax-strategies': () => import('../blog/capital-gains-tax-strategies'),
  'estate-planning-tax-guide': () => import('../blog/estate-planning-tax-guide'),
  'quarterly-estimated-taxes-guide': () => import('../blog/quarterly-estimated-taxes-guide'),
  'tax-filing-status-guide': () => import('../blog/tax-filing-status-guide'),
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
        <script type="application/ld+json">{`{
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": "${post.title}",
          "description": "${post.excerpt}",
          "author": { "@type": "Organization", "name": "OliveLedger" },
          "datePublished": "${post.date}",
          "publisher": { "@type": "Organization", "name": "OliveLedger" }
        }`}</script>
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
            {section.content.split('\n\n').map((p: string, j: number) => (
              <p key={j} className="text-gray-700 leading-relaxed mb-4">{p}</p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}
