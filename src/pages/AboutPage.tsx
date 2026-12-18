import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/siteConfig';
import { StoreImage } from '../components/common/StoreImage';
import { NewsletterSection } from '../components/common/NewsletterSection';

const PRINCIPLES = [
  {
    title: 'Timeless Proportion',
    body: 'Accessories should reinforce personal style quietly rather than announce themselves. We favor balanced dimensions, clean edges, and restrained metallic finishes.',
  },
  {
    title: 'Everyday Utility',
    body: 'Every wallet, watch, belt, and eyewear case is chosen for practical daily schedules—smart front-pocket carries, reversible straps, and uncluttered dials.',
  },
  {
    title: 'Considered Gifting',
    body: 'Whether purchasing for a husband, father, brother, or colleague, neutral keepsake packaging turns practical objects into memorable gestures.',
  },
  {
    title: 'Transparent Care',
    body: 'Product details, sizing notes, and editable material specifications are kept clear so customers in Pakistan can shop with straightforward confidence.',
  },
];

export function AboutPage() {
  return (
    <div className="bg-[#FAF9F6]">
      <section className="border-b border-[#E4DFD6] bg-[#F2EFEA]">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-14 md:py-20">
          <p className="text-[11px] font-medium tracking-[0.1em] text-[#7D6344]">
            ABOUT ZARRAR
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl sm:text-5xl lg:text-[56px] font-medium leading-[1.08] text-[#181715]">
            More Than Accessories. A Standard of Everyday Style.
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#544F48]">
            ZARRAR is a modern men&apos;s accessories concept tailored for professionals, executives, entrepreneurs, and thoughtful gift-givers across Pakistan. Note: founding milestones and specific company records are left intentionally editable for the client to finalize prior to launch.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 md:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 aspect-[16/10] overflow-hidden bg-[#EFECE6]">
            <StoreImage
              image={{ src: MEDIA_ASSETS.hero, objectPosition: '50% 50%' }}
              alt="Men's dress watch, leather wallet, and dark tortoise sunglasses"
              className="h-full w-full"
            />
          </div>
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl md:text-4xl font-medium text-[#181715]">
              Our Philosophy
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#544F48]">
              Good accessories do not require loud logos or exaggerated color palettes. They simply resolve the details of how a man dresses and carries what matters—moving comfortably from morning boardrooms to evening dinners and weekend travel.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#544F48]">
              By centering our catalog around four cohesive families—watches and organizers, wallets and cardholders, sunglasses and eyewear, and belts with formal accents—every item pairs cleanly across the collection.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="inline-flex h-11 items-center gap-2 bg-[#181715] px-7 text-sm font-medium text-[#FAF9F6] hover:bg-[#33302B]"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/craftsmanship"
                className="inline-flex h-11 items-center border border-[#181715] px-7 text-sm font-medium text-[#181715] hover:bg-[#181715] hover:text-[#FAF9F6]"
              >
                Our Craftsmanship
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E4DFD6] bg-[#F2EFEA]">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-16 md:py-24">
          <h2 className="font-display text-3xl md:text-4xl font-medium text-[#181715] mb-10">
            What Guides Our Selection
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRINCIPLES.map((item, idx) => (
              <div key={item.title} className="border-t border-[#CEC6B9] pt-5">
                <p className="text-xs font-medium text-[#7D6344] tabular-nums">
                  0{idx + 1}
                </p>
                <h3 className="mt-2 text-base font-medium text-[#181715]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#544F48]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
}
