import { Link } from 'react-router-dom';
import PageLayout from '../../components/layout/PageLayout';
import FadeIn from '../../components/animation/FadeIn';
import {
  HiOutlineSparkles,
  HiOutlineHeart,
  HiOutlineUserGroup,
  HiOutlineLightBulb,
} from 'react-icons/hi';

const About = () => {
  return (
    <PageLayout
      title="About Us"
      description="Bloom Girls is a community and safe space for girls who want to grow, connect, learn, heal, build meaningful friendships and become the women they are meant to be."
    >
      {/* Hero */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-b from-bloom-lavender-bg/40 to-bloom-ivory">
        <div className="page-container text-center max-w-3xl mx-auto">
          <FadeIn>
            <p className="section-label mb-4">About Bloom Girls</p>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-bloom-plum font-light leading-[1.1] mb-6">
              A place where you can be{' '}
              <span className="italic text-bloom-mauve">seen, heard &amp; loved.</span>
            </h1>
            <p className="text-bloom-brown text-lg leading-relaxed">
              Bloom Girls is a home for the weak, the strong, the empty, the hopeful,
              the healing and the becoming. It is a place where girls can be seen,
              heard, loved and grow.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 md:py-28 bg-bloom-warm-white">
        <div className="page-container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <FadeIn>
              <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-bloom-dusty-rose/25 via-bloom-lavender/15 to-bloom-cream overflow-hidden shadow-lg flex items-center justify-center">
                <div className="text-center px-8">
                  <span className="text-5xl block mb-3">🌹</span>
                  <p className="font-heading text-lg text-bloom-plum/50 italic">Community photo</p>
                  <p className="text-xs text-bloom-cocoa/40 mt-1">Replaceable via admin CMS</p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <p className="section-label mb-4">Who We Are</p>
              <h2 className="section-heading mb-6">
                More than a community —{' '}
                <span className="italic text-bloom-mauve">a family.</span>
              </h2>
              <div className="text-bloom-brown leading-relaxed space-y-4">
                <p>
                  Bloom Girls is a community and safe space for girls who want to grow,
                  connect, learn, heal, build meaningful friendships and become the women
                  they are meant to be.
                </p>
                <p>
                  We believe that every girl deserves a place where she can be herself
                  without fear of judgement, comparison or pressure. A place where growth
                  is gentle, healing is honoured and friendship is real.
                </p>
                <p className="font-heading text-xl italic text-bloom-mauve">
                  Come as you are. Grow as you go.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-20 md:py-28 bg-bloom-ivory">
        <div className="page-container max-w-3xl mx-auto text-center">
          <FadeIn>
            <p className="section-label mb-4">Our Vision</p>
            <div className="bg-bloom-warm-white rounded-3xl border border-bloom-rose-border p-8 md:p-14 shadow-sm relative">
              <div className="absolute top-6 left-8 text-bloom-dusty-rose/20 font-heading text-5xl leading-none">
                "
              </div>
              <p className="font-heading text-xl md:text-2xl text-bloom-plum leading-relaxed italic">
                {/* Placeholder — editable through the admin CMS */}
                Your vision statement here — editable by admin.
              </p>
              <div className="absolute bottom-6 right-8 text-bloom-dusty-rose/20 font-heading text-5xl leading-none rotate-180">
                "
              </div>
            </div>
            <p className="text-xs text-bloom-cocoa/50 mt-4">
              This vision statement is editable through the admin dashboard.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Purpose */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-bloom-warm-white to-bloom-lavender-bg/20">
        <div className="page-container max-w-3xl mx-auto text-center">
          <FadeIn>
            <p className="section-label mb-4">Our Purpose</p>
            <h2 className="section-heading mb-8">
              Why Bloom Girls{' '}
              <span className="italic text-bloom-mauve">exists.</span>
            </h2>
            <p className="text-bloom-brown text-lg md:text-xl leading-relaxed">
              To create a safe, welcoming and intentional environment where girls can
              grow spiritually, emotionally, socially and intellectually through faith,
              friendship, honest conversations, learning, healing and meaningful
              relationships.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="py-20 md:py-28 bg-bloom-warm-white">
        <div className="page-container">
          <FadeIn className="text-center max-w-2xl mx-auto mb-16">
            <p className="section-label mb-4">What Bloom Girls Represents</p>
            <h2 className="section-heading">
              Four pillars of{' '}
              <span className="italic text-bloom-mauve">growth.</span>
            </h2>
          </FadeIn>

          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                icon: <HiOutlineSparkles className="w-8 h-8" />,
                title: 'Spiritual Growth',
                desc: 'A space to deepen faith, explore spiritual growth and find encouragement. We believe that faith can carry us through every season.',
                color: 'text-bloom-mauve',
                bg: 'bg-bloom-lavender-bg',
                border: 'border-bloom-lavender/40',
              },
              {
                icon: <HiOutlineHeart className="w-8 h-8" />,
                title: 'Emotional Growth',
                desc: 'A space for honest conversations, emotional awareness, healing and self-understanding. Here, it is safe to feel deeply.',
                color: 'text-bloom-dusty-rose',
                bg: 'bg-bloom-dusty-rose/10',
                border: 'border-bloom-dusty-rose/30',
              },
              {
                icon: <HiOutlineUserGroup className="w-8 h-8" />,
                title: 'Social Growth',
                desc: 'A space for friendship, sisterhood, belonging, community and meaningful relationships. No one was meant to do life alone.',
                color: 'text-bloom-brown',
                bg: 'bg-bloom-cream',
                border: 'border-bloom-rose-border',
              },
              {
                icon: <HiOutlineLightBulb className="w-8 h-8" />,
                title: 'Intellectual Growth',
                desc: 'A space to learn, explore ideas, build knowledge, develop confidence and discover new possibilities.',
                color: 'text-bloom-plum',
                bg: 'bg-bloom-lavender-bg',
                border: 'border-bloom-lavender/40',
              },
            ].map((pillar, i) => (
              <FadeIn key={pillar.title} delay={i * 0.1}>
                <div
                  className={`${pillar.bg} rounded-2xl border ${pillar.border} p-8 md:p-10 h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1`}
                >
                  <div className={`${pillar.color} mb-5`}>{pillar.icon}</div>
                  <h3 className="font-heading text-2xl text-bloom-plum mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-bloom-brown leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-bloom-dusty-rose/10 via-bloom-lavender-bg/20 to-bloom-cream">
        <div className="page-container text-center max-w-2xl mx-auto">
          <FadeIn>
            <h2 className="font-heading text-3xl md:text-4xl text-bloom-plum font-light mb-6">
              Ready to find{' '}
              <span className="italic text-bloom-mauve">your place?</span>
            </h2>
            <p className="text-bloom-brown text-lg leading-relaxed mb-10">
              Bloom Girls is waiting for you. No pressure, no pretending — just a safe
              space to breathe, grow and belong.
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

export default About;
