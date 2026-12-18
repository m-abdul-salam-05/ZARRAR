import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl, formatPKR } from '../utils/format';
import { StoreImage } from '../components/common/StoreImage';

interface CheckoutForm {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  province: string;
  notes: string;
  paymentMethod: 'cod' | 'bank' | 'jazzcash' | 'easypaisa';
}

const PAYMENT_OPTIONS: Array<{
  id: CheckoutForm['paymentMethod'];
  label: string;
  status: string;
  detail: string;
}> = [
  {
    id: 'cod',
    label: 'Cash on Delivery (COD)',
    status: 'UI Ready · Primary Pakistan Option',
    detail: 'Pay upon courier delivery once live order fulfillment is activated.',
  },
  {
    id: 'bank',
    label: 'Bank Transfer',
    status: 'Requires Merchant Setup',
    detail: 'Account details appear once the business configures live banking.',
  },
  {
    id: 'jazzcash',
    label: 'JazzCash',
    status: 'Gateway Integration Pending',
    detail: 'Prepared UI slot for JazzCash merchant gateway.',
  },
  {
    id: 'easypaisa',
    label: 'Easypaisa',
    status: 'Gateway Integration Pending',
    detail: 'Prepared UI slot for Easypaisa merchant gateway.',
  },
];

export function CheckoutPage() {
  const { cart, subtotal, discountAmount, shippingFee, total, promoCode } = useStore();
  const [form, setForm] = useState<CheckoutForm>({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: 'Lahore',
    province: 'Punjab',
    notes: '',
    paymentMethod: 'cod',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutForm, string>>>({});
  const [previewSummary, setPreviewSummary] = useState(false);

  const validate = (): boolean => {
    const next: Partial<Record<keyof CheckoutForm, string>> = {};
    if (form.fullName.trim().length < 2) next.fullName = 'Please enter your full name.';
    if (!/^[+\d\s-]{10,15}$/.test(form.phone.trim())) {
      next.phone = 'Enter a valid Pakistan phone number (e.g. 0300 1234567).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (form.address.trim().length < 8) {
      next.address = 'Please enter your complete street delivery address.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setPreviewSummary(true);
  };

  const waOrderText = buildWhatsAppUrl(
    `Hello, I am reviewing an inquiry from the ZARRAR storefront.\nName: ${form.fullName}\nCity: ${form.city}, ${form.province}\nItems: ${cart
      .map((i) => `${i.name} (${i.quantity})`)
      .join(', ')}\nEstimated Total: ${formatPKR(total)}`
  );

  if (cart.length === 0) {
    return (
      <section className="mx-auto max-w-[720px] px-5 py-24 text-center">
        <h1 className="font-display text-4xl text-[#181715]">No items in checkout</h1>
        <p className="mt-3 text-sm text-[#544F48]">
          Add accessories or a gift set to your bag before completing delivery details.
        </p>
        <Link
          to="/shop"
          className="mt-7 inline-flex h-12 items-center justify-center bg-[#181715] px-8 text-sm font-medium text-[#FAF9F6]"
        >
          Browse Collection
        </Link>
      </section>
    );
  }

  return (
    <div className="bg-[#FAF9F6]">
      <section className="border-b border-[#E4DFD6] bg-[#F2EFEA]">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-10 md:py-12">
          <h1 className="font-display text-4xl md:text-5xl font-medium text-[#181715]">
            Checkout
          </h1>
          <div className="mt-3 flex items-start gap-2.5 text-xs leading-relaxed text-[#544F48] max-w-2xl">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-[#7D6344]" />
            <span>
              Frontend demonstration mode: submitting this form validates your delivery details and prepares an order preview. No real payment is charged and no order is transmitted to a live backend.
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 md:px-10 py-12 md:py-16">
        {previewSummary ? (
          <div className="mx-auto max-w-2xl border border-[#CEC6B9] bg-[#F2EFEA] p-7 md:p-10">
            <div className="flex items-center gap-2.5 text-[#7D6344]">
              <CheckCircle2 className="w-5 h-5" />
              <span className="text-xs font-medium tracking-[0.06em]">
                PREVIEW VALIDATED — NO LIVE ORDER PLACED
              </span>
            </div>
            <h2 className="mt-3 font-display text-3xl text-[#181715]">
              Order Summary Ready for Integration
            </h2>
            <p className="mt-2 text-sm text-[#544F48]">
              Your details passed validation. Because this storefront is a frontend build without a connected payment gateway or database, no charge was made. You can forward this summary directly to WhatsApp if desired.
            </p>

            <dl className="mt-6 space-y-2 border-t border-b border-[#DCD6CA] py-5 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[#706A61]">Customer</dt>
                <dd className="text-[#181715] font-medium text-right">{form.fullName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#706A61]">Phone</dt>
                <dd className="text-[#181715] text-right">{form.phone}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#706A61]">Delivery</dt>
                <dd className="text-[#181715] text-right">
                  {form.address}, {form.city}, {form.province}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#706A61]">Selected Option</dt>
                <dd className="text-[#181715] text-right">
                  {PAYMENT_OPTIONS.find((p) => p.id === form.paymentMethod)?.label}
                </dd>
              </div>
              <div className="flex justify-between gap-4 pt-2 border-t border-[#DCD6CA] font-medium">
                <dt className="text-[#181715]">Estimated Total</dt>
                <dd className="text-[#181715] tabular-nums">{formatPKR(total)}</dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={waOrderText}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex h-12 items-center justify-center bg-[#181715] px-6 text-sm font-medium text-[#FAF9F6] hover:bg-[#33302B]"
              >
                Send Inquiry via WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setPreviewSummary(false)}
                className="inline-flex h-12 items-center justify-center border border-[#181715] px-6 text-sm font-medium text-[#181715] hover:bg-[#181715] hover:text-[#FAF9F6] cursor-pointer"
              >
                Edit Details
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Customer & Delivery Fields */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="font-display text-2xl font-medium text-[#181715] mb-5">
                  Customer &amp; Delivery Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label htmlFor="fullName" className="block text-xs text-[#544F48] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="h-11 w-full border border-[#CEC6B9] bg-[#FAF9F6] px-3.5 text-sm focus:border-[#181715] focus:outline-none"
                    />
                    {errors.fullName && <p className="mt-1 text-xs text-[#8A3B2B]">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs text-[#544F48] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="0300 1234567"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="h-11 w-full border border-[#CEC6B9] bg-[#FAF9F6] px-3.5 text-sm focus:border-[#181715] focus:outline-none"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-[#8A3B2B]">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs text-[#544F48] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="h-11 w-full border border-[#CEC6B9] bg-[#FAF9F6] px-3.5 text-sm focus:border-[#181715] focus:outline-none"
                    />
                    {errors.email && <p className="mt-1 text-xs text-[#8A3B2B]">{errors.email}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="address" className="block text-xs text-[#544F48] mb-1.5">
                      Complete Delivery Address *
                    </label>
                    <input
                      id="address"
                      type="text"
                      placeholder="House / Apartment, Street, Sector / Block"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      className="h-11 w-full border border-[#CEC6B9] bg-[#FAF9F6] px-3.5 text-sm focus:border-[#181715] focus:outline-none"
                    />
                    {errors.address && <p className="mt-1 text-xs text-[#8A3B2B]">{errors.address}</p>}
                  </div>

                  <div>
                    <label htmlFor="city" className="block text-xs text-[#544F48] mb-1.5">
                      City
                    </label>
                    <select
                      id="city"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className="h-11 w-full border border-[#CEC6B9] bg-[#FAF9F6] px-3 text-sm focus:border-[#181715] focus:outline-none"
                    >
                      {SITE_CONFIG.cities.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="province" className="block text-xs text-[#544F48] mb-1.5">
                      Province
                    </label>
                    <select
                      id="province"
                      value={form.province}
                      onChange={(e) => setForm({ ...form, province: e.target.value })}
                      className="h-11 w-full border border-[#CEC6B9] bg-[#FAF9F6] px-3 text-sm focus:border-[#181715] focus:outline-none"
                    >
                      {SITE_CONFIG.provinces.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="notes" className="block text-xs text-[#544F48] mb-1.5">
                      Order / Gift Notes (Optional)
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="Delivery instructions or optional gift card note..."
                      className="w-full border border-[#CEC6B9] bg-[#FAF9F6] p-3.5 text-sm focus:border-[#181715] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method UI */}
              <div className="border-t border-[#E4DFD6] pt-8">
                <h2 className="font-display text-2xl font-medium text-[#181715] mb-2">
                  Payment Method Selection
                </h2>
                <p className="text-xs text-[#706A61] mb-5">
                  Prepared for the Pakistan market. Live gateway integration is required before accepting online payments.
                </p>
                <div className="space-y-3">
                  {PAYMENT_OPTIONS.map((opt) => (
                    <label
                      key={opt.id}
                      className={`flex items-start gap-3 border p-4 cursor-pointer transition-colors ${
                        form.paymentMethod === opt.id
                          ? 'border-[#181715] bg-[#F2EFEA]'
                          : 'border-[#E4DFD6] bg-[#FAF9F6] hover:border-[#CEC6B9]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={form.paymentMethod === opt.id}
                        onChange={() => setForm({ ...form, paymentMethod: opt.id })}
                        className="mt-1 h-4 w-4 accent-[#181715]"
                      />
                      <div className="flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="text-sm font-medium text-[#181715]">{opt.label}</span>
                          <span className="text-[11px] text-[#7D6344]">{opt.status}</span>
                        </div>
                        <p className="mt-1 text-xs text-[#544F48]">{opt.detail}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary Right */}
            <aside className="lg:col-span-5">
              <div className="border border-[#E4DFD6] bg-[#F2EFEA] p-6 md:p-7 lg:sticky lg:top-24">
                <h2 className="font-display text-2xl font-medium text-[#181715]">
                  Order Summary
                </h2>
                <ul className="mt-5 divide-y divide-[#DCD6CA]">
                  {cart.map((item) => (
                    <li key={item.key} className="flex items-center gap-3.5 py-3.5">
                      <div className="h-16 w-14 shrink-0 overflow-hidden bg-[#EFECE6]">
                        <StoreImage image={item.image} alt={item.name} className="h-full w-full" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[#181715] truncate">{item.name}</p>
                        <p className="text-xs text-[#706A61]">
                          Qty {item.quantity}{item.variant ? ` · ${item.variant}` : ''}
                        </p>
                      </div>
                      <span className="text-sm tabular-nums text-[#181715]">
                        {formatPKR(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <dl className="mt-4 space-y-2.5 border-t border-[#DCD6CA] pt-4 text-sm">
                  <div className="flex justify-between text-[#544F48]">
                    <dt>Subtotal</dt>
                    <dd className="tabular-nums text-[#181715]">{formatPKR(subtotal)}</dd>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#7D6344]">
                      <dt>Discount ({promoCode})</dt>
                      <dd className="tabular-nums">- {formatPKR(discountAmount)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between text-[#544F48]">
                    <dt>Standard Delivery</dt>
                    <dd className="tabular-nums text-[#181715]">
                      {shippingFee === 0 ? 'Complimentary' : formatPKR(shippingFee)}
                    </dd>
                  </div>
                  <div className="flex justify-between border-t border-[#DCD6CA] pt-3 text-base font-medium text-[#181715]">
                    <dt>Total</dt>
                    <dd className="tabular-nums">{formatPKR(total)}</dd>
                  </div>
                </dl>

                <button
                  type="submit"
                  className="mt-6 h-12 w-full bg-[#181715] text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#33302B] cursor-pointer"
                >
                  Review Order Preview
                </button>
                <p className="mt-3 text-center text-[11px] text-[#706A61]">
                  No real payment is processed on this preview storefront.
                </p>
              </div>
            </aside>
          </form>
        )}
      </section>
    </div>
  );
}
