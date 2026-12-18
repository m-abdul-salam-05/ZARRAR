import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '../../context/StoreContext';
import { SITE_CONFIG } from '../../data/siteConfig';
import { formatPKR } from '../../utils/format';
import { StoreImage } from '../common/StoreImage';

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    discountAmount,
    shippingFee,
    promoCode,
  } = useStore();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCartOpen) setCartOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isCartOpen, setCartOpen]);

  const effectiveSubtotal = Math.max(0, subtotal - discountAmount);
  const remainingForFree = Math.max(0, SITE_CONFIG.freeShippingThreshold - effectiveSubtotal);
  const progress = Math.min(
    100,
    Math.round((effectiveSubtotal / SITE_CONFIG.freeShippingThreshold) * 100)
  );

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="absolute inset-0 bg-[#181715]/40"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex h-full w-full max-w-[440px] flex-col bg-[#FAF9F6] shadow-2xl"
          >
            {/* Header */}
            <div className="flex h-16 items-center justify-between border-b border-[#E4DFD6] px-6">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4 stroke-[1.6]" />
                <h2 className="text-[15px] font-medium text-[#181715]">
                  Your Bag ({cart.reduce((s, i) => s + i.quantity, 0)})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close shopping bag"
                className="flex h-9 w-9 items-center justify-center text-[#544F48] hover:text-[#181715] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Delivery Progress */}
            {cart.length > 0 && (
              <div className="border-b border-[#E4DFD6] bg-[#F2EFEA] px-6 py-3.5">
                <p className="text-xs text-[#544F48] tabular-nums">
                  {remainingForFree === 0
                    ? 'Your order qualifies for complimentary standard delivery.'
                    : `Add ${formatPKR(remainingForFree)} more for complimentary nationwide delivery.`}
                </p>
                <div className="mt-2 h-1 w-full bg-[#DFD9CE]">
                  <div
                    className="h-full bg-[#7D6344] transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="w-8 h-8 stroke-[1.2] text-[#827B71]" />
                  <p className="mt-4 font-display text-2xl text-[#181715]">Your bag is empty</p>
                  <p className="mt-2 max-w-xs text-sm text-[#544F48]">
                    Explore curated watches, wallets, eyewear, belts, and gift sets to begin.
                  </p>
                  <Link
                    to="/shop"
                    onClick={() => setCartOpen(false)}
                    className="mt-6 inline-flex h-11 items-center justify-center bg-[#181715] px-7 text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#33302B]"
                  >
                    Explore Collection
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#E4DFD6]">
                  {cart.map((item) => (
                    <li key={item.key} className="flex gap-4 py-4 first:pt-0">
                      <Link
                        to={item.isGiftSet ? '/collections/gift-sets' : `/product/${item.slug}`}
                        onClick={() => setCartOpen(false)}
                        className="h-24 w-20 shrink-0 overflow-hidden bg-[#EFECE6]"
                      >
                        <StoreImage image={item.image} alt={item.name} className="h-full w-full" />
                      </Link>
                      <div className="flex flex-1 flex-col min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={item.isGiftSet ? '/collections/gift-sets' : `/product/${item.slug}`}
                            onClick={() => setCartOpen(false)}
                            className="text-sm font-medium text-[#181715] leading-snug hover:text-[#7D6344]"
                          >
                            {item.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#827B71] hover:text-[#8A3B2B] p-0.5 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <p className="mt-0.5 text-xs text-[#706A61]">
                          {item.variant ? item.variant : item.categoryLabel}
                        </p>

                        <div className="mt-auto flex items-center justify-between pt-3">
                          <div className="inline-flex items-center border border-[#CEC6B9] bg-[#FAF9F6]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="flex h-7 w-7 items-center justify-center text-[#544F48] hover:text-[#181715] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-medium tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity + 1)}
                              aria-label="Increase quantity"
                              className="flex h-7 w-7 items-center justify-center text-[#544F48] hover:text-[#181715] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="text-sm font-medium tabular-nums text-[#181715]">
                            {formatPKR(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-[#E4DFD6] bg-[#FAF9F6] px-6 py-5">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#544F48]">
                    <span>Subtotal</span>
                    <span className="tabular-nums text-[#181715]">{formatPKR(subtotal)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#7D6344]">
                      <span>Offer ({promoCode})</span>
                      <span className="tabular-nums">- {formatPKR(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#544F48]">
                    <span>Estimated Delivery</span>
                    <span className="tabular-nums text-[#181715]">
                      {shippingFee === 0 ? 'Complimentary' : formatPKR(shippingFee)}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-2.5">
                  <Link
                    to="/checkout"
                    onClick={() => setCartOpen(false)}
                    className="flex h-12 items-center justify-center bg-[#181715] text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#33302B]"
                  >
                    Proceed to Checkout
                  </Link>
                  <div className="flex items-center justify-between pt-1 text-xs">
                    <Link
                      to="/cart"
                      onClick={() => setCartOpen(false)}
                      className="underline underline-offset-4 text-[#181715] hover:text-[#7D6344]"
                    >
                      View Full Bag
                    </Link>
                    <button
                      type="button"
                      onClick={() => setCartOpen(false)}
                      className="text-[#544F48] hover:text-[#181715] cursor-pointer"
                    >
                      Continue Shopping
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
