import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import PageLayout from '../../components/layout/PageLayout';
import FadeIn from '../../components/animation/FadeIn';
import api from '../../services/api';

const interestOptions = [
  'Faith & Spiritual Growth',
  'Emotional Growth & Healing',
  'Friendship & Sisterhood',
  'Learning & Development',
  'Journaling & Reflection',
  'Mentorship',
  'Creative Activities',
  'Community Events',
];

const schema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  ageRange: z.string().min(1, 'Please select your age range'),
  country: z.string().optional(),
  reasonToJoin: z
    .string()
    .min(10, 'Please share a little more about why you would like to join')
    .max(1000, 'Please keep your response under 1000 characters'),
  interests: z.array(z.string()).min(1, 'Please select at least one interest'),
  howDidYouHear: z.string().optional(),
  agreedToGuidelines: z.literal(true, {
    errorMap: () => ({ message: 'You must agree to the community guidelines' }),
  }),
  agreedToPrivacy: z.literal(true, {
    errorMap: () => ({ message: 'You must agree to the privacy policy' }),
  }),
});

const Membership = () => {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch,
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: '',
      email: '',
      ageRange: '',
      country: '',
      reasonToJoin: '',
      interests: [],
      howDidYouHear: '',
      agreedToGuidelines: false,
      agreedToPrivacy: false,
    },
  });

  const selectedInterests = watch('interests') || [];

  const toggleInterest = (interest) => {
    const current = selectedInterests;
    if (current.includes(interest)) {
      setValue(
        'interests',
        current.filter((i) => i !== interest),
        { shouldValidate: true }
      );
    } else {
      setValue('interests', [...current, interest], { shouldValidate: true });
    }
  };

  const onSubmit = async (data) => {
    setServerError('');
    try {
      await api.post('/membership/apply', data);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setServerError(
        err.response?.data?.error || 'Something went wrong. Please try again.'
      );
    }
  };

  return (
    <PageLayout
      title="Become a Member"
      description="Join Bloom Girls — a welcoming community for growth, faith, friendship and belonging."
    >
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-bloom-lavender-bg/40 to-bloom-ivory">
        <div className="page-container text-center max-w-2xl mx-auto">
          <FadeIn>
            <p className="section-label mb-4">Become a Member</p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-bloom-plum font-light mb-6">
              Your place is{' '}
              <span className="italic text-bloom-mauve">waiting.</span>
            </h1>
            <p className="text-bloom-brown text-lg leading-relaxed">
              Interested in being part of Bloom Girls? We would love to get to know
              you. Our membership process is intentional because we want to protect the
              warmth, trust and safety of our community.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Form / Confirmation */}
      <section className="pb-20 md:pb-28 bg-bloom-ivory">
        <div className="page-container max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="confirmation"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
              >
                <div className="bg-bloom-warm-white rounded-3xl border border-bloom-rose-border p-10 md:p-14 shadow-sm">
                  <span className="text-5xl block mb-6">🌷</span>
                  <h2 className="font-heading text-3xl md:text-4xl text-bloom-plum font-light mb-4">
                    Your application has found its way to us.
                  </h2>
                  <p className="text-bloom-brown text-lg leading-relaxed mb-4">
                    Thank you for taking the first step towards Bloom Girls.
                  </p>
                  <p className="text-bloom-brown leading-relaxed mb-4">
                    Your registration has been received. Our team will review it, and if
                    approved, you will receive the next steps for joining our community.
                  </p>
                  <p className="font-heading text-lg italic text-bloom-mauve mb-6">
                    For now, take a breath. We are glad you found us.
                  </p>
                  <Link to="/" className="btn-secondary">
                    Return Home
                  </Link>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="bg-bloom-warm-white rounded-3xl border border-bloom-rose-border p-8 md:p-12 shadow-sm">
                  <p className="font-heading text-xl text-bloom-plum mb-1">
                    Begin Your Registration
                  </p>
                  <p className="text-sm text-bloom-cocoa mb-8">
                    Tell us a little about yourself. All fields marked with * are
                    required.
                  </p>

                  {serverError && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
                      {serverError}
                    </div>
                  )}

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Full Name */}
                    <div>
                      <label className="block text-sm font-medium text-bloom-plum mb-1.5">
                        Full Name *
                      </label>
                      <input
                        {...register('fullName')}
                        className="input-field"
                        placeholder="Your full name"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-bloom-dusty-rose">
                          {errors.fullName.message}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-bloom-plum mb-1.5">
                        Email Address *
                      </label>
                      <input
                        {...register('email')}
                        type="email"
                        className="input-field"
                        placeholder="your.email@example.com"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-bloom-dusty-rose">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    {/* Age Range */}
                    <div>
                      <label className="block text-sm font-medium text-bloom-plum mb-1.5">
                        Age Range *
                      </label>
                      <select {...register('ageRange')} className="input-field">
                        <option value="">Select your age range</option>
                        <option value="13-15">13 – 15</option>
                        <option value="16-17">16 – 17</option>
                        <option value="18-24">18 – 24</option>
                        <option value="25-34">25 – 34</option>
                        <option value="35+">35+</option>
                      </select>
                      {errors.ageRange && (
                        <p className="mt-1.5 text-xs text-bloom-dusty-rose">
                          {errors.ageRange.message}
                        </p>
                      )}
                    </div>

                    {/* Country */}
                    <div>
                      <label className="block text-sm font-medium text-bloom-plum mb-1.5">
                        Country
                      </label>
                      <input
                        {...register('country')}
                        className="input-field"
                        placeholder="Where are you based?"
                      />
                    </div>

                    {/* Why join */}
                    <div>
                      <label className="block text-sm font-medium text-bloom-plum mb-1.5">
                        Why would you like to join Bloom Girls? *
                      </label>
                      <textarea
                        {...register('reasonToJoin')}
                        className="input-field min-h-[120px] resize-y"
                        placeholder="Share a little about yourself and what draws you to Bloom Girls..."
                      />
                      {errors.reasonToJoin && (
                        <p className="mt-1.5 text-xs text-bloom-dusty-rose">
                          {errors.reasonToJoin.message}
                        </p>
                      )}
                    </div>

                    {/* Interests */}
                    <div>
                      <label className="block text-sm font-medium text-bloom-plum mb-3">
                        What are you most interested in? *
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {interestOptions.map((interest) => {
                          const isSelected = selectedInterests.includes(interest);
                          return (
                            <button
                              key={interest}
                              type="button"
                              onClick={() => toggleInterest(interest)}
                              className={`text-left text-sm px-4 py-3 rounded-xl border transition-all duration-200 ${
                                isSelected
                                  ? 'bg-bloom-dusty-rose/15 border-bloom-dusty-rose text-bloom-plum font-medium'
                                  : 'bg-bloom-warm-white border-bloom-rose-border text-bloom-brown hover:border-bloom-dusty-rose/50'
                              }`}
                            >
                              <span className="mr-2">{isSelected ? '✓' : '○'}</span>
                              {interest}
                            </button>
                          );
                        })}
                      </div>
                      {errors.interests && (
                        <p className="mt-1.5 text-xs text-bloom-dusty-rose">
                          {errors.interests.message}
                        </p>
                      )}
                    </div>

                    {/* How did you hear */}
                    <div>
                      <label className="block text-sm font-medium text-bloom-plum mb-1.5">
                        How did you hear about Bloom Girls?
                      </label>
                      <input
                        {...register('howDidYouHear')}
                        className="input-field"
                        placeholder="A friend, social media, etc."
                      />
                    </div>

                    {/* Agreements */}
                    <div className="space-y-3 pt-2">
                      <label className="flex items-start gap-3 cursor-pointer group">
                        <input
                          type="checkbox"
                          {...register('agreedToGuidelines')}
                          className="mt-1 w-4 h-4 rounded border-bloom-rose-border text-bloom-dusty-rose focus:ring-bloom-lavender accent-bloom-mauve"
                        />
                        <span className="text-sm text-bloom-brown leading-relaxed">
                          I have read and agree to the{' '}
                          <Link
                            to="/guidelines"
                            target="_blank"
                            className="text-bloom-mauve underline underline-offset-2 hover:text-bloom-plum"
                          >
                            Community Guidelines
                          </Link>{' '}
                          *
                        </span>
                      </label>
                      {errors.agreedToGuidelines && (
                        <p className="text-xs text-bloom-dusty-rose pl-7">
                          {errors.agreedToGuidelines.message}
                        </p>
                      )}

                      <label className="flex items-start gap-3 cursor-pointer group">
                        <input
                          type="checkbox"
                          {...register('agreedToPrivacy')}
                          className="mt-1 w-4 h-4 rounded border-bloom-rose-border text-bloom-dusty-rose focus:ring-bloom-lavender accent-bloom-mauve"
                        />
                        <span className="text-sm text-bloom-brown leading-relaxed">
                          I have read and agree to the{' '}
                          <Link
                            to="/privacy"
                            target="_blank"
                            className="text-bloom-mauve underline underline-offset-2 hover:text-bloom-plum"
                          >
                            Privacy Policy
                          </Link>{' '}
                          *
                        </span>
                      </label>
                      {errors.agreedToPrivacy && (
                        <p className="text-xs text-bloom-dusty-rose pl-7">
                          {errors.agreedToPrivacy.message}
                        </p>
                      )}
                    </div>

                    {/* Submit */}
                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <span className="flex items-center gap-2">
                            <span className="w-4 h-4 border-2 border-bloom-plum/30 border-t-bloom-plum rounded-full animate-spin" />
                            Submitting...
                          </span>
                        ) : (
                          'Begin Your Registration'
                        )}
                      </button>
                    </div>

                    <p className="text-xs text-bloom-cocoa/60 text-center pt-2">
                      Your information is kept safe and will only be used for membership
                      purposes.
                    </p>
                  </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </PageLayout>
  );
};

export default Membership;
