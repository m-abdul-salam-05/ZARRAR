import { SITE_CONFIG } from '../data/siteConfig';
import { formatPKR } from '../utils/format';

function PolicyShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[#FAF9F6]">
      <section className="border-b border-[#E4DFD6] bg-[#F2EFEA]">
        <div className="mx-auto max-w-[920px] px-5 md:px-10 py-14">
          <p className="text-[11px] font-medium tracking-[0.1em] text-[#7D6344]">
            POLICIES &amp; INFORMATION
          </p>
          <h1 className="mt-2 font-display text-4xl md:text-5xl font-medium text-[#181715]">
            {title}
          </h1>
          <p className="mt-3 text-sm text-[#544F48]">{subtitle}</p>
        </div>
      </section>

      <article className="mx-auto max-w-[920px] px-5 md:px-10 py-14 md:py-20 space-y-8 text-[15px] leading-relaxed text-[#544F48]">
        {children}
      </article>
    </div>
  );
}

export function ShippingReturnsPage() {
  return (
    <PolicyShell
      title="Shipping & Returns"
      subtitle="Editable policy template prepared for nationwide operations across Pakistan."
    >
      <section>
        <h2 className="font-display text-2xl font-medium text-[#181715]">Nationwide Delivery</h2>
        <p className="mt-2">
          Orders are prepared for courier dispatch across Pakistan including Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, and Quetta. Orders over{' '}
          <strong className="font-medium text-[#181715]">
            {formatPKR(SITE_CONFIG.freeShippingThreshold)}
          </strong>{' '}
          qualify for complimentary standard delivery. Orders below this threshold carry a flat{' '}
          <strong className="font-medium text-[#181715]">
            {formatPKR(SITE_CONFIG.standardShippingFee)}
          </strong>{' '}
          delivery estimate.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-medium text-[#181715]">Estimated Transit Times</h2>
        <p className="mt-2">
          Major cities generally receive parcels within 2–4 working days after courier handover. Regional destinations may require 4–6 working days depending on courier scheduling.
        </p>
      </section>

      <section id="returns">
        <h2 className="font-display text-2xl font-medium text-[#181715]">Returns &amp; Exchanges</h2>
        <p className="mt-2">
          Unused accessories returned with original tags, protective films, and undamaged keepsake packaging may be submitted for exchange or return review under the business&apos;s final return window configured at launch. For belt size inquiries before placing an order, contact our team via WhatsApp at {SITE_CONFIG.whatsappDisplay}.
        </p>
      </section>
    </PolicyShell>
  );
}

export function PrivacyPolicyPage() {
  return (
    <PolicyShell
      title="Privacy Policy"
      subtitle="Template privacy notice for the ZARRAR storefront preview. Customize with legal counsel before launch."
    >
      <section>
        <h2 className="font-display text-2xl font-medium text-[#181715]">Local Browser Storage</h2>
        <p className="mt-2">
          This frontend preview saves your shopping bag, wishlist items, promo code, and recently viewed items locally in your browser via <code className="text-xs bg-[#F2EFEA] px-1.5 py-0.5">localStorage</code> so your session remains intact after refresh. No personal data is transmitted to a remote server in this preview.
        </p>
      </section>
      <section>
        <h2 className="font-display text-2xl font-medium text-[#181715]">Contact Inquiries</h2>
        <p className="mt-2">
          Once connected to live commerce infrastructure, customer contact information (name, phone number, delivery address, and email) should be collected solely to fulfill orders, coordinate courier delivery across Pakistan, and respond to customer support inquiries.
        </p>
      </section>
      <section>
        <h2 className="font-display text-2xl font-medium text-[#181715]">Support Contact</h2>
        <p className="mt-2">
          For privacy questions prior to launch, contact {SITE_CONFIG.supportEmail} or WhatsApp {SITE_CONFIG.whatsappDisplay}.
        </p>
      </section>
    </PolicyShell>
  );
}

export function TermsPage() {
  return (
    <PolicyShell
      title="Terms & Conditions"
      subtitle="Template storefront terms. Replace with finalized commercial terms prior to accepting live orders."
    >
      <section>
        <h2 className="font-display text-2xl font-medium text-[#181715]">Preview Catalog Notice</h2>
        <p className="mt-2">
          Product names, PKR prices, stock availability, sample testimonials, and technical notes shown on this preview website are editable demonstration entries prepared for review. Final specifications must be verified by the brand before live commercial sale.
        </p>
      </section>
      <section>
        <h2 className="font-display text-2xl font-medium text-[#181715]">Pricing &amp; Availability</h2>
        <p className="mt-2">
          All currency values are displayed in Pakistani Rupees (PKR). Availability and pricing are subject to change once connected to the store&apos;s inventory backend.
        </p>
      </section>
      <section>
        <h2 className="font-display text-2xl font-medium text-[#181715]">Payment Methods</h2>
        <p className="mt-2">
          Checkout UI supports Cash on Delivery, Bank Transfer, JazzCash, and Easypaisa options. Live online transactions are disabled in this frontend build until merchant accounts and payment gateways are configured.
        </p>
      </section>
    </PolicyShell>
  );
}
