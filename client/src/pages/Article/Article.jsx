import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageLayout from '../../components/layout/PageLayout';
import FadeIn from '../../components/animation/FadeIn';
import api from '../../services/api';

const Article = () => {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        setLoading(true);
        setError(null);
        const { data } = await api.get(`/journal/${slug}`);
        setArticle(data.article);
        setRelated(data.related || []);
      } catch (err) {
        setError('Article not found');
      } finally {
        setLoading(false);
      }
    };
    fetchArticle();
    window.scrollTo(0, 0);
  }, [slug]);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  // Simple renderer that preserves paragraphs and basic formatting
  const renderBody = (body) => {
    if (!body) return null;
    return body.split('\n\n').map((paragraph, i) => {
      if (paragraph.startsWith('# ')) {
        return (
          <h2 key={i} className="font-heading text-2xl md:text-3xl text-bloom-plum mt-10 mb-4">
            {paragraph.replace('# ', '')}
          </h2>
        );
      }
      if (paragraph.startsWith('## ')) {
        return (
          <h3 key={i} className="font-heading text-xl md:text-2xl text-bloom-plum mt-8 mb-3">
            {paragraph.replace('## ', '')}
          </h3>
        );
      }
      if (paragraph.startsWith('> ')) {
        return (
          <blockquote
            key={i}
            className="border-l-3 border-bloom-dusty-rose pl-6 my-6 font-heading text-lg italic text-bloom-rose-text"
          >
            {paragraph.replace('> ', '')}
          </blockquote>
        );
      }
      return (
        <p key={i} className="mb-5 leading-[1.9]">
          {paragraph.split('\n').map((line, j) => (
            <span key={j}>
              {line}
              {j < paragraph.split('\n').length - 1 && <br />}
            </span>
          ))}
        </p>
      );
    });
  };

  if (loading) {
    return (
      <PageLayout title="Loading...">
        <div className="min-h-screen flex items-center justify-center">
          <div className="w-10 h-10 border-2 border-bloom-dusty-rose border-t-transparent rounded-full animate-spin" />
        </div>
      </PageLayout>
    );
  }

  if (error || !article) {
    return (
      <PageLayout title="Not Found">
        <div className="min-h-screen flex items-center justify-center">
          <FadeIn className="text-center max-w-md px-4">
            <span className="text-5xl block mb-4">🌷</span>
            <h1 className="font-heading text-3xl text-bloom-plum mb-3">
              Article not found
            </h1>
            <p className="text-bloom-cocoa mb-6">
              This article may have been moved or is no longer available.
            </p>
            <Link to="/journal" className="btn-primary">
              Back to Journal
            </Link>
          </FadeIn>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout
      title={article.title}
      description={article.excerpt}
    >
      {/* Article Header */}
      <section className="pt-32 pb-8 md:pt-36 md:pb-12 bg-gradient-to-b from-bloom-cream to-bloom-ivory">
        <div className="page-container max-w-3xl mx-auto">
          <FadeIn>
            <Link
              to="/journal"
              className="inline-flex items-center text-sm text-bloom-cocoa hover:text-bloom-mauve transition-colors mb-8"
            >
              ← Back to Journal
            </Link>

            <span className="text-[10px] uppercase tracking-[0.15em] text-bloom-mauve font-body font-medium bg-bloom-lavender-bg px-3 py-1 rounded-full inline-block mb-5">
              {article.category}
            </span>

            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl text-bloom-plum font-light leading-[1.15] mb-6">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-bloom-cocoa/70">
              <span className="font-medium text-bloom-brown">{article.author}</span>
              <span className="hidden sm:inline">·</span>
              <span>{formatDate(article.publishedAt)}</span>
              <span className="hidden sm:inline">·</span>
              <span>{article.readingTime} min read</span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Featured Image */}
      {article.featuredImage && (
        <section className="pb-8 bg-bloom-ivory">
          <div className="page-container max-w-4xl mx-auto">
            <FadeIn>
              <div className="aspect-[21/9] rounded-2xl overflow-hidden shadow-sm">
                <img
                  src={article.featuredImage}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      {/* Article Body */}
      <section className="py-8 md:py-12 bg-bloom-ivory">
        <div className="page-container max-w-3xl mx-auto">
          <FadeIn>
            <div className="text-bloom-brown text-base md:text-[17px] font-body">
              {renderBody(article.body)}
            </div>
          </FadeIn>

          {/* Divider */}
          <div className="flex items-center justify-center gap-3 my-12 text-bloom-dusty-rose/40">
            <span className="w-12 h-px bg-bloom-rose-border" />
            <span className="text-lg">🌹</span>
            <span className="w-12 h-px bg-bloom-rose-border" />
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="py-12 md:py-16 bg-bloom-warm-white">
          <div className="page-container max-w-5xl mx-auto">
            <FadeIn>
              <h2 className="font-heading text-2xl text-bloom-plum mb-8 text-center">
                Continue reading
              </h2>
            </FadeIn>

            <div className="grid md:grid-cols-3 gap-6">
              {related.map((item, i) => (
                <FadeIn key={item._id} delay={i * 0.1}>
                  <Link
                    to={`/journal/${item.slug}`}
                    className="card overflow-hidden group h-full flex flex-col"
                  >
                    <div className="aspect-[16/10] bg-gradient-to-br from-bloom-dusty-rose/20 to-bloom-lavender/15 rounded-xl mb-4 overflow-hidden">
                      {item.featuredImage ? (
                        <img
                          src={item.featuredImage}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-3xl">📝</span>
                        </div>
                      )}
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.15em] text-bloom-mauve font-body font-medium mb-2 block">
                      {item.category}
                    </span>
                    <h3 className="font-heading text-lg text-bloom-plum group-hover:text-bloom-mauve transition-colors flex-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-bloom-cocoa/60 mt-3">
                      {item.readingTime} min read
                    </p>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}
    </PageLayout>
  );
};

export default Article;
