import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/siteConfig';
import { StoreImage } from '../components/common/StoreImage';
import { NewsletterSection } from '../components/common/NewsletterSection';

const STEPS = [
  {
    num: '01',
    title: 'Thoughtful Material Selection',
    description:
      'Collections are organized around cohesive tonal themes—rich espresso and saddle finishes, brushed stainless steel tones, walnut-inspired organizers, and balanced acetate eyewear silhouettes.',
    image: { src: MEDIA_ASSETS.wallets, objectPosition: '50% 50%' },
  },
  {
    num: '02',
    title: 'Practical Design & Function',
    description:
      'Every product format addresses a real daily habit: low-profile bi-fold wallets that sit flat, slim pop-up cardholders, reversible belts for travel efficiency, and structured cases for eyewear and watches.',
    image: { src: MEDIA_ASSETS.belts, objectPosition: '48% 52%' },
  },
  {
    num: '03',
    title: 'Refined Finishing',
    description:
      'Clean perimeter stitching, satin-brushed clasps, and calm matte hardware ensure pieces catch natural light softly without feeling loud or fragile.',
    image: { src: MEDIA_ASSETS.eyewear, objectPosition: '50% 50%' },
  },
  {
    num: '04',
    title: 'Inspection & Presentation',
    description:
      'Before live fulfillment dispatch, orders are reviewed for visual finish, alignment, and protective compartment packing so gift boxes arrive ready to hand over.',
    image: { src: MEDIA_ASSETS.giftSet, objectPosition: '50% 50%' },
  },
];

export function CraftsmanshipPage() {
  return (
    <div className="bg-[#FAF9F6]">
      <section className="border-b border-[#E4DFD6] bg-[#F2EFEA]">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-14 md:py-20">
          <p className="text-[11px] font-medium tracking-[0.1em] text-[#7D6344]">
            OUR CRAFTSMANSHIP
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl sm:text-5xl lg:text-[56px] font-medium leading-[1.08] text-[#181715]">
            Quality Is in the Details.
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#544F48]">
            An editorial overview of how our storefront evaluates materials, everyday utility, visual finishing, and presentation packaging. Specific supplier certifications or technical ratings should be confirmed before publishing final product labels.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 md:px-10 py-16 md:py-24 space-y-20">
        {STEPS.map((step, index) => (
          <div
            key={step.num}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
          >
            <div
              className={`lg:col-span-6 aspect-[4/3] overflow-hidden bg-[#EFECE6] ${
                index % 2 === 1 ? 'lg:order-2' : ''
              }`}
            >
              <StoreImage image={step.image} alt={step.title} className="h-full w-full" />
            </div>
            <div className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
              <p className="text-xs font-medium tracking-[0.08em] text-[#7D6344] tabular-nums">
                {step.num}
              </p>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-medium text-[#181715]">
                {step.title}
              </h2>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#544F48]">
                {step.description}
              </p>
            </div>
          </div>
        ))}

        <div className="border-t border-[#E4DFD6] pt-12 text-center">
          <Link
            to="/collections/gift-sets"
            className="inline-flex h-12 items-center gap-2 bg-[#181715] px-8 text-sm font-medium text-[#FAF9F6] hover:bg-[#33302B]"
          >
            <span>Explore Curated Gift Sets</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
}
