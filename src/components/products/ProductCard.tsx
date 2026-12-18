import { Link } from 'react-router-dom';
import { Heart, Plus } from 'lucide-react';
import type { Product } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import { calculateDiscountPercent, cn, formatPKR } from '../../utils/format';
import { StoreImage } from '../common/StoreImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const saved = isWishlisted(product.id);
  const discount = calculateDiscountPercent(product.price, product.originalPrice);

  const handleQuickAdd = () => {
    addToCart({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.images[0],
      categoryLabel: product.categoryLabel,
      variant: product.variants?.[0],
    });
  };

  return (
    <article className="group flex flex-col h-full">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFECE6]">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <StoreImage
            image={product.images[0]}
            alt={product.name}
            className="w-full h-full"
            hoverZoom
          />
        </Link>

        {/* Quiet top-left text label (max 1 label, no pill spam) */}
        {discount ? (
          <span className="pointer-events-none absolute top-3 left-3 bg-[#FAF9F6]/92 px-2 py-1 text-[11px] font-medium tracking-wide text-[#181715]">
            Save {discount}%
          </span>
        ) : product.isNewArrival ? (
          <span className="pointer-events-none absolute top-3 left-3 bg-[#FAF9F6]/92 px-2 py-1 text-[11px] font-medium tracking-wide text-[#181715]">
            New Arrival
          </span>
        ) : null}

        {/* Wishlist toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id, product.name)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center bg-[#FAF9F6]/92 text-[#181715] transition-colors hover:bg-[#FAF9F6] cursor-pointer"
        >
          <Heart
            className={cn(
              'w-4 h-4 stroke-[1.6]',
              saved ? 'fill-[#7D6344] text-[#7D6344]' : 'text-[#181715]'
            )}
          />
        </button>

        {/* Quick add button revealed smoothly on hover (always accessible on touch) */}
        <button
          type="button"
          onClick={handleQuickAdd}
          disabled={!product.inStock}
          className="absolute inset-x-3 bottom-3 flex h-10 items-center justify-center gap-1.5 bg-[#181715] text-xs font-medium tracking-wide text-[#FAF9F6] transition-all duration-200 hover:bg-[#33302B] md:opacity-0 md:translate-y-1 md:group-hover:opacity-100 md:group-hover:translate-y-0 focus-visible:opacity-100 disabled:bg-[#706A61] cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{product.inStock ? 'Quick Add' : 'Out of Stock'}</span>
        </button>
      </div>

      {/* Clean unboxed metadata below image */}
      <div className="flex flex-1 flex-col pt-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.04em] text-[#706A61]">
          <span className="truncate">{product.categoryLabel}</span>
          <span className="shrink-0">{product.inStock ? 'In Stock' : 'Sold Out'}</span>
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="mt-1.5 text-[15px] font-medium leading-snug text-[#181715] transition-colors hover:text-[#7D6344]"
        >
          {product.name}
        </Link>

        <div className="mt-auto pt-2 flex items-baseline gap-2 tabular-nums">
          <span className="text-[14px] font-medium text-[#181715]">
            {formatPKR(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-[13px] text-[#706A61] line-through">
              {formatPKR(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
