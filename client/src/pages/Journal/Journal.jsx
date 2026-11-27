import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '../../components/layout/PageLayout';
import FadeIn from '../../components/animation/FadeIn';
import api from '../../services/api';

const categories = [
  'All',
  'Faith',
  'Growth',
  'Healing',
  'Friendship',
  'Becoming',
  'Self-discovery',
  'Encouragement',
  'Reflections',
];

const Journal = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });

  const fetchArticles = async (page = 1) => {
    try {
      setLoading(true);
      const params = { page, limit: 9 };
      if (activeCategory !== 'All') params.category = activeCategory;
      const { data } = await api.get('/journal', { params });
      setArticles(data.articles);
      setPagination(data.pagination);
    } catch (err) {
      console.error('Failed to load articles:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles(1);
  }, [activeCategory]);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <PageLayout
      title="Journal"
      description="Reflections on faith, growth, healing, friendship and becoming — from the Bloom Girls community."
    >
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-36 md:pb-20 bg-gradient-to-b from-bloom-cream to-bloom-ivory">
        <div className="page-container text-center max-w-3xl mx-auto">
          <FadeIn>
            <p className="section-label mb-4">Reflections &amp; Stories</p>
            <h1 className="section-heading mb-6">
              The Bloom Girls{' '}
              <span className="italic text-bloom-mauve">Journal.</span>
            </h1>
            <p className="text-bloom-brown text-lg leading-relaxed">
              Words for the heart. Reflections on faith, growth, healing,
              friendship and the beautiful journey of becoming.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Category Filter */}
      <section className="bg-bloom-ivory border-b border-bloom-rose-border/50 sticky top-20 z-30">
        <div className="page-container py-4 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-body font-medium transition-all duration-300 whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-bloom-dusty-rose text-bloom-plum'
                    : 'bg-bloom-warm-white text-bloom-cocoa hover:bg-bloom-cream border border-bloom-rose-border/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 md:py-20 bg-bloom-ivory">
        <div className="page-container">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-2 border-bloom-dusty-rose border-t-transparent rounded-full animate-spin" />
            </div>
          ) : articles.length === 0 ? (
            <FadeIn className="text-center py-20 max-w-md mx-auto">
              <span className="text-5xl block mb-4">📖</span>
              <h3 className="font-heading text-2xl text-bloom-plum mb-3">
                No articles yet
              </h3>
              <p className="text-bloom-cocoa leading-relaxed">
                Our journal is being prepared. Beautiful reflections and stories
                are on their way.
              </p>
            </FadeIn>
          ) : (
            <>
              {/* Featured first article (larger) */}
              {articles.length > 0 && (
                <FadeIn className="mb-12">
                  <Link
                    to={`/journal/${articles[0].slug}`}
                    className="group grid md:grid-cols-2 gap-6 md:gap-10 card p-0 overflow-hidden"
                  >
                    <div className="aspect-[16/10] md:aspect-auto bg-gradient-to-br from-bloom-dusty-rose/20 to-bloom-lavender/15 overflow-hidden">
                      {articles[0].featuredImage ? (
                        <img
                          src={articles[0].featuredImage}
                          alt={articles[0].title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center min-h-[240px]">
                          <span className="text-5xl">🌸</span>
                        </div>
                      )}
                    </div>
                    <div className="p-6 md:p-8 md:py-10 flex flex-col justify-center">
                      <span className="text-[10px] uppercase tracking-[0.15em] text-bloom-mauve font-body font-medium bg-bloom-lavender-bg px-3 py-1 rounded-full self-start mb-4">
                        {articles[0].category}
                      </span>
                      <h2 className="font-heading text-2xl md:text-3xl text-bloom-plum mb-3 group-hover:text-bloom-mauve transition-colors">
                        {articles[0].title}
                      </h2>
                      <p className="text-sm text-bloom-brown leading-relaxed mb-4">
                        {articles[0].excerpt}
                      </p>
                      <div className="flex items-center gap-3 text-xs text-bloom-cocoa/60">
                        <span>{articles[0].author}</span>
                        <span>·</span>
                        <span>{formatDate(articles[0].publishedAt)}</span>
                        <span>·</span>
                        <span>{articles[0].readingTime} min read</span>
                      </div>
                    </div>
                  </Link>
                </FadeIn>
              )}

              {/* Remaining articles */}
              {articles.length > 1 && (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {articles.slice(1).map((article, i) => (
                    <FadeIn key={article._id} delay={i * 0.08}>
                      <Link
                        to={`/journal/${article.slug}`}
                        className="card overflow-hidden h-full flex flex-col group"
                      >
                        {/* Image */}
                        <div className="aspect-[16/10] bg-gradient-to-br from-bloom-dusty-rose/20 to-bloom-lavender/15 rounded-xl mb-4 overflow-hidden">
                          {article.featuredImage ? (
                            <img
                              src={article.featuredImage}
                              alt={article.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                              loading="lazy"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <span className="text-3xl">📝</span>
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <span className="text-[10px] uppercase tracking-[0.15em] text-bloom-mauve font-body font-medium mb-2 block">
                          {article.category}
                        </span>
                        <h3 className="font-heading text-xl text-bloom-plum mb-2 group-hover:text-bloom-mauve transition-colors flex-1">
                          {article.title}
                        </h3>
                        <p className="text-sm text-bloom-cocoa leading-relaxed mb-4 line-clamp-2">
                          {article.excerpt}
                        </p>

                        <div className="flex items-center gap-3 text-xs text-bloom-cocoa/60 mt-auto pt-3 border-t border-bloom-rose-border/30">
                          <span>{article.author}</span>
                          <span>·</span>
                          <span>{article.readingTime} min read</span>
                        </div>
                      </Link>
                    </FadeIn>
                  ))}
                </div>
              )}

              {/* Pagination */}
              {pagination.pages > 1 && (
                <div className="flex justify-center gap-2 mt-12">
                  {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(
                    (pageNum) => (
                      <button
                        key={pageNum}
                        onClick={() => fetchArticles(pageNum)}
                        className={`w-10 h-10 rounded-full text-sm font-body transition-all duration-300 ${
                          pagination.page === pageNum
                            ? 'bg-bloom-dusty-rose text-bloom-plum font-medium'
                            : 'bg-bloom-warm-white text-bloom-cocoa hover:bg-bloom-cream border border-bloom-rose-border/50'
                        }`}
                      >
                        {pageNum}
                      </button>
                    )
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </PageLayout>
  );
};

export default Journal;
