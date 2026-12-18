import { Link } from 'react-router-dom';
import { FAQS } from '../data/products';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/format';
import { FAQAccordion } from '../components/common/FAQAccordion';

export function FaqsPage() {
  return (
    <div className="bg-[#FAF9F6]">
      <section className="border-b border-[#E4DFD6] bg-[#F2EFEA]">
        <div className="mx-auto max-w-[960px] px-5 md:px-10 py-14 text-center">
          <p className="text-[11px] font-medium tracking-[0.1em] text-[#7D6344]">
            SUPPORT
          </p>
          <h1 className="mt-2 font-display text-4xl md:text-5xl font-medium text-[#181715]">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 text-[15px] text-[#544F48]">
            Helpful details on ordering, nationwide delivery across Pakistan, gift sets, payments, and returns.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[960px] px-5 md:px-10 py-14 md:py-20">
        <FAQAccordion items={FAQS} />

        <div className="mt-14 border border-[#E4DFD6] bg-[#F2EFEA] p-8 text-center">
          <h2 className="font-display text-2xl text-[#181715]">Still have a question?</h2>
          <p className="mt-2 text-sm text-[#544F48]">
            Message us directly on WhatsApp or visit the Contact page for additional support.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
            <a
              href={buildWhatsAppUrl(SITE_CONFIG.whatsappDefaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center bg-[#181715] px-7 text-sm font-medium text-[#FAF9F6] hover:bg-[#33302B]"
            >
              WhatsApp {SITE_CONFIG.whatsappDisplay}
            </a>
            <Link
              to="/contact"
              className="inline-flex h-11 items-center justify-center border border-[#181715] px-7 text-sm font-medium text-[#181715] hover:bg-[#181715] hover:text-[#FAF9F6]"
            >
              Contact Page
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
