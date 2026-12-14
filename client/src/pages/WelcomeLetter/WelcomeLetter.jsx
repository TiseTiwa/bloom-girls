import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '../../components/layout/PageLayout';
import FadeIn from '../../components/animation/FadeIn';
import api from '../../services/api';

const defaultLetter = {
  title: 'Welcome to Bloom Girls',
  body: `Welcome to Bloom Girls. 🌹

You can breathe here.

Bloom Girls is a home for all. A place to bloom in the process. It is a safe space for girls to break out of their shells, a community where girls can become who they are meant to be.

We are glad you found your way here.

We have a welcome letter and a member handbook to help you understand our community better. You can explore them whenever you're ready. There's no pressure to read everything immediately.`,
};

const WelcomeLetter = () => {
  const [letter, setLetter] = useState(defaultLetter);

  useEffect(() => {
    api
      .get('/content/welcome-letter')
      .then((res) => {
        if (res.data.welcomeLetter) setLetter(res.data.welcomeLetter);
      })
      .catch(() => {
        /* use defaults */
      });
  }, []);

  // Split body into paragraphs
  const paragraphs = letter.body.split('\n').filter((line) => line.trim() !== '');

  return (
    <PageLayout
      title="Welcome Letter"
      description="A warm welcome to every girl finding her way to Bloom Girls."
    >
      {/* Soft header */}
      <section className="pt-32 pb-12 md:pt-40 md:pb-16 bg-gradient-to-b from-bloom-cream to-bloom-ivory">
        <div className="page-container text-center max-w-2xl mx-auto">
          <FadeIn>
            <p className="section-label mb-4">A Letter for You</p>
            <h1 className="font-heading text-4xl sm:text-5xl text-bloom-plum font-light leading-[1.15]">
              {letter.title}
            </h1>
          </FadeIn>
        </div>
      </section>

      {/* Letter */}
      <section className="pb-20 md:pb-28 bg-bloom-ivory">
        <div className="page-container max-w-2xl mx-auto">
          <FadeIn delay={0.15}>
            <div className="relative bg-bloom-warm-white rounded-3xl border border-bloom-rose-border shadow-sm p-8 sm:p-12 md:p-16">
              {/* Decorative corners */}
              <div className="absolute top-5 left-7 text-bloom-dusty-rose/20 font-heading text-3xl">
                ✿
              </div>
              <div className="absolute top-5 right-7 text-bloom-lavender/25 font-heading text-3xl">
                ❀
              </div>

              <div className="font-heading text-lg md:text-xl text-bloom-plum leading-[1.9] space-y-5 mt-4">
                {paragraphs.map((p, i) => (
                  <p key={i} className={i === 0 ? 'text-bloom-rose-text italic' : ''}>
                    {p}
                  </p>
                ))}
              </div>

              {/* Closing message */}
              <div className="mt-8 text-center">
                <p className="font-heading text-lg text-bloom-mauve italic">
                  You are welcome. YOU CAN BREATHE HERE. 🤍
                </p>
              </div>

              {/* Decorative bottom */}
              <div className="mt-8 pt-8 border-t border-bloom-rose-border/50 text-center">
                <span className="text-2xl">🌹</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Important Member Resources */}
      <section className="py-20 md:py-28 bg-bloom-warm-white">
        <div className="page-container max-w-3xl mx-auto">
          <FadeIn className="text-center mb-12">
            <p className="section-label mb-4">Important Resources</p>
            <h2 className="section-heading">
              Explore at{' '}
              <span className="italic text-bloom-mauve">your own pace.</span>
            </h2>
            <p className="text-bloom-brown mt-4 leading-relaxed max-w-xl mx-auto">
              We have put together a few resources to help you understand our community
              better. Take your time — there is no pressure to read everything right away.
            </p>
          </FadeIn>

          <div className="grid sm:grid-cols-2 gap-6">
            <FadeIn delay={0.08}>
              <a
                href="https://drive.google.com/file/d/1CIdhpdYM_SrIoVk0YblhhjBU4i_lx4to/view?usp=drivesdk"
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-bloom-ivory rounded-2xl border border-bloom-rose-border/40 p-6 md:p-8 hover:border-bloom-dusty-rose/60 hover:shadow-md transition-all duration-300 group"
              >
                <span className="text-3xl block mb-4">💌</span>
                <h3 className="font-heading text-xl text-bloom-plum mb-2 group-hover:text-bloom-mauve transition-colors">
                  Dear Bloom Girl
                </h3>
                <p className="text-sm text-bloom-brown leading-relaxed">
                  An open letter to every girl who finds her way into the community.
                  Written with love, just for you.
                </p>
                <span className="inline-block mt-4 text-sm text-bloom-mauve font-medium group-hover:underline">
                  Read the letter →
                </span>
              </a>
            </FadeIn>

            <FadeIn delay={0.16}>
              <a
                href="https://drive.google.com/file/d/1vahXJDmEKG5hcBp2TQiNthanajnHCxvB/view?usp=drivesdk"
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-bloom-ivory rounded-2xl border border-bloom-rose-border/40 p-6 md:p-8 hover:border-bloom-dusty-rose/60 hover:shadow-md transition-all duration-300 group"
              >
                <span className="text-3xl block mb-4">📖</span>
                <h3 className="font-heading text-xl text-bloom-plum mb-2 group-hover:text-bloom-mauve transition-colors">
                  Member Handbook
                </h3>
                <p className="text-sm text-bloom-brown leading-relaxed">
                  A guide explaining the community, its values, expectations, and how
                  members do life together.
                </p>
                <span className="inline-block mt-4 text-sm text-bloom-mauve font-medium group-hover:underline">
                  Read the handbook →
                </span>
              </a>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 md:py-28 bg-bloom-ivory">
        <div className="page-container max-w-3xl mx-auto">
          <FadeIn className="text-center mb-16">
            <p className="section-label mb-4">What We Believe</p>
            <h2 className="section-heading">
              The heart of{' '}
              <span className="italic text-bloom-mauve">Bloom Girls.</span>
            </h2>
          </FadeIn>

          <div className="space-y-6">
            {[
              {
                title: 'Growth can be gentle.',
                detail:
                  'There is no rush, no competition, no comparison. You are free to grow at your own pace.',
              },
              {
                title: 'Healing takes time.',
                detail:
                  'We honour the process. Every wound, every scar, every step forward is part of your beautiful story.',
              },
              {
                title: 'Faith carries us through.',
                detail:
                  'In every season — uncertain, joyful, painful or hopeful — faith is the quiet anchor we return to.',
              },
              {
                title: 'Friendship makes it lighter.',
                detail:
                  'Life was never meant to be walked alone. Here, you will find sisters who truly see you.',
              },
            ].map((value, i) => (
              <FadeIn key={value.title} delay={i * 0.08}>
                <div className="bg-bloom-warm-white rounded-2xl border border-bloom-rose-border/40 p-6 md:p-8">
                  <h3 className="font-heading text-xl text-bloom-plum mb-2 italic">
                    {value.title}
                  </h3>
                  <p className="text-sm text-bloom-brown leading-relaxed">
                    {value.detail}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-20 md:py-28 bg-bloom-warm-white">
        <div className="page-container max-w-3xl mx-auto text-center">
          <FadeIn>
            <p className="section-label mb-4">What to Expect</p>
            <h2 className="section-heading mb-10">
              When you join{' '}
              <span className="italic text-bloom-mauve">Bloom Girls.</span>
            </h2>
          </FadeIn>

          <div className="grid sm:grid-cols-2 gap-5 text-left">
            {[
              { emoji: '💬', text: 'Honest, meaningful conversations in a safe space.' },
              { emoji: '🤝', text: 'Genuine friendships and sisterhood.' },
              { emoji: '📖', text: 'Faith-based encouragement and spiritual growth.' },
              { emoji: '🌱', text: 'Room to grow at your own pace, without pressure.' },
              { emoji: '🎨', text: 'Creative, fun and enriching community activities.' },
              { emoji: '🫶', text: 'A place where you are loved, exactly as you are.' },
            ].map((item, i) => (
              <FadeIn key={item.text} delay={i * 0.06}>
                <div className="flex items-start gap-4 bg-bloom-ivory rounded-xl border border-bloom-rose-border/30 p-5">
                  <span className="text-xl mt-0.5">{item.emoji}</span>
                  <p className="text-sm text-bloom-brown leading-relaxed">{item.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Invitation CTA */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-bloom-dusty-rose/10 via-bloom-lavender-bg/20 to-bloom-cream">
        <div className="page-container text-center max-w-2xl mx-auto">
          <FadeIn>
            <span className="text-5xl block mb-6">🌸</span>
            <h2 className="font-heading text-3xl md:text-4xl text-bloom-plum font-light mb-4">
              You are{' '}
              <span className="italic text-bloom-mauve">always welcome</span>{' '}
              to begin again.
            </h2>
            <p className="text-bloom-brown text-lg leading-relaxed mb-10">
              If something in your heart stirred while reading this letter, that's your
              sign. There is a place here with your name on it.
            </p>
            <Link to="/membership" className="btn-primary text-base px-10 py-4">
              Begin Your Journey
            </Link>
          </FadeIn>
        </div>
      </section>
    </PageLayout>
  );
};

export default WelcomeLetter;
