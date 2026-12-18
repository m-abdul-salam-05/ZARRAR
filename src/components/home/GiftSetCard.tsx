import { Check, Gift } from 'lucide-react';
import type { GiftSet } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import { formatPKR } from '../../utils/format';
import { StoreImage } from '../common/StoreImage';

interface GiftSetCardProps {
  giftSet: GiftSet;
  featured?: boolean;
}

export function GiftSetCard({ giftSet, featured = false }: GiftSetCardProps) {
  const { addToCart } = useStore();
  const savings = Math.max(0, giftSet.originalPrice - giftSet.price);

  const handleAdd = () => {
    addToCart({
      id: giftSet.id,
      slug: giftSet.slug,
      name: giftSet.name,
      price: giftSet.price,
      originalPrice: giftSet.originalPrice,
      image: giftSet.image,
      categoryLabel: 'Curated Gift Set',
      variant: 'Gift Box Presentation',
      isGiftSet: true,
    });
  };

  if (featured) {
    return (
      <article className="grid grid-cols-1 lg:grid-cols-12 border border-[#E4DFD6] bg-[#FAF9F6] items-stretch">
        <div className="lg:col-span-7 min-h-[280px] lg:min-h-[420px]">
          <StoreImage
            image={giftSet.image}
            alt={giftSet.name}
            className="h-full w-full"
            hoverZoom
          />
        </div>
        <div className="lg:col-span-5 flex flex-col justify-center p-7 md:p-10 lg:p-12">
          <p className="text-[11px] font-medium tracking-[0.08em] text-[#7D6344]">
            SIGNATURE GIFT BOX
          </p>
          <h3 className="mt-2 font-display text-3xl md:text-4xl font-medium text-[#181715]">
            {giftSet.name}
          </h3>
          <p className="mt-2 text-sm text-[#544F48]">{giftSet.subtitle}</p>

          <ul className="mt-6 space-y-2 border-t border-b border-[#E4DFD6] py-5 text-sm text-[#544F48]">
            {giftSet.contents.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#7D6344]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="mt-4 text-xs leading-relaxed text-[#706A61]">
            {giftSet.packagingInfo}
          </p>

          <div className="mt-6 flex flex-wrap items-baseline gap-3 tabular-nums">
            <span className="text-xl font-medium text-[#181715]">
              {formatPKR(giftSet.price)}
            </span>
            <span className="text-sm text-[#706A61] line-through">
              {formatPKR(giftSet.originalPrice)}
            </span>
            {savings > 0 && (
              <span className="text-xs font-medium text-[#7D6344]">
                Save {formatPKR(savings)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="mt-6 inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 bg-[#181715] px-8 text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#33302B] cursor-pointer"
          >
            <Gift className="w-4 h-4 stroke-[1.6]" />
            <span>Add Gift Set to Bag</span>
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col border border-[#E4DFD6] bg-[#FAF9F6]">
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFECE6]">
        <StoreImage
          image={giftSet.image}
          alt={giftSet.name}
          className="h-full w-full"
          hoverZoom
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-[11px] font-medium tracking-[0.06em] text-[#706A61]">
            GIFT SET
          </p>
          {savings > 0 && (
            <span className="text-[11px] font-medium text-[#7D6344] tabular-nums">
              Save {formatPKR(savings)}
            </span>
          )}
        </div>

        <h3 className="mt-2 font-display text-2xl font-medium text-[#181715]">
          {giftSet.name}
        </h3>
        <p className="mt-1 text-xs text-[#544F48]">{giftSet.subtitle}</p>

        <ul className="mt-4 space-y-1.5 text-xs text-[#544F48]">
          {giftSet.contents.map((item) => (
            <li key={item}>· {item}</li>
          ))}
        </ul>

        <p className="mt-4 text-[11px] leading-relaxed text-[#706A61]">
          {giftSet.packagingInfo}
        </p>

        <div className="mt-auto pt-5 flex items-baseline gap-2 tabular-nums">
          <span className="text-[15px] font-medium text-[#181715]">
            {formatPKR(giftSet.price)}
          </span>
          <span className="text-xs text-[#706A61] line-through">
            {formatPKR(giftSet.originalPrice)}
          </span>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="mt-4 flex h-11 w-full items-center justify-center gap-2 border border-[#181715] bg-transparent text-xs font-medium tracking-wide text-[#181715] transition-colors hover:bg-[#181715] hover:text-[#FAF9F6] cursor-pointer"
        >
          <span>Add Gift Set to Bag</span>
        </button>
      </div>
    </article>
  );
}
