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

const volunteerChoices = [
  "Yes, I'd love to volunteer!",
  "I'd love to, but I'd like to know more about the opportunities first.",
  "I'm interested in learning a skill before volunteering.",
  'Not at the moment, but perhaps in the future.',
];

const volunteerAreaOptions = [
  'Creative & Graphics Design',
  'Writing & Content Creation',
  'Social Media & Communications',
  'Photography & Videography',
  'Media & Video Editing',
  'Worship & Music',
  'Event Planning & Coordination',
  'Technical & Website Support',
  'Teaching, Facilitation & Skill Sharing',
  'Welfare & Member Support',
  'Prayer & Spiritual Support',
  'Administration & Organisation',
  "I'm open to wherever I'm needed.",
  'Other',
];

const schema = z.object({
  preferredName: z.string().min(2, 'Please tell us what you would like to be called'),
  email: z.string().email('Please enter a valid email address'),
  phoneContact: z.string().min(7, 'Please enter a valid phone number'),
  ageRange: z.string().min(1, 'Please select your age range'),
  residesInLagos: z.string().min(1, 'Please let us know if you reside in Lagos'),
  areaOrNeighbourhood: z.string().optional(),
  reasonToJoin: z
    .string()
    .min(10, 'Please share a little more about why you would like to join')
    .max(1000, 'Please keep your response under 1000 characters'),
  interests: z.array(z.string()).min(1, 'Please select at least one interest'),
  howDidYouHear: z.string().optional(),
  volunteerInterest: z.string().optional(),
  talentsOrSkills: z.string().max(1000).optional(),
  volunteerAreas: z.array(z.string()).optional(),
  skillsToLearn: z.string().max(1000).optional(),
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
      preferredName: '',
      email: '',
      phoneContact: '',
      ageRange: '',
      residesInLagos: '',
      areaOrNeighbourhood: '',
      reasonToJoin: '',
      interests: [],
      howDidYouHear: '',
      volunteerInterest: '',
      talentsOrSkills: '',
      volunteerAreas: [],
      skillsToLearn: '',
      agreedToGuidelines: false,
      agreedToPrivacy: false,
    },
  });

  const selectedInterests = watch('interests') || [];
  const selectedVolunteerAreas = watch('volunteerAreas') || [];

  const toggleInterest = (interest) => {
    const current = selectedInterests;
    if (current.includes(interest)) {
      setValue('interests', current.filter((i) => i !== interest), { shouldValidate: true });
    } else {
      setValue('interests', [...current, interest], { shouldValidate: true });
    }
  };

  const toggleVolunteerArea = (area) => {
    const current = selectedVolunteerAreas;
    if (current.includes(area)) {
      setValue('volunteerAreas', current.filter((a) => a !== area), { shouldValidate: true });
    } else {
      setValue('volunteerAreas', [...current, area], { shouldValidate: true });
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
                    {/* ─── SECTION: About You ─── */}
                    <div className="pb-2">
                      <h3 className="font-heading text-lg text-bloom-plum mb-1">About You</h3>
                      <p className="text-xs text-bloom-cocoa/60">We would love to get to know you a little.</p>
                    </div>

                    {/* Preferred Name */}
                    <div>
                      <label className="block text-sm font-medium text-bloom-plum mb-1.5">
                        Preferred Name *
                      </label>
                      <p className="text-xs text-bloom-cocoa/60 mb-2">What would you like us to call you?</p>
                      <input
                        {...register('preferredName')}
                        className="input-field"
                        placeholder="Your preferred name"
                      />
                      {errors.preferredName && (
                        <p className="mt-1.5 text-xs text-bloom-dusty-rose">
                          {errors.preferredName.message}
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

                    {/* Phone Contact */}
                    <div>
                      <label className="block text-sm font-medium text-bloom-plum mb-1.5">
                        Phone Contact *
                      </label>
                      <p className="text-xs text-bloom-cocoa/60 mb-2">
                        Preferably a number connected to WhatsApp.
                      </p>
                      <input
                        {...register('phoneContact')}
                        type="tel"
                        className="input-field"
                        placeholder="+234 ..."
                      />
                      {errors.phoneContact && (
                        <p className="mt-1.5 text-xs text-bloom-dusty-rose">
                          {errors.phoneContact.message}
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

                    {/* Location — Lagos */}
                    <div>
                      <label className="block text-sm font-medium text-bloom-plum mb-1.5">
                        Do you reside in Lagos? *
                      </label>
                      <p className="text-xs text-bloom-cocoa/60 mb-2">
                        This helps us plan physical gatherings and meet-ups.
                      </p>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            {...register('residesInLagos')}
                            value="yes"
                            className="w-4 h-4 accent-bloom-mauve"
                          />
                          <span className="text-sm text-bloom-brown">Yes</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            {...register('residesInLagos')}
                            value="no"
                            className="w-4 h-4 accent-bloom-mauve"
                          />
                          <span className="text-sm text-bloom-brown">No</span>
                        </label>
                      </div>
                      {errors.residesInLagos && (
                        <p className="mt-1.5 text-xs text-bloom-dusty-rose">
                          {errors.residesInLagos.message}
                        </p>
                      )}
                    </div>

                    {/* Area or Neighbourhood */}
                    <div>
                      <label className="block text-sm font-medium text-bloom-plum mb-1.5">
                        Area or Neighbourhood
                      </label>
                      <p className="text-xs text-bloom-cocoa/60 mb-2">
                        Share your area and city/state. This helps us plan activities near you. You do not need to provide your exact address.
                      </p>
                      <input
                        {...register('areaOrNeighbourhood')}
                        className="input-field"
                        placeholder="e.g. Lekki, Lagos"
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

                    {/* ─── SECTION: Talents, Skills & Volunteering ─── */}
                    <div className="pt-6 pb-2 border-t border-bloom-rose-border/40">
                      <h3 className="font-heading text-lg text-bloom-plum mb-1">
                        Talents, Skills & Volunteering 🌷
                      </h3>
                      <p className="text-sm text-bloom-brown leading-relaxed">
                        Do you have a skill you'd love to contribute, or something you'd love to learn? We'd love to know!
                        Whether you're willing to volunteer, share your talents, or develop new skills, there's room for you to grow and contribute here.
                      </p>
                      <p className="text-xs text-bloom-cocoa/60 mt-1">
                        All fields in this section are optional. No pressure at all.
                      </p>
                    </div>

                    {/* Volunteer Interest */}
                    <div>
                      <label className="block text-sm font-medium text-bloom-plum mb-3">
                        Would you be interested in volunteering or serving in any capacity within Bloom Girls?
                      </label>
                      <div className="space-y-2">
                        {volunteerChoices.map((choice) => (
                          <label
                            key={choice}
                            className="flex items-start gap-3 cursor-pointer p-3 rounded-xl border border-bloom-rose-border/40 hover:border-bloom-dusty-rose/50 transition-colors"
                          >
                            <input
                              type="radio"
                              {...register('volunteerInterest')}
                              value={choice}
                              className="mt-0.5 w-4 h-4 accent-bloom-mauve"
                            />
                            <span className="text-sm text-bloom-brown leading-relaxed">
                              {choice}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Talents or Skills */}
                    <div>
                      <label className="block text-sm font-medium text-bloom-plum mb-1.5">
                        Do you have any talents or skills you'd love to contribute to Bloom Girls?
                      </label>
                      <textarea
                        {...register('talentsOrSkills')}
                        className="input-field min-h-[80px] resize-y"
                        placeholder="e.g. graphic design, singing, writing, baking..."
                      />
                    </div>

                    {/* Volunteer Areas */}
                    <div>
                      <label className="block text-sm font-medium text-bloom-plum mb-3">
                        Which areas would you be interested in volunteering, learning, or contributing to?
                      </label>
                      <p className="text-xs text-bloom-cocoa/60 mb-3">Select all that apply.</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {volunteerAreaOptions.map((area) => {
                          const isSelected = selectedVolunteerAreas.includes(area);
                          return (
                            <button
                              key={area}
                              type="button"
                              onClick={() => toggleVolunteerArea(area)}
                              className={`text-left text-sm px-4 py-3 rounded-xl border transition-all duration-200 ${
                                isSelected
                                  ? 'bg-bloom-dusty-rose/15 border-bloom-dusty-rose text-bloom-plum font-medium'
                                  : 'bg-bloom-warm-white border-bloom-rose-border text-bloom-brown hover:border-bloom-dusty-rose/50'
                              }`}
                            >
                              <span className="mr-2">{isSelected ? '✓' : '○'}</span>
                              {area}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Skills to Learn */}
                    <div>
                      <label className="block text-sm font-medium text-bloom-plum mb-1.5">
                        Are there any skills you'd love to learn or develop?
                      </label>
                      <textarea
                        {...register('skillsToLearn')}
                        className="input-field min-h-[80px] resize-y"
                        placeholder="e.g. public speaking, photography, coding..."
                      />
                    </div>

                    {/* ─── Agreements ─── */}
                    <div className="space-y-3 pt-4 border-t border-bloom-rose-border/40">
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
