import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import PageLayout from '../../components/layout/PageLayout';
import FadeIn from '../../components/animation/FadeIn';
import api from '../../services/api';

const schema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(2, 'Please enter a subject'),
  message: z
    .string()
    .min(10, 'Please share a little more')
    .max(2000, 'Please keep your message under 2000 characters'),
});

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', subject: '', message: '' },
  });

  const onSubmit = async (data) => {
    setServerError('');
    try {
      await api.post('/contact', data);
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
      title="Contact Us"
      description="Get in touch with the Bloom Girls team. We would love to hear from you."
    >
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-bloom-lavender-bg/40 to-bloom-ivory">
        <div className="page-container text-center max-w-2xl mx-auto">
          <FadeIn>
            <p className="section-label mb-4">Get in Touch</p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-bloom-plum font-light mb-6">
              We would love to{' '}
              <span className="italic text-bloom-mauve">hear from you.</span>
            </h1>
            <p className="text-bloom-brown text-lg leading-relaxed">
              Whether you have a question, a suggestion, or simply want to say
              hello — our door is always open.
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
                  <span className="text-5xl block mb-6">💌</span>
                  <h2 className="font-heading text-3xl md:text-4xl text-bloom-plum font-light mb-4">
                    Message received.
                  </h2>
                  <p className="text-bloom-brown text-lg leading-relaxed mb-2">
                    Thank you for reaching out to Bloom Girls.
                  </p>
                  <p className="text-bloom-brown leading-relaxed">
                    We will get back to you as soon as we can.
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="bg-bloom-warm-white rounded-3xl border border-bloom-rose-border p-8 md:p-12 shadow-sm">
                  {serverError && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
                      {serverError}
                    </div>
                  )}

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-medium text-bloom-plum mb-1.5">
                        Your Name *
                      </label>
                      <input
                        {...register('name')}
                        className="input-field"
                        placeholder="Your name"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-bloom-dusty-rose">
                          {errors.name.message}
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

                    {/* Subject */}
                    <div>
                      <label className="block text-sm font-medium text-bloom-plum mb-1.5">
                        Subject *
                      </label>
                      <input
                        {...register('subject')}
                        className="input-field"
                        placeholder="What is this about?"
                      />
                      {errors.subject && (
                        <p className="mt-1.5 text-xs text-bloom-dusty-rose">
                          {errors.subject.message}
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-sm font-medium text-bloom-plum mb-1.5">
                        Message *
                      </label>
                      <textarea
                        {...register('message')}
                        className="input-field min-h-[160px] resize-y"
                        placeholder="Share your thoughts with us..."
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-bloom-dusty-rose">
                          {errors.message.message}
                        </p>
                      )}
                    </div>

                    {/* Submit */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <span className="flex items-center gap-2">
                            <span className="w-4 h-4 border-2 border-bloom-plum/30 border-t-bloom-plum rounded-full animate-spin" />
                            Sending...
                          </span>
                        ) : (
                          'Send Message'
                        )}
                      </button>
                    </div>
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

export default Contact;
