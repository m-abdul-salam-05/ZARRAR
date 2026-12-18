import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Headphones,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { motion } from 'framer-motion';
import {
  CATEGORIES,
  FAQS,
  GIFT_SETS,
  MATERIAL_THEMES,
  PRODUCTS,
  SAMPLE_TESTIMONIALS,
} from '../data/products';
import { MEDIA_ASSETS } from '../data/siteConfig';
import { ProductCard } from '../components/products/ProductCard';
import { GiftSetCard } from '../components/home/GiftSetCard';
import { FAQAccordion } from '../components/common/FAQAccordion';
import { NewsletterSection } from '../components/common/NewsletterSection';
import { StoreImage } from '../components/common/StoreImage';

const TRUST_BENEFITS = [
  {
    icon: Award,
    title: 'Curated Selection',
    detail: 'Chosen for proportion and restraint',
  },
  {
    icon: ShieldCheck,
    title: 'Payment Preparation',
    detail: 'COD, Bank Transfer, wallets ready',
  },
  {
    icon: Truck,
    title: 'Nationwide Delivery',
    detail: 'Free over PKR 15,000 across Pakistan',
  },
  {
    icon: Headphones,
    title: 'Personal Support',
    detail: 'Direct assistance on WhatsApp',
  },
];

const CRAFTSMANSHIP_PILLARS = [
  {
    num: '01',
    title: 'Material Selection',
    text: 'Focus on cohesive tones, restrained hardware, and supple textures that sit naturally together across formal and everyday dress.',
  },
  {
    num: '02',
    title: 'Practical Functionality',
    text: 'Every silhouette is reviewed for daily utility—slim front-pocket cardholders, reversible belts, and uncluttered dials built for real schedules.',
  },
  {
    num: '03',
    title: 'Refined Finishing',
    text: 'Brushed steel surfaces, matte buckles, and clean tonal stitching minimize visual glare while lending quiet sophistication.',
  },
  {
    num: '04',
    title: 'Thoughtful Presentation',
    text: 'Gift boxes are organized with molded compartments and neutral sleeves so every parcel arrives ready to present.',
  },
];

