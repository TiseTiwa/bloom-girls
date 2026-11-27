import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageLayout from '../../components/layout/PageLayout';
import FadeIn from '../../components/animation/FadeIn';
import {
  HiOutlineHeart,
  HiOutlineSparkles,
  HiOutlineUserGroup,
  HiOutlineLightBulb,
} from 'react-icons/hi';

const Home = () => {
  return (
    <PageLayout>
      {/* ====== HERO ====== */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-bloom-ivory via-bloom-cream to-bloom-lavender-bg">
        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-bloom-dusty-rose/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-48 h-48 bg-bloom-lavender/15 rounded-full blur-3xl" />

        <div className="page-container relative z-10 pt-28 pb-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text Side */}
            <div className="order-2 lg:order-1">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="section-label mb-6"
              >
                Welcome to Bloom Girls 🌹
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-bloom-plum font-light leading-[1.1] mb-6"
              >
                Somewhere, you can{' '}
                <span className="italic text-bloom-mauve">finally</span>{' '}
                breathe.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="text-bloom-brown text-base sm:text-lg leading-relaxed max-w-lg mb-10"
              >
                Some stories remain untold, some wounds unattended to, and some words
                unspoken simply because the heart hasn't found the right home.
                <br /><br />
                Bloom Girls is that home. A safe space to be seen, heard, loved,
                grow and bloom — one season at a time.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="flex flex-wrap gap-4"
              >
                <Link to="/membership" className="btn-primary">
                  Find Your Place Here
                </Link>
                <Link to="/about" className="btn-secondary">
                  Discover Bloom Girls
                </Link>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="mt-8 font-heading text-sm italic text-bloom-rose-text"
              >
                You can breathe here.
              </motion.p>
            </div>

            {/* Image Side */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="order-1 lg:order-2 relative"
            >
              <div className="relative">
                {/* Main image placeholder */}
                <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-bloom-dusty-rose/30 via-bloom-lavender/20 to-bloom-cream overflow-hidden shadow-2xl">
                  <div className="w-full h-full flex flex-col items-center justify-center text-center px-8">
                    <span className="text-6xl mb-4">🌸</span>
                    <p className="font-heading text-xl text-bloom-plum/60 italic">
                      Community photo
                    </p>
                    <p className="text-xs text-bloom-cocoa/50 mt-2">
                      Replaceable via admin CMS
                    </p>
                  </div>
                </div>

                {/* Floating accent */}
                <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-bloom-lavender/40 rounded-2xl -z-10 animate-float" />
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-bloom-dusty-rose/30 rounded-full -z-10" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====== BRAND INTRO ====== */}
      <section className="py-20 md:py-28 bg-bloom-warm-white">
        <div className="page-container text-center max-w-3xl mx-auto">
          <FadeIn>
            <p className="section-label mb-4">A Place to Bloom</p>
            <h2 className="section-heading mb-6">
              A home for the hopeful, the healing{' '}
              <span className="italic text-bloom-mauve">&amp; the becoming.</span>
            </h2>
            <p className="text-bloom-brown text-lg leading-relaxed">
              Bloom Girls is a community where girls can break out of their shells,
              find meaningful friendships, develop confidence, experience growth,
              explore their faith, have honest conversations, heal, learn and become
              who they are meant to be.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ====== LETTER SECTION ====== */}
      <section className="py-20 md:py-28 bg-bloom-ivory">
        <div className="page-container max-w-2xl mx-auto">
          <FadeIn>
            <div className="relative bg-bloom-warm-white rounded-3xl border border-bloom-rose-border p-8 md:p-12 lg:p-16 shadow-sm">
              {/* Decorative corner */}
              <div className="absolute top-6 right-8 text-bloom-dusty-rose/30 font-heading text-4xl">
                ✿
              </div>

              <p className="section-label mb-6">A little letter for your heart.</p>

              <div className="font-heading text-lg md:text-xl text-bloom-plum leading-relaxed space-y-4">
                <p className="text-bloom-rose-text italic">Dear girl,</p>
                <p>
                  You do not have to arrive here with everything figured out.
                </p>
                <p>
                  You can come with questions, with dreams, with tiredness, with joy,
                  with stories you have never told anyone, and with parts of yourself
                  you are still learning to understand.
                </p>
                <p>
                  There is no pressure to become everything overnight.
                </p>
                <p>
                  We believe growth can be gentle. Healing can take time. Faith can
                  carry us through uncertain seasons. Friendship can make the journey
                  lighter.
                </p>
                <p>
                  Here, you are allowed to be a work in progress.
                </p>
                <p className="italic text-bloom-mauve">
                  You are allowed to bloom slowly.
                </p>
                <p>
                  And you are always welcome to begin again.
                </p>
                <div className="pt-4">
                  <p className="text-bloom-rose-text italic">With love,</p>
                  <p className="text-bloom-mauve font-medium">Bloom Girls 🌹</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ====== COMMUNITY SEASONS ====== */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-bloom-warm-white to-bloom-lavender-bg/30">
        <div className="page-container">
          <FadeIn className="text-center max-w-3xl mx-auto mb-16">
            <p className="section-label mb-4">Our Community</p>
            <h2 className="section-heading mb-6">
              A home for every season{' '}
              <span className="italic text-bloom-mauve">of you.</span>
            </h2>
            <p className="text-bloom-brown text-lg leading-relaxed">
              For the girl who is still figuring things out. For the girl who feels
              deeply. For the girl who has so much to give but doesn't know where to
              begin. For the girl who is healing. For the girl who is hopeful. For the
              girl who simply wants to belong.
            </p>
            <p className="font-heading text-xl italic text-bloom-mauve mt-4">
              There is room for you here.
            </p>
          </FadeIn>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
            {[
              { title: 'The Hopeful', emoji: '🌱', bg: 'bg-bloom-cream' },
              { title: 'The Healing', emoji: '🩹', bg: 'bg-bloom-lavender-bg' },
              { title: 'The Becoming', emoji: '🦋', bg: 'bg-bloom-dusty-rose/15' },
              { title: 'The Quiet', emoji: '🌙', bg: 'bg-bloom-cream' },
              { title: 'The Strong', emoji: '🌿', bg: 'bg-bloom-dusty-rose/15' },
              { title: 'The Dreamer', emoji: '✨', bg: 'bg-bloom-lavender-bg' },
            ].map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <div className={`${item.bg} rounded-2xl p-6 md:p-8 text-center border border-bloom-rose-border/50 hover:shadow-md transition-all duration-300`}>
                  <span className="text-3xl md:text-4xl block mb-3">{item.emoji}</span>
                  <h3 className="font-heading text-lg md:text-xl text-bloom-plum">{item.title}</h3>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ====== FOUR PILLARS ====== */}
      <section className="py-20 md:py-28 bg-bloom-warm-white">
        <div className="page-container">
          <FadeIn className="text-center max-w-2xl mx-auto mb-16">
            <p className="section-label mb-4">What We Stand For</p>
            <h2 className="section-heading">
              Growing in every{' '}
              <span className="italic text-bloom-mauve">season.</span>
            </h2>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <HiOutlineSparkles className="w-7 h-7" />,
                title: 'Spiritual Growth',
                desc: 'A space to deepen faith, explore spiritual growth and find encouragement.',
                color: 'text-bloom-mauve',
                bg: 'bg-bloom-lavender-bg',
              },
              {
                icon: <HiOutlineHeart className="w-7 h-7" />,
                title: 'Emotional Growth',
                desc: 'A space for honest conversations, emotional awareness, healing and self-understanding.',
                color: 'text-bloom-dusty-rose',
                bg: 'bg-bloom-dusty-rose/10',
              },
              {
                icon: <HiOutlineUserGroup className="w-7 h-7" />,
                title: 'Social Growth',
                desc: 'A space for friendship, sisterhood, belonging, community and meaningful relationships.',
                color: 'text-bloom-brown',
                bg: 'bg-bloom-cream',
              },
              {
                icon: <HiOutlineLightBulb className="w-7 h-7" />,
                title: 'Intellectual Growth',
                desc: 'A space to learn, explore ideas, build knowledge, develop confidence and discover new possibilities.',
                color: 'text-bloom-plum',
                bg: 'bg-bloom-lavender-bg',
              },
            ].map((pillar, i) => (
              <FadeIn key={pillar.title} delay={i * 0.1}>
                <div className={`card ${pillar.bg} border-transparent h-full`}>
                  <div className={`${pillar.color} mb-4`}>{pillar.icon}</div>
                  <h3 className="font-heading text-xl text-bloom-plum mb-3">{pillar.title}</h3>
                  <p className="text-sm text-bloom-brown leading-relaxed">{pillar.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ====== JOURNAL PREVIEW ====== */}
      <section className="py-20 md:py-28 bg-bloom-ivory">
        <div className="page-container">
          <FadeIn className="flex flex-col md:flex-row items-end justify-between mb-12">
            <div>
              <p className="section-label mb-4">Reflections</p>
              <h2 className="section-heading">
                From our{' '}
                <span className="italic text-bloom-mauve">journal.</span>
              </h2>
            </div>
            <Link to="/journal" className="text-sm text-bloom-mauve hover:text-bloom-plum transition-colors font-medium mt-4 md:mt-0">
              Read all articles →
            </Link>
          </FadeIn>

          {/* Placeholder for articles */}
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <FadeIn key={n} delay={n * 0.1}>
                <div className="card overflow-hidden">
                  <div className="aspect-[16/10] bg-gradient-to-br from-bloom-dusty-rose/20 to-bloom-lavender/15 rounded-xl mb-4 flex items-center justify-center">
                    <span className="text-3xl">📝</span>
                  </div>
                  <p className="section-label mb-2">Faith</p>
                  <h3 className="font-heading text-xl text-bloom-plum mb-2">
                    Article title placeholder
                  </h3>
                  <p className="text-sm text-bloom-cocoa">
                    This is placeholder content. Publish articles through the admin dashboard.
                  </p>
                  <div className="flex items-center gap-3 mt-4 text-xs text-bloom-cocoa/60">
                    <span>Bloom Girls</span>
                    <span>·</span>
                    <span>3 min read</span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ====== MEMBERSHIP CTA ====== */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-bloom-dusty-rose/15 via-bloom-lavender-bg/30 to-bloom-cream">
        <div className="page-container text-center max-w-2xl mx-auto">
          <FadeIn>
            <span className="text-5xl block mb-6">🌸</span>
            <h2 className="font-heading text-3xl md:text-5xl text-bloom-plum font-light mb-6">
              You don't have to bloom{' '}
              <span className="italic text-bloom-mauve">alone.</span>
            </h2>
            <p className="text-bloom-brown text-lg leading-relaxed mb-10">
              Whatever season you're in, there is room for you here.
              <br />
              Come as you are. Breathe. Grow. Bloom.
            </p>
            <Link to="/membership" className="btn-primary text-base px-10 py-4">
              Find Your Place at Bloom Girls
            </Link>
          </FadeIn>
        </div>
      </section>
    </PageLayout>
  );
};

export default Home;
