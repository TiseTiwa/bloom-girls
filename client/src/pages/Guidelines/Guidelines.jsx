import { useState, useEffect } from 'react';
import PageLayout from '../../components/layout/PageLayout';
import FadeIn from '../../components/animation/FadeIn';
import api from '../../services/api';

const Guidelines = () => {
  const [content, setContent] = useState(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const { data } = await api.get('/content/guidelines');
        setContent(data.data);
      } catch {
        // Use fallback content
      }
    };
    fetchContent();
  }, []);

  const guidelines = [
    {
      icon: '🤍',
      title: 'Lead with Kindness',
      description:
        'Every interaction is an opportunity to uplift. Speak gently, listen actively, and choose compassion — even when it is difficult. We believe in correction without cruelty.',
    },
    {
      icon: '🌸',
      title: 'Respect Every Story',
      description:
        'Each member carries a unique journey. We honour different backgrounds, perspectives, and seasons of life. Judgment has no place here — only understanding.',
    },
    {
      icon: '🔒',
      title: 'Protect Confidentiality',
      description:
        'What is shared in Bloom Girls stays in Bloom Girls. Personal stories, struggles, and victories shared within the community must never be repeated outside of it without explicit permission.',
    },
    {
      icon: '🕊️',
      title: 'Build Trust, Not Drama',
      description:
        'Gossip, cliques, and divisive behaviour undermine the safety of our space. If conflict arises, address it with maturity or bring it to a community leader. We grow through honesty, not whispers.',
    },
    {
      icon: '✨',
      title: 'Be Authentic',
      description:
        'You do not need to perform here. Bloom Girls is a space to be real — to share your doubts, your questions, your unfinished thoughts. Vulnerability is welcome and honoured.',
    },
    {
      icon: '🌱',
      title: 'Pursue Growth',
      description:
        'We are all works in progress. Engage with an open heart and a willingness to learn. Challenge yourself, support others in their journeys, and celebrate every small step forward.',
    },
    {
      icon: '🙏',
      title: 'Centre Your Faith',
      description:
        'Bloom Girls is rooted in faith. While we welcome questions and wrestling with hard topics, we ask that all members approach discussions about faith with reverence and an open spirit.',
    },
    {
      icon: '🚫',
      title: 'No Tolerance for Harm',
      description:
        'Bullying, harassment, discrimination, hate speech, and any form of abuse will not be tolerated. Members who engage in harmful behaviour will be removed from the community to protect the safety of all.',
    },
  ];

  return (
    <PageLayout
      title="Community Guidelines"
      description="The values and expectations that shape the Bloom Girls community."
    >
      {/* Hero */}
      <section className="pt-32 pb-12 bg-gradient-to-b from-bloom-lavender-bg/40 to-bloom-ivory">
        <div className="page-container text-center max-w-2xl mx-auto">
          <FadeIn>
            <p className="section-label mb-4">Our Standards</p>
            <h1 className="font-heading text-4xl md:text-5xl text-bloom-plum font-light mb-4">
              Community Guidelines
            </h1>
            <p className="text-bloom-brown text-lg leading-relaxed">
              Bloom Girls is a space built on trust, kindness, and intentionality.
              These guidelines exist to protect the warmth and safety of our
              community.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Guidelines */}
      <section className="pb-20 md:pb-28 bg-bloom-ivory">
        <div className="page-container max-w-3xl mx-auto">
          {content?.communityGuidelines ? (
            <div className="bg-bloom-warm-white rounded-3xl border border-bloom-rose-border p-8 md:p-12 shadow-sm">
              <div
                className="prose prose-bloom max-w-none text-bloom-brown leading-relaxed"
                dangerouslySetInnerHTML={{ __html: content.communityGuidelines }}
              />
            </div>
          ) : (
            <div className="space-y-5">
              {guidelines.map((guideline, index) => (
                <FadeIn key={index} delay={index * 0.05}>
                  <div className="bg-bloom-warm-white rounded-2xl border border-bloom-rose-border p-6 md:p-8 shadow-sm">
                    <div className="flex items-start gap-4">
                      <span className="text-2xl flex-shrink-0 mt-0.5">
                        {guideline.icon}
                      </span>
                      <div>
                        <h3 className="font-heading text-lg text-bloom-plum mb-2">
                          {guideline.title}
                        </h3>
                        <p className="text-bloom-brown text-sm leading-relaxed">
                          {guideline.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          )}

          {/* Closing Note */}
          <FadeIn delay={0.4}>
            <div className="mt-10 text-center">
              <p className="font-heading text-lg italic text-bloom-mauve mb-2">
                By joining Bloom Girls, you agree to uphold these values.
              </p>
              <p className="text-sm text-bloom-cocoa/70">
                If you witness or experience a violation, please reach out to a
                community leader. We take every concern seriously.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageLayout>
  );
};

export default Guidelines;
