import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { getProductById } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatPKR } from '../utils/format';
import { StoreImage } from '../components/common/StoreImage';

export function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useStore();

  const items = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="bg-[#FAF9F6]">
      <section className="border-b border-[#E4DFD6] bg-[#F2EFEA]">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-12">
          <h1 className="font-display text-4xl md:text-5xl font-medium text-[#181715]">
            Saved Wishlist
          </h1>
          <p className="mt-2 text-sm text-[#544F48]">
            Saved pieces stored locally in your browser so you can revisit them anytime.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 md:px-10 py-12 md:py-16">
        {items.length === 0 ? (
          <div className="mx-auto max-w-md py-16 text-center">
            <Heart className="mx-auto w-9 h-9 stroke-[1.2] text-[#827B71]" />
            <h2 className="mt-4 font-display text-3xl text-[#181715]">No saved items yet</h2>
            <p className="mt-2 text-sm text-[#544F48]">
              Select the heart icon on any watch, wallet, eyewear, or belt to keep it here.
            </p>
            <Link
              to="/shop"
              className="mt-7 inline-flex h-12 items-center justify-center bg-[#181715] px-8 text-sm font-medium text-[#FAF9F6] hover:bg-[#33302B]"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((product) => (
              <article key={product.id} className="flex flex-col border border-[#E4DFD6] bg-[#FAF9F6]">
                <Link to={`/product/${product.slug}`} className="aspect-[4/5] w-full overflow-hidden bg-[#EFECE6]">
                  <StoreImage image={product.images[0]} alt={product.name} className="h-full w-full" hoverZoom />
                </Link>
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-[11px] text-[#706A61]">{product.categoryLabel}</p>
                  <Link
                    to={`/product/${product.slug}`}
                    className="mt-1 text-[15px] font-medium text-[#181715] hover:text-[#7D6344]"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-1.5 text-sm font-medium tabular-nums text-[#181715]">
                    {formatPKR(product.price)}
                  </p>
                  <div className="mt-auto pt-4 flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          id: product.id,
                          slug: product.slug,
                          name: product.name,
                          price: product.price,
                          originalPrice: product.originalPrice,
                          image: product.images[0],
                          categoryLabel: product.categoryLabel,
                          variant: product.variants?.[0],
                        })
                      }
                      className="flex-1 h-10 inline-flex items-center justify-center gap-1.5 bg-[#181715] text-xs font-medium text-[#FAF9F6] hover:bg-[#33302B] cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Move to Bag</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id, product.name)}
                      aria-label={`Remove ${product.name}`}
                      className="flex h-10 w-10 items-center justify-center border border-[#CEC6B9] text-[#544F48] hover:text-[#8A3B2B] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
