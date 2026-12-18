import { useState, type FormEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { toast } from 'sonner';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!valid) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    setEmail('');
    toast.success('Thank you for joining the ZARRAR mailing list (demo preview).');
  };

  return (
    <section className="border-t border-[#E4DFD6] bg-[#F2EFEA]">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10 py-16 md:py-24">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-display text-3xl md:text-[42px] font-medium tracking-[-0.015em] text-[#181715]">
            Stay in Good Company.
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#544F48]">
            Be the first to discover new arrivals, exclusive gift sets, and selected offers across Pakistan.
          </p>

          {submitted ? (
            <div className="mt-8 inline-flex items-center gap-2.5 border border-[#CEC6B9] bg-[#FAF9F6] px-6 py-3.5 text-sm text-[#181715]">
              <Check className="w-4 h-4 text-[#7D6344]" />
              <span>You are subscribed. We will share new arrivals thoughtfully.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-8">
              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter your email address"
                  className="h-12 flex-1 border border-[#CEC6B9] bg-[#FAF9F6] px-4 text-sm text-[#181715] placeholder:text-[#706A61] focus:border-[#181715] focus:outline-none"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'newsletter-error' : undefined}
                />
                <button
                  type="submit"
                  className="h-12 inline-flex items-center justify-center gap-2 bg-[#181715] px-7 text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#33302B] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              {error && (
                <p id="newsletter-error" className="mt-2.5 text-left text-xs text-[#8A3B2B]">
                  {error}
                </p>
              )}
            </form>
          )}

          <p className="mt-4 text-xs text-[#706A61]">
            Quiet updates only — no clutter. Unsubscribe anytime. (Frontend demo form; no external list connected.)
          </p>
        </div>
      </div>
    </section>
  );
}
