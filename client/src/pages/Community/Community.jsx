import { Link } from 'react-router-dom';
import PageLayout from '../../components/layout/PageLayout';
import FadeIn from '../../components/animation/FadeIn';

const seasons = [
  {
    title: 'The Hopeful',
    emoji: '🌱',
    description:
      'You carry light even in the fog. You believe that better days are coming, and you are right.',
    bg: 'bg-bloom-cream',
  },
  {
    title: 'The Healing',
    emoji: '🩹',
    description:
      'You are mending quietly, bravely. It takes courage to let yourself heal — and you are doing it.',
    bg: 'bg-bloom-lavender-bg',
  },
  {
    title: 'The Becoming',
    emoji: '🦋',
    description:
      'You are in-between — no longer who you were, not yet who you will be. This is a beautiful place to be.',
    bg: 'bg-bloom-dusty-rose/10',
  },
  {
    title: 'The Quiet',
    emoji: '🌙',
    description:
      'Your silence is not emptiness. You observe, you feel, you hold worlds within you that few have seen.',
    bg: 'bg-bloom-lavender-bg',
  },
  {
    title: 'The Strong',
    emoji: '🌿',
    description:
      'You carry so much for so many. Here, you are allowed to put it down. Strength also means knowing when to rest.',
    bg: 'bg-bloom-dusty-rose/10',
  },
  {
    title: 'The Dreamer',
    emoji: '✨',
    description:
      'Your imagination is a gift. The things you dream about deserve a safe place to grow into reality.',
    bg: 'bg-bloom-cream',
  },
];

const Community = () => {
  return (
    <PageLayout
      title="Our Community"
      description="Bloom Girls is a home for every season of you — the hopeful, the healing, the becoming, the quiet, the strong and the dreamer."
    >
      {/* Hero */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-b from-bloom-cream to-bloom-ivory">
        <div className="page-container text-center max-w-3xl mx-auto">
          <FadeIn>
            <p className="section-label mb-4">Our Community</p>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-bloom-plum font-light leading-[1.1] mb-6">
              A home for every season{' '}
              <span className="italic text-bloom-mauve">of you.</span>
            </h1>
            <p className="text-bloom-brown text-lg leading-relaxed max-w-2xl mx-auto">
              For the girl who is still figuring things out. For the girl who feels
              deeply. For the girl who has so much to give but doesn't know where to
              begin. For the girl who is healing. For the girl who is hopeful. For the
              girl who simply wants to belong.
            </p>
            <p className="font-heading text-xl italic text-bloom-mauve mt-6">
              There is room for you here.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Season Cards */}
      <section className="py-20 md:py-28 bg-bloom-warm-white">
        <div className="page-container max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {seasons.map((season, i) => (
              <FadeIn key={season.title} delay={i * 0.08}>
                <div
                  className={`${season.bg} rounded-2xl border border-bloom-rose-border/50 p-8 h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1`}
                >
                  <span className="text-4xl block mb-4">{season.emoji}</span>
                  <h3 className="font-heading text-2xl text-bloom-plum mb-3">
                    {season.title}
                  </h3>
                  <p className="text-sm text-bloom-brown leading-relaxed">
                    {season.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28 bg-bloom-ivory">
        <div className="page-container max-w-3xl mx-auto text-center">
          <FadeIn>
            <p className="section-label mb-4">What Makes Us Different</p>
            <h2 className="section-heading mb-10">
              Built on{' '}
              <span className="italic text-bloom-mauve">love, not perfection.</span>
            </h2>
          </FadeIn>

          <div className="grid sm:grid-cols-2 gap-6 text-left">
            {[
              { label: 'Welcome, not judged.', icon: '🤍' },
              { label: 'Safe, not pressured.', icon: '🛡️' },
              { label: 'Seen, not invisible.', icon: '👁️' },
              { label: 'Included, not excluded.', icon: '🤝' },
              { label: 'Encouraged, not compared.', icon: '💛' },
              { label: 'Hopeful, not overwhelmed.', icon: '🌅' },
            ].map((value, i) => (
              <FadeIn key={value.label} delay={i * 0.08}>
                <div className="flex items-start gap-4 bg-bloom-warm-white rounded-xl border border-bloom-rose-border/40 p-5">
                  <span className="text-xl mt-0.5">{value.icon}</span>
                  <p className="font-heading text-lg text-bloom-plum">{value.label}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Community feel */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-bloom-warm-white to-bloom-lavender-bg/20">
        <div className="page-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <FadeIn>
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-bloom-dusty-rose/20 via-bloom-lavender/15 to-bloom-cream overflow-hidden shadow-md flex items-center justify-center">
                <div className="text-center px-8">
                  <span className="text-5xl block mb-3">👭</span>
                  <p className="font-heading text-lg text-bloom-plum/50 italic">
                    Community photo
                  </p>
                  <p className="text-xs text-bloom-cocoa/40 mt-1">
                    Replaceable via admin CMS
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <p className="section-label mb-4">Sisterhood</p>
              <h2 className="section-heading mb-6">
                Growing together,{' '}
                <span className="italic text-bloom-mauve">one season at a time.</span>
              </h2>
              <div className="text-bloom-brown leading-relaxed space-y-4">
                <p>
                  Bloom Girls is not about having everything figured out. It is about
                  walking the journey together — through faith, friendship, honest
                  conversations and meaningful relationships.
                </p>
                <p>
                  We celebrate every step, every lesson, every moment of courage. Because
                  growth is not a competition — it's a journey best shared.
                </p>
                <p className="font-heading text-xl italic text-bloom-mauve">
                  Softness is not weakness.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-bloom-dusty-rose/10 via-bloom-lavender-bg/20 to-bloom-cream">
        <div className="page-container text-center max-w-2xl mx-auto">
          <FadeIn>
            <span className="text-5xl block mb-6">🌷</span>
            <h2 className="font-heading text-3xl md:text-4xl text-bloom-plum font-light mb-6">
              Your place is{' '}
              <span className="italic text-bloom-mauve">waiting.</span>
            </h2>
            <p className="text-bloom-brown text-lg leading-relaxed mb-10">
              You don't have to bloom all at once. You just have to begin.
            </p>
            <Link to="/membership" className="btn-primary text-base px-10 py-4">
              Become a Member
            </Link>
          </FadeIn>
        </div>
      </section>
    </PageLayout>
  );
};

export default Community;
