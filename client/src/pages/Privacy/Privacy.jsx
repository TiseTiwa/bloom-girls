import { useState, useEffect } from 'react';
import PageLayout from '../../components/layout/PageLayout';
import FadeIn from '../../components/animation/FadeIn';
import api from '../../services/api';

const Privacy = () => {
  const [content, setContent] = useState(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const { data } = await api.get('/content/privacy');
        setContent(data.data);
      } catch {
        // Use fallback content
      }
    };
    fetchContent();
  }, []);

  const sections = [
    {
      title: 'Information We Collect',
      body: `When you apply for membership with Bloom Girls, we collect personal information that you voluntarily provide. This includes your full name, email address, age range, country, and your reason for wanting to join. We also collect any interests you select during registration. We do not collect sensitive personal information beyond what is necessary to process your membership application.`,
    },
    {
      title: 'How We Use Your Information',
      body: `Your information is used to process your membership application, communicate with you about your application status, and provide you with access to the Bloom Girls community if approved. We may also use your email to send community updates, event information, and relevant communications. You may opt out of non-essential communications at any time.`,
    },
    {
      title: 'Data Storage and Security',
      body: `We take the security of your data seriously. Your information is stored securely and is accessible only to authorised team members involved in the membership review process. We implement appropriate technical and organisational measures to protect against unauthorised access, alteration, disclosure, or destruction of your personal information.`,
    },
    {
      title: 'Sharing of Information',
      body: `We do not sell, trade, or otherwise transfer your personal information to outside parties. Your information is shared only with trusted team members who assist us in operating the community, provided that they agree to keep this information confidential. We may also release your information when we believe release is appropriate to comply with the law or protect our or others' rights, property, or safety.`,
    },
    {
      title: 'Your Rights',
      body: `You have the right to access, correct, or delete the personal information we hold about you. You may also withdraw your consent to data processing at any time. To exercise any of these rights, please contact us through our contact page. We will respond to your request within a reasonable timeframe.`,
    },
    {
      title: 'Cookies and Tracking',
      body: `Our website may use cookies to enhance your browsing experience. Cookies are small files stored on your device that help us understand how you use our website. You can choose to disable cookies through your browser settings, though this may affect your experience on our site.`,
    },
    {
      title: 'Children\'s Privacy',
      body: `Bloom Girls welcomes members of various age groups, including those under 18. For applicants under the age of 16, we may require parental or guardian consent before processing their membership. We are committed to protecting the privacy of younger members and do not knowingly collect more information than is reasonably necessary.`,
    },
    {
      title: 'Changes to This Policy',
      body: `We may update this privacy policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. Any changes will be posted on this page with an updated effective date. We encourage you to review this page periodically.`,
    },
    {
      title: 'Contact Us',
      body: `If you have any questions or concerns about this privacy policy or how we handle your data, please reach out to us through our contact page. We are committed to resolving any concerns you may have about how your information is handled.`,
    },
  ];

  return (
    <PageLayout
      title="Privacy Policy"
      description="Learn how Bloom Girls collects, uses, and protects your personal information."
    >
      {/* Hero */}
      <section className="pt-32 pb-12 bg-gradient-to-b from-bloom-lavender-bg/40 to-bloom-ivory">
        <div className="page-container text-center max-w-2xl mx-auto">
          <FadeIn>
            <p className="section-label mb-4">Legal</p>
            <h1 className="font-heading text-4xl md:text-5xl text-bloom-plum font-light mb-4">
              Privacy Policy
            </h1>
            <p className="text-bloom-brown leading-relaxed">
              Your privacy matters to us. This policy explains how we collect,
              use, and protect your personal information.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Content */}
      <section className="pb-20 md:pb-28 bg-bloom-ivory">
        <div className="page-container max-w-3xl mx-auto">
          <div className="bg-bloom-warm-white rounded-3xl border border-bloom-rose-border p-8 md:p-12 shadow-sm">
            {content?.privacyPolicy ? (
              <div
                className="prose prose-bloom max-w-none text-bloom-brown leading-relaxed"
                dangerouslySetInnerHTML={{ __html: content.privacyPolicy }}
              />
            ) : (
              <div className="space-y-8">
                {sections.map((section, index) => (
                  <FadeIn key={index} delay={index * 0.05}>
                    <div>
                      <h2 className="font-heading text-xl text-bloom-plum mb-3">
                        {section.title}
                      </h2>
                      <p className="text-bloom-brown text-sm leading-relaxed">
                        {section.body}
                      </p>
                    </div>
                  </FadeIn>
                ))}

                <div className="pt-4 border-t border-bloom-rose-border/50">
                  <p className="text-xs text-bloom-cocoa/50">
                    Last updated: November 2026
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Privacy;
