import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ChevronDown,
  Gift,
  Heart,
  Maximize2,
  Minus,
  Plus,
  Truck,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  PRODUCTS,
  getProductById,
  getProductBySlug,
} from '../data/products';
import { SITE_CONFIG } from '../data/siteConfig';
import { useStore } from '../context/StoreContext';
import {
  buildWhatsAppUrl,
  calculateDiscountPercent,
  cn,
  formatPKR,
} from '../utils/format';
import { StoreImage } from '../components/common/StoreImage';
import { ProductCard } from '../components/products/ProductCard';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
    recordRecentlyViewed,
    recentlyViewed,
  } = useStore();

  const product = slug ? getProductBySlug(slug) : undefined;
  const [selectedImgIdx, setSelectedImgIdx] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>('details');

  useEffect(() => {
    if (product) {
      setSelectedImgIdx(0);
      setSelectedVariant(product.variants?.[0]);
      setQuantity(1);
      recordRecentlyViewed(product.id);
    }
  }, [product, recordRecentlyViewed]);

  if (!product) {
    return (
      <section className="mx-auto max-w-[960px] px-5 py-24 text-center">
        <h1 className="font-display text-4xl text-[#181715]">Product not found</h1>
        <p className="mt-3 text-sm text-[#544F48]">
          The requested item may have moved or is no longer available in this catalog.
        </p>
        <Link
          to="/shop"
          className="mt-7 inline-flex h-12 items-center justify-center bg-[#181715] px-8 text-sm font-medium text-[#FAF9F6]"
        >
          Return to Shop
        </Link>
      </section>
    );
  }

  const saved = isWishlisted(product.id);
  const discount = calculateDiscountPercent(product.price, product.originalPrice);
  const currentImage = product.images[selectedImgIdx] ?? product.images[0];

  const handleAddToCart = (openDrawer = true) => {
    addToCart(
      {
        id: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.images[0],
        categoryLabel: product.categoryLabel,
        variant: selectedVariant,
      },
      quantity,
      openDrawer
    );
  };

  const handleBuyNow = () => {
    handleAddToCart(false);
    navigate('/checkout');
  };

  const pairedProducts = (product.bundleWith ?? [])
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const recentProducts = recentlyViewed
    .filter((id) => id !== product.id)
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 4);

  const waProductUrl = buildWhatsAppUrl(
    `Hello, I would like to inquire about "${product.name}" (SKU: ${product.sku}, ${formatPKR(product.price)}).`
  );

  const accordions = [
    {
      id: 'details',
      title: 'Product Details & Care',
      content: (
        <div className="space-y-3 text-sm leading-relaxed text-[#544F48]">
          <p>{product.description}</p>
          <p>
            <strong className="font-medium text-[#181715]">Care guidance:</strong>{' '}
            {product.careInstructions}
          </p>
        </div>
      ),
    },
    {
      id: 'specs',
      title: 'Specifications & Material Notes',
      content: (
        <div className="space-y-3">
          <dl className="divide-y divide-[#E4DFD6] text-sm">
            {product.specifications.map((spec) => (
              <div key={spec.label} className="flex justify-between gap-4 py-2.5">
                <dt className="text-[#706A61]">{spec.label}</dt>
                <dd className="text-right text-[#181715] font-medium">{spec.value}</dd>
              </div>
            ))}
          </dl>
          <p className="text-xs text-[#706A61]">{product.materialNote}</p>
        </div>
      ),
    },
    {
      id: 'shipping',
      title: 'Delivery & Returns (Pakistan)',
      content: (
        <p className="text-sm leading-relaxed text-[#544F48]">
          Complimentary standard delivery across Pakistan on qualifying orders over{' '}
          {formatPKR(SITE_CONFIG.freeShippingThreshold)} (otherwise flat{' '}
          {formatPKR(SITE_CONFIG.standardShippingFee)}). Unused items in original packaging are eligible for exchange review under the store&apos;s Shipping &amp; Returns terms.
        </p>
      ),
    },
  ];

  return (
    <div className="bg-[#FAF9F6]">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 pt-6 pb-4">
        <nav aria-label="Breadcrumb" className="text-xs text-[#706A61]">
          <Link to="/" className="hover:text-[#181715]">Home</Link>
          <span className="mx-2">/</span>
          <Link to={`/collections/${product.category}`} className="hover:text-[#181715]">
            {product.categoryLabel}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#181715]">{product.name}</span>
        </nav>
      </div>

      {/* Main Product Section */}
      <section className="mx-auto max-w-[1440px] px-5 md:px-10 pb-16 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky Gallery Left */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="relative aspect-[4/5] sm:aspect-[4/4] w-full overflow-hidden bg-[#EFECE6]">
              <StoreImage
                image={currentImage}
                alt={product.name}
                className="h-full w-full"
                loading="eager"
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Expand image"
                className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center bg-[#FAF9F6]/90 text-[#181715] hover:bg-[#FAF9F6] cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            {product.images.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto no-scrollbar">
                {product.images.map((img, idx) => (
                  <button
                    key={`${product.id}-thumb-${idx}`}
                    type="button"
                    onClick={() => setSelectedImgIdx(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={cn(
                      'h-20 w-20 shrink-0 overflow-hidden border transition-colors cursor-pointer',
                      selectedImgIdx === idx
                        ? 'border-[#181715]'
                        : 'border-[#E4DFD6] hover:border-[#706A61]'
                    )}
                  >
                    <StoreImage image={img} alt={`${product.name} view ${idx + 1}`} className="h-full w-full" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Contiguous Purchase Module Right */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 text-xs text-[#706A61]">
              <span>{product.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>SKU {product.sku}</span>
              <span aria-hidden="true">·</span>
              <span>{product.inStock ? 'In Stock' : 'Out of Stock'}</span>
            </div>

            <h1 className="mt-3 font-display text-3xl md:text-[42px] font-medium leading-[1.1] text-[#181715]">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-baseline gap-3 tabular-nums">
              <span className="text-2xl font-medium text-[#181715]">
                {formatPKR(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="text-base text-[#706A61] line-through">
                    {formatPKR(product.originalPrice)}
                  </span>
                  {discount && (
                    <span className="text-xs font-medium text-[#7D6344]">
                      Save {discount}%
                    </span>
                  )}
                </>
              )}
            </div>

            <p className="mt-5 text-[15px] leading-relaxed text-[#544F48]">
              {product.shortDescription}
            </p>

            {/* Highlights */}
            <ul className="mt-5 space-y-1.5 text-sm text-[#544F48]">
              {product.highlights.map((h) => (
                <li key={h}>· {h}</li>
              ))}
            </ul>

            {/* Variants */}
            {product.variants && product.variants.length > 0 && (
              <div className="mt-7 pt-6 border-t border-[#E4DFD6]">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium tracking-[0.06em] text-[#181715]">
                    {product.variantLabel ?? 'OPTION'}:{' '}
                    <span className="font-normal text-[#544F48]">{selectedVariant}</span>
                  </span>
                  {product.hasSizeGuide && (
                    <span className="text-xs text-[#706A61]">
                      Tip: order one size above trouser waist
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    const active = selectedVariant === variant;
                    return (
                      <button
                        key={variant}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        className={cn(
                          'h-10 border px-4 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap',
                          active
                            ? 'border-[#181715] bg-[#181715] text-[#FAF9F6]'
                            : 'border-[#CEC6B9] bg-[#FAF9F6] text-[#181715] hover:border-[#181715]'
                        )}
                      >
                        {variant}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity & Primary Actions */}
            <div className="mt-7 space-y-3">
              <div className="flex items-stretch gap-3">
                <div className="inline-flex h-12 items-center border border-[#CEC6B9] bg-[#FAF9F6]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-full w-10 items-center justify-center text-[#544F48] hover:text-[#181715] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-sm font-medium tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-full w-10 items-center justify-center text-[#544F48] hover:text-[#181715] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleAddToCart(true)}
                  disabled={!product.inStock}
                  className="flex-1 h-12 bg-[#181715] text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#33302B] disabled:bg-[#706A61] cursor-pointer"
                >
                  {product.inStock ? 'Add to Bag' : 'Out of Stock'}
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id, product.name)}
                  aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
                  className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#CEC6B9] text-[#181715] hover:border-[#181715] cursor-pointer"
                >
                  <Heart
                    className={cn(
                      'w-4 h-4',
                      saved && 'fill-[#7D6344] text-[#7D6344]'
                    )}
                  />
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                disabled={!product.inStock}
                className="h-12 w-full border border-[#181715] bg-transparent text-sm font-medium text-[#181715] transition-colors hover:bg-[#181715] hover:text-[#FAF9F6] cursor-pointer"
              >
                Buy Now
              </button>

              <a
                href={waProductUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-full items-center justify-center gap-2 border border-[#E4DFD6] bg-[#F2EFEA] text-xs font-medium text-[#181715] transition-colors hover:border-[#181715]"
              >
                <span>Inquire on WhatsApp ({SITE_CONFIG.whatsappDisplay})</span>
              </a>
            </div>

            {/* Key Assurances */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-b border-[#E4DFD6] py-5 text-xs text-[#544F48]">
              <div className="flex items-start gap-2.5">
                <Truck className="w-4 h-4 shrink-0 text-[#7D6344]" />
                <span>Free delivery over {formatPKR(SITE_CONFIG.freeShippingThreshold)} across Pakistan</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Gift className="w-4 h-4 shrink-0 text-[#7D6344]" />
                <span>Neutral presentation packaging ready for gifting</span>
              </div>
            </div>

            {/* Accordions */}
            <div className="divide-y divide-[#E4DFD6] border-b border-[#E4DFD6]">
              {accordions.map((sec) => {
                const isOpen = openAccordion === sec.id;
                return (
                  <div key={sec.id}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? null : sec.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between py-4 text-left text-sm font-medium text-[#181715] cursor-pointer"
                    >
                      <span>{sec.title}</span>
                      <ChevronDown
                        className={cn(
                          'w-4 h-4 text-[#706A61] transition-transform',
                          isOpen && 'rotate-180'
                        )}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5">{sec.content}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Make It a Gift Set / Complete Your Look */}
            {pairedProducts.length > 0 && (
              <div className="mt-8 border border-[#E4DFD6] bg-[#F2EFEA] p-5">
                <p className="text-[11px] font-medium tracking-[0.08em] text-[#7D6344]">
                  COMPLETE YOUR LOOK · MAKE IT A GIFT SET
                </p>
                <div className="mt-4 space-y-3">
                  {pairedProducts.map((pair) => (
                    <div
                      key={pair.id}
                      className="flex items-center justify-between gap-3 border-t border-[#E4DFD6] pt-3 first:border-t-0 first:pt-0"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Link to={`/product/${pair.slug}`} className="h-14 w-14 shrink-0 overflow-hidden bg-[#EFECE6]">
                          <StoreImage image={pair.images[0]} alt={pair.name} className="h-full w-full" />
                        </Link>
                        <div className="min-w-0">
                          <Link
                            to={`/product/${pair.slug}`}
                            className="block text-sm font-medium text-[#181715] truncate hover:text-[#7D6344]"
                          >
                            {pair.name}
                          </Link>
                          <span className="text-xs text-[#544F48] tabular-nums">
                            {formatPKR(pair.price)}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          addToCart({
                            id: pair.id,
                            slug: pair.slug,
                            name: pair.name,
                            price: pair.price,
                            originalPrice: pair.originalPrice,
                            image: pair.images[0],
                            categoryLabel: pair.categoryLabel,
                            variant: pair.variants?.[0],
                          })
                        }
                        className="h-8 shrink-0 border border-[#181715] px-3 text-xs font-medium text-[#181715] hover:bg-[#181715] hover:text-[#FAF9F6] transition-colors cursor-pointer"
                      >
                        Add
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="border-t border-[#E4DFD6] bg-[#F2EFEA]">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-16 md:py-20">
          <h2 className="font-display text-3xl md:text-4xl font-medium text-[#181715] mb-10">
            Related Pieces
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Recently Viewed */}
      {recentProducts.length > 0 && (
        <section className="border-t border-[#E4DFD6] bg-[#FAF9F6]">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-16 md:py-20">
            <h2 className="font-display text-3xl font-medium text-[#181715] mb-10">
              Recently Viewed
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6">
              {recentProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#181715]/90 p-4 md:p-10"
            role="dialog"
            aria-modal="true"
            aria-label="Expanded product image"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close image preview"
              className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center bg-[#FAF9F6] text-[#181715] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-3xl aspect-[4/3] overflow-hidden bg-[#EFECE6]"
            >
              <StoreImage image={currentImage} alt={product.name} className="h-full w-full" />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
