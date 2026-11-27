import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '../../components/layout/PageLayout';
import FadeIn from '../../components/animation/FadeIn';
import api from '../../services/api';

const categories = [
  'All',
  'Faith Conversations',
  'Bible Study',
  'Honest Conversations',
  'Friendship & Sisterhood',
  'Learning Sessions',
  'Personal Development',
  'Workshops',
  'Journaling',
  'Community Gatherings',
  'Creative Activities',
  'Healing & Reflection',
  'Mentorship',
  'Social Activities',
  'Events',
];

const Activities = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        setLoading(true);
        const params = {};
        if (activeCategory !== 'All') params.category = activeCategory;
        const { data } = await api.get('/activities', { params });
        setActivities(data.activities);
      } catch (err) {
        console.error('Failed to load activities:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchActivities();
  }, [activeCategory]);

  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <PageLayout
      title="Activities"
      description="Explore faith conversations, workshops, community gatherings and more at Bloom Girls."
    >
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-36 md:pb-20 bg-gradient-to-b from-bloom-lavender-bg/40 to-bloom-ivory">
        <div className="page-container text-center max-w-3xl mx-auto">
          <FadeIn>
            <p className="section-label mb-4">What We Do</p>
            <h1 className="section-heading mb-6">
              Experiences that help you{' '}
              <span className="italic text-bloom-mauve">grow.</span>
            </h1>
            <p className="text-bloom-brown text-lg leading-relaxed">
              From faith conversations to creative workshops, every gathering is
              designed to be a safe space for connection, learning and becoming.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Category Filter */}
      <section className="bg-bloom-ivory border-b border-bloom-rose-border/50">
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

      {/* Activities Grid */}
      <section className="py-16 md:py-20 bg-bloom-ivory">
        <div className="page-container">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-2 border-bloom-dusty-rose border-t-transparent rounded-full animate-spin" />
            </div>
          ) : activities.length === 0 ? (
            <FadeIn className="text-center py-20 max-w-md mx-auto">
              <span className="text-5xl block mb-4">🌷</span>
              <h3 className="font-heading text-2xl text-bloom-plum mb-3">
                No activities yet
              </h3>
              <p className="text-bloom-cocoa leading-relaxed">
                New activities and experiences are being planned. Check back soon
                or become a member to stay updated.
              </p>
              <Link to="/membership" className="btn-primary mt-6 inline-flex">
                Become a Member
              </Link>
            </FadeIn>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activities.map((activity, i) => (
                <FadeIn key={activity._id} delay={i * 0.08}>
                  <div className="card overflow-hidden h-full flex flex-col">
                    {/* Image */}
                    <div className="aspect-[16/10] bg-gradient-to-br from-bloom-dusty-rose/20 to-bloom-lavender/15 rounded-xl mb-5 overflow-hidden flex items-center justify-center">
                      {activity.image ? (
                        <img
                          src={activity.image}
                          alt={activity.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <span className="text-4xl">🌿</span>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 flex flex-col">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-[10px] uppercase tracking-[0.15em] text-bloom-mauve font-body font-medium bg-bloom-lavender-bg px-3 py-1 rounded-full">
                          {activity.category}
                        </span>
                        {activity.featured && (
                          <span className="text-[10px] uppercase tracking-[0.15em] text-bloom-dusty-rose font-body font-medium bg-bloom-dusty-rose/10 px-3 py-1 rounded-full">
                            Featured
                          </span>
                        )}
                      </div>

                      <h3 className="font-heading text-xl text-bloom-plum mb-2">
                        {activity.title}
                      </h3>

                      <p className="text-sm text-bloom-brown leading-relaxed mb-4 flex-1">
                        {activity.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-bloom-cocoa/70 mt-auto pt-4 border-t border-bloom-rose-border/30">
                        {activity.date && (
                          <span>📅 {formatDate(activity.date)}</span>
                        )}
                        {activity.location && (
                          <span>📍 {activity.location}</span>
                        )}
                        {activity.format && (
                          <span className="capitalize">
                            {activity.format === 'online' ? '💻' : activity.format === 'hybrid' ? '🔄' : '🏠'}{' '}
                            {activity.format}
                          </span>
                        )}
                      </div>

                      {activity.registrationUrl && (
                        <a
                          href={activity.registrationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary text-center mt-4 text-xs"
                        >
                          Register
                        </a>
                      )}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-bloom-cream">
        <div className="page-container text-center max-w-xl mx-auto">
          <FadeIn>
            <h2 className="font-heading text-2xl md:text-3xl text-bloom-plum mb-4">
              Want to be part of what we do?
            </h2>
            <p className="text-bloom-brown mb-8">
              Join our community to participate in activities, connect with others
              and grow together.
            </p>
            <Link to="/membership" className="btn-primary">
              Become a Member
            </Link>
          </FadeIn>
        </div>
      </section>
    </PageLayout>
  );
};

export default Activities;