export function HomePage() {
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 8);
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);
  const signatureGiftSet = GIFT_SETS[4]; // Complete Gentleman Gift Box
  const secondaryGiftSets = GIFT_SETS.slice(0, 4);

  return (
    <div>
      {/* SECTION 01: HERO */}
      <section className="bg-[#FAF9F6] border-b border-[#E4DFD6]">
        <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center px-5 md:px-10 lg:px-14 py-14 md:py-20 lg:py-24 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-[11px] font-medium tracking-[0.1em] text-[#7D6344]">
                MEN&apos;S ACCESSORIES · PAKISTAN
              </p>
              <h1 className="mt-4 font-display text-[42px] sm:text-5xl lg:text-[58px] font-medium leading-[1.06] tracking-[-0.02em] text-[#181715]">
                Refined Essentials. Timeless Character.
              </h1>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#544F48]">
                Discover thoughtfully selected men&apos;s accessories designed for everyday distinction, lasting utility, and effortless style.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  to="/shop"
                  className="inline-flex h-12 items-center justify-center gap-2 bg-[#181715] px-8 text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#33302B] whitespace-nowrap"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/collections/gift-sets"
                  className="inline-flex h-12 items-center justify-center border border-[#181715] bg-transparent px-8 text-sm font-medium text-[#181715] transition-colors hover:bg-[#181715] hover:text-[#FAF9F6] whitespace-nowrap"
                >
                  Discover Gift Sets
                </Link>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-7 relative min-h-[300px] sm:min-h-[420px] lg:min-h-[600px] order-1 lg:order-2 bg-[#EFECE6]">
            <StoreImage
              image={{ src: MEDIA_ASSETS.hero, objectPosition: '50% 52%' }}
              alt="Minimalist men's steel wristwatch, espresso leather bi-fold wallet, and dark tortoise sunglasses arranged on travertine stone"
              className="w-full h-full"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* SECTION 02: TRUST & BENEFITS STRIP */}
      <section className="border-b border-[#E4DFD6] bg-[#F2EFEA]">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {TRUST_BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <Icon className="w-5 h-5 mt-0.5 shrink-0 stroke-[1.4] text-[#7D6344]" />
                  <div>
                    <p className="text-[14px] font-medium text-[#181715]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#544F48]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 03: SHOP BY CATEGORY */}
      <section className="mx-auto max-w-[1440px] px-5 md:px-10 py-16 md:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-12">
          <div>
            <h2 className="font-display text-3xl md:text-[42px] font-medium tracking-[-0.015em] text-[#181715]">
              Explore the Collection
            </h2>
            <p className="mt-2 text-[15px] text-[#544F48]">
              Essential accessories for the modern gentleman.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#181715] underline underline-offset-4 decoration-[#CEC6B9] hover:decoration-[#181715] whitespace-nowrap"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              to={`/collections/${category.slug}`}
              className="group flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFECE6]">
                <StoreImage
                  image={category.image}
                  alt={category.name}
                  className="h-full w-full"
                  hoverZoom
                />
              </div>
              <div className="pt-4 flex flex-col flex-1">
                <h3 className="text-[16px] font-medium text-[#181715] group-hover:text-[#7D6344] transition-colors">
                  {category.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#544F48]">
                  {category.description}
                </p>
                <span className="mt-auto pt-3 inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-[#181715]">
                  <span>Explore Category</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 04: BEST SELLERS */}
      <section className="border-t border-[#E4DFD6] bg-[#FAF9F6]">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-16 md:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-12">
            <div>
              <h2 className="font-display text-3xl md:text-[42px] font-medium tracking-[-0.015em] text-[#181715]">
                Most Wanted
              </h2>
              <p className="mt-2 text-[15px] text-[#544F48]">
                Customer favorites, selected for everyday sophistication.
              </p>
            </div>
            <Link
              to="/collections/best-sellers"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#181715] underline underline-offset-4 decoration-[#CEC6B9] hover:decoration-[#181715] whitespace-nowrap"
            >
              <span>View Best Sellers</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-12">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05: PREMIUM GIFT SETS */}
      <section className="border-t border-[#E4DFD6] bg-[#F2EFEA]">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-16 md:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-12">
            <div>
              <h2 className="font-display text-3xl md:text-[42px] font-medium tracking-[-0.015em] text-[#181715]">
                The Art of Gifting
              </h2>
              <p className="mt-2 text-[15px] text-[#544F48]">
                Thoughtfully paired essentials, ready to make an impression.
              </p>
            </div>
            <Link
              to="/collections/gift-sets"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#181715] underline underline-offset-4 decoration-[#CEC6B9] hover:decoration-[#181715] whitespace-nowrap"
            >
              <span>Explore All Gift Sets</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <GiftSetCard giftSet={signatureGiftSet} featured />

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {secondaryGiftSets.map((set) => (
              <GiftSetCard key={set.id} giftSet={set} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06: SHOP BY MATERIAL */}
      <section className="border-t border-[#E4DFD6] bg-[#FAF9F6]">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-16 md:py-24">
          <div className="max-w-xl mb-10 md:mb-12">
            <h2 className="font-display text-3xl md:text-[42px] font-medium tracking-[-0.015em] text-[#181715]">
              Defined by Materials
            </h2>
            <p className="mt-2 text-[15px] text-[#544F48]">
              Collection themes organized around tactile finishes. Individual product specifications remain clearly marked and editable inside each listing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MATERIAL_THEMES.map((mat) => (
              <Link
                key={mat.id}
                to={`/shop?material=${encodeURIComponent(mat.name)}`}
                className="group flex flex-col border-b border-[#E4DFD6] pb-5"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFECE6]">
                  <StoreImage
                    image={mat.image}
                    alt={mat.name}
                    className="h-full w-full"
                    hoverZoom
                  />
                </div>
                <h3 className="mt-4 font-display text-2xl font-medium text-[#181715] group-hover:text-[#7D6344] transition-colors">
                  {mat.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#7D6344]">
                  {mat.tagline}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#544F48]">
                  {mat.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07: EDITORIAL BRAND STORY */}
      <section className="border-t border-[#E4DFD6] bg-[#181715] text-[#FAF9F6]">
        <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 min-h-[280px] lg:min-h-[480px]">
            <StoreImage
              image={{ src: MEDIA_ASSETS.giftSet, objectPosition: '50% 50%' }}
              alt="Curated luxury men's accessories arranged inside a dark linen gift chest"
              className="h-full w-full"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center px-6 md:px-12 lg:px-16 py-14 md:py-20">
            <p className="text-[11px] font-medium tracking-[0.1em] text-[#CEC6B9]">
              THE ZARRAR STANDARD
            </p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[46px] font-medium leading-[1.1] tracking-[-0.015em] text-[#FAF9F6]">
              Designed for the Details That Matter.
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#D7D1C7]">
              From everyday essentials to considered gifts, discover accessories that bring together practical design, timeless appeal, and thoughtful presentation. Every piece is selected to complement a composed wardrobe rather than compete for attention.
            </p>
            <div className="mt-8">
              <Link
                to="/about"
                className="inline-flex h-12 items-center justify-center gap-2 border border-[#FAF9F6] px-8 text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#FAF9F6] hover:text-[#181715]"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08: NEW ARRIVALS */}
      <section className="mx-auto max-w-[1440px] px-5 md:px-10 py-16 md:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-12">
          <div>
            <h2 className="font-display text-3xl md:text-[42px] font-medium tracking-[-0.015em] text-[#181715]">
              New Arrivals
            </h2>
            <p className="mt-2 text-[15px] text-[#544F48]">
              Recently introduced additions across watches, wallets, eyewear, and belts.
            </p>
          </div>
          <Link
            to="/collections/new-arrivals"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#181715] underline underline-offset-4 decoration-[#CEC6B9] hover:decoration-[#181715] whitespace-nowrap"
          >
            <span>View All New Arrivals</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* SECTION 09: OUR CRAFTSMANSHIP */}
      <section className="border-t border-[#E4DFD6] bg-[#F2EFEA]">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-medium tracking-[0.08em] text-[#7D6344]">
                OUR APPROACH
              </p>
              <h2 className="mt-2 font-display text-3xl md:text-[42px] font-medium tracking-[-0.015em] text-[#181715]">
                Quality Is in the Details.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#544F48]">
                Rather than chasing short-lived trends, our selection focuses on how objects feel in the hand, how cleanly they pair with daily tailoring, and how thoughtfully they arrive when gifted.
              </p>

              <div className="mt-8 space-y-6">
                {CRAFTSMANSHIP_PILLARS.map((pillar) => (
                  <div key={pillar.num} className="border-t border-[#DCD6CA] pt-4">
                    <h3 className="text-[15px] font-medium text-[#181715]">
                      {pillar.num}. {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#544F48]">
                      {pillar.text}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                to="/craftsmanship"
                className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-[#181715] underline underline-offset-4 hover:text-[#7D6344]"
              >
                <span>Read About Our Craftsmanship</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              <div className="aspect-[4/5] overflow-hidden bg-[#EFECE6]">
                <StoreImage
                  image={{ src: MEDIA_ASSETS.belts, objectPosition: '46% 56%' }}
                  alt="Reversible leather dress belt beside brushed steel cufflinks and tie clip"
                  className="h-full w-full"
                />
              </div>
              <div className="aspect-[4/5] overflow-hidden bg-[#EFECE6] mt-8">
                <StoreImage
                  image={{ src: MEDIA_ASSETS.wallets, objectPosition: '42% 48%' }}
                  alt="Close-up stitching detail on leather bi-fold wallet and slim cardholder"
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: SAMPLE TESTIMONIALS */}
      <section className="border-t border-[#E4DFD6] bg-[#FAF9F6]">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-16 md:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-10 md:mb-12">
            <div>
              <h2 className="font-display text-3xl md:text-[42px] font-medium tracking-[-0.015em] text-[#181715]">
                Words From Our Customers
              </h2>
              <p className="mt-2 text-sm text-[#544F48]">
                Illustrative sample feedback shown for storefront preview. Replace with verified reviews at launch.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SAMPLE_TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col border border-[#E4DFD6] bg-[#FAF9F6] p-7"
              >
                <p className="text-[15px] leading-relaxed text-[#181715]">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-auto pt-6 border-t border-[#E4DFD6] flex items-end justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#181715]">{item.name}</p>
                    <p className="text-xs text-[#706A61]">
                      {item.city} · {item.productPurchased}
                    </p>
                  </div>
                  <span className="text-[11px] text-[#7D6344] shrink-0">
                    {item.note}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: FAQ */}
      <section className="border-t border-[#E4DFD6] bg-[#FAF9F6]">
        <div className="mx-auto max-w-[960px] px-5 md:px-10 py-16 md:py-24">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-[42px] font-medium tracking-[-0.015em] text-[#181715]">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-[15px] text-[#544F48]">
              Clear answers on ordering, delivery across Pakistan, gift sets, and customer support.
            </p>
          </div>
          <FAQAccordion items={FAQS} />
        </div>
      </section>

      {/* SECTION 12: NEWSLETTER */}
      <NewsletterSection />
    </div>
  );
}
