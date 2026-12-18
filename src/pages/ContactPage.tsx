import { useState, type FormEvent } from 'react';
import { Check, Mail, MapPin, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/format';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !message.trim()) {
      setError('Please provide your name, a valid email address, and your message.');
      return;
    }
    setError('');
    setSent(true);
    toast.success('Inquiry preview validated (no backend email service connected).');
  };

  return (
    <div className="bg-[#FAF9F6]">
      <section className="border-b border-[#E4DFD6] bg-[#F2EFEA]">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-14">
          <p className="text-[11px] font-medium tracking-[0.1em] text-[#7D6344]">
            CUSTOMER CARE
          </p>
          <h1 className="mt-2 font-display text-4xl md:text-5xl font-medium text-[#181715]">
            Contact Us
          </h1>
          <p className="mt-3 max-w-xl text-[15px] text-[#544F48]">
            Questions about product pairings, corporate gifting, or sizing? Reach our team directly via WhatsApp or the inquiry form below.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 md:px-10 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Methods */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-[#E4DFD6] bg-[#F2EFEA] p-6">
              <MessageCircle className="w-5 h-5 text-[#7D6344]" />
              <h2 className="mt-3 text-base font-medium text-[#181715]">WhatsApp Support</h2>
              <p className="mt-1 text-sm text-[#544F48]">{SITE_CONFIG.whatsappDisplay}</p>
              <a
                href={buildWhatsAppUrl(SITE_CONFIG.whatsappDefaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-xs font-medium underline underline-offset-4 text-[#181715] hover:text-[#7D6344]"
              >
                Start WhatsApp Chat
              </a>
            </div>

            <div className="border border-[#E4DFD6] bg-[#FAF9F6] p-6">
              <Mail className="w-5 h-5 text-[#7D6344]" />
              <h2 className="mt-3 text-base font-medium text-[#181715]">Email (Placeholder)</h2>
              <p className="mt-1 text-sm text-[#544F48] break-all">{SITE_CONFIG.supportEmail}</p>
              <p className="mt-2 text-xs text-[#706A61]">
                Update with your verified business domain email prior to launch.
              </p>
            </div>

            <div className="border border-[#E4DFD6] bg-[#FAF9F6] p-6">
              <MapPin className="w-5 h-5 text-[#7D6344]" />
              <h2 className="mt-3 text-base font-medium text-[#181715]">Service Region</h2>
              <p className="mt-1 text-sm text-[#544F48]">
                Nationwide online storefront serving Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, and regional cities across Pakistan.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="border border-[#E4DFD6] bg-[#FAF9F6] p-7 md:p-10">
              <h2 className="font-display text-3xl font-medium text-[#181715]">
                Send an Inquiry
              </h2>
              <p className="mt-2 text-xs text-[#706A61]">
                Frontend demo form — submissions are validated locally and not emailed to a live server.
              </p>

              {sent ? (
                <div className="mt-8 border border-[#CEC6B9] bg-[#F2EFEA] p-6 flex items-start gap-3">
                  <Check className="w-5 h-5 mt-0.5 text-[#7D6344] shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-[#181715]">Message Preview Validated</p>
                    <p className="mt-1 text-sm text-[#544F48]">
                      Thank you, {name}. To reach us immediately while backend email routing is pending, please click WhatsApp Support.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setName('');
                        setEmail('');
                        setSubject('');
                        setMessage('');
                      }}
                      className="mt-4 text-xs font-medium underline underline-offset-4 text-[#181715] cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs text-[#544F48] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="h-11 w-full border border-[#CEC6B9] bg-[#FAF9F6] px-3.5 text-sm focus:border-[#181715] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs text-[#544F48] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-11 w-full border border-[#CEC6B9] bg-[#FAF9F6] px-3.5 text-sm focus:border-[#181715] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-subject" className="block text-xs text-[#544F48] mb-1.5">
                      Subject (Optional)
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Corporate gifting, sizing, or general question"
                      className="h-11 w-full border border-[#CEC6B9] bg-[#FAF9F6] px-3.5 text-sm focus:border-[#181715] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-xs text-[#544F48] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full border border-[#CEC6B9] bg-[#FAF9F6] p-3.5 text-sm focus:border-[#181715] focus:outline-none"
                    />
                  </div>
                  {error && <p className="text-xs text-[#8A3B2B]">{error}</p>}
                  <button
                    type="submit"
                    className="h-12 bg-[#181715] px-8 text-sm font-medium text-[#FAF9F6] hover:bg-[#33302B] transition-colors cursor-pointer"
                  >
                    Validate Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
