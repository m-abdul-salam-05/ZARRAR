import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SITE_CONFIG } from '../data/siteConfig';
import { formatPKR } from '../utils/format';
import { StoreImage } from '../components/common/StoreImage';

export function CartPage() {
  const {
    cart,
    subtotal,
    discountAmount,
    shippingFee,
    total,
    promoCode,
    updateQuantity,
    removeFromCart,
    applyPromoCode,
    removePromoCode,
  } = useStore();

  const [codeInput, setCodeInput] = useState('');
  const [codeFeedback, setCodeFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const handleApplyPromo = (e: FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(codeInput);
    setCodeFeedback({ ok: res.ok, text: res.message });
    if (res.ok) setCodeInput('');
  };

  return (
    <div className="bg-[#FAF9F6]">
      <section className="border-b border-[#E4DFD6] bg-[#F2EFEA]">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-12">
          <h1 className="font-display text-4xl md:text-5xl font-medium text-[#181715]">
            Shopping Bag
          </h1>
          <p className="mt-2 text-sm text-[#544F48]">
            Review your selected items before proceeding to checkout.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 md:px-10 py-12 md:py-16">
        {cart.length === 0 ? (
          <div className="mx-auto max-w-md py-16 text-center">
            <ShoppingBag className="mx-auto w-9 h-9 stroke-[1.2] text-[#827B71]" />
            <h2 className="mt-4 font-display text-3xl text-[#181715]">Your bag is empty</h2>
            <p className="mt-2 text-sm text-[#544F48]">
              Explore our watches, wallets, eyewear, belts, and curated gift sets to add items.
            </p>
            <Link
              to="/shop"
              className="mt-7 inline-flex h-12 items-center justify-center bg-[#181715] px-8 text-sm font-medium text-[#FAF9F6] hover:bg-[#33302B]"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Items Table */}
            <div className="lg:col-span-8">
              <div className="divide-y divide-[#E4DFD6] border-t border-b border-[#E4DFD6]">
                {cart.map((item) => (
                  <div key={item.key} className="flex flex-col sm:flex-row gap-5 py-6">
                    <Link
                      to={item.isGiftSet ? '/collections/gift-sets' : `/product/${item.slug}`}
                      className="h-28 w-24 shrink-0 overflow-hidden bg-[#EFECE6]"
                    >
                      <StoreImage image={item.image} alt={item.name} className="h-full w-full" />
                    </Link>

                    <div className="flex flex-1 flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div>
                        <p className="text-[11px] tracking-[0.04em] text-[#706A61]">
                          {item.categoryLabel}
                        </p>
                        <Link
                          to={item.isGiftSet ? '/collections/gift-sets' : `/product/${item.slug}`}
                          className="mt-1 block text-base font-medium text-[#181715] hover:text-[#7D6344]"
                        >
                          {item.name}
                        </Link>
                        {item.variant && (
                          <p className="mt-1 text-xs text-[#544F48]">Option: {item.variant}</p>
                        )}
                        <p className="mt-1 text-sm text-[#544F48] tabular-nums">
                          {formatPKR(item.price)} each
                        </p>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-4">
                        <div className="inline-flex items-center border border-[#CEC6B9] bg-[#FAF9F6]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="flex h-9 w-9 items-center justify-center text-[#544F48] hover:text-[#181715] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-9 text-center text-sm font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="flex h-9 w-9 items-center justify-center text-[#544F48] hover:text-[#181715] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-4">
                          <span className="text-[15px] font-medium tabular-nums text-[#181715]">
                            {formatPKR(item.price * item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#827B71] hover:text-[#8A3B2B] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                to="/shop"
                className="mt-6 inline-block text-sm font-medium underline underline-offset-4 text-[#181715] hover:text-[#7D6344]"
              >
                Continue Shopping
              </Link>
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-4">
              <div className="border border-[#E4DFD6] bg-[#F2EFEA] p-6 md:p-7">
                <h2 className="font-display text-2xl font-medium text-[#181715]">
                  Order Summary
                </h2>

                <form onSubmit={handleApplyPromo} className="mt-5">
                  <label htmlFor="promo-code" className="block text-xs text-[#544F48] mb-2">
                    Discount Code (try <span className="font-medium text-[#181715]">WELCOME10</span>)
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="promo-code"
                      type="text"
                      value={codeInput}
                      onChange={(e) => setCodeInput(e.target.value)}
                      placeholder="Enter code"
                      className="h-10 flex-1 border border-[#CEC6B9] bg-[#FAF9F6] px-3 text-sm text-[#181715] focus:border-[#181715] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="h-10 border border-[#181715] px-4 text-xs font-medium text-[#181715] hover:bg-[#181715] hover:text-[#FAF9F6] cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                  {codeFeedback && (
                    <p
                      className={`mt-2 text-xs ${
                        codeFeedback.ok ? 'text-[#5F4A32]' : 'text-[#8A3B2B]'
                      }`}
                    >
                      {codeFeedback.text}
                    </p>
                  )}
                  {promoCode && (
                    <div className="mt-2 flex items-center justify-between text-xs text-[#181715]">
                      <span>Active code: <strong>{promoCode}</strong></span>
                      <button
                        type="button"
                        onClick={removePromoCode}
                        className="inline-flex items-center gap-1 text-[#706A61] hover:text-[#181715] cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                        <span>Remove</span>
                      </button>
                    </div>
                  )}
                </form>

                <dl className="mt-6 space-y-3 border-t border-[#DCD6CA] pt-5 text-sm">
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
                    <dt>Shipping Estimate</dt>
                    <dd className="tabular-nums text-[#181715]">
                      {shippingFee === 0 ? 'Complimentary' : formatPKR(shippingFee)}
                    </dd>
                  </div>
                  <div className="flex justify-between border-t border-[#DCD6CA] pt-3 text-base font-medium text-[#181715]">
                    <dt>Grand Total</dt>
                    <dd className="tabular-nums">{formatPKR(total)}</dd>
                  </div>
                </dl>

                <p className="mt-3 text-xs text-[#706A61]">
                  Complimentary delivery applies automatically over{' '}
                  {formatPKR(SITE_CONFIG.freeShippingThreshold)}.
                </p>

                <Link
                  to="/checkout"
                  className="mt-6 flex h-12 w-full items-center justify-center gap-2 bg-[#181715] text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#33302B]"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
