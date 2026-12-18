import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PRODUCTS } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import { formatPKR } from '../../utils/format';
import { StoreImage } from './StoreImage';

const SUGGESTIONS = ['Watch', 'Leather Wallet', 'Cardholder', 'Aviator', 'Reversible Belt', 'Cufflinks'];

export function SearchModal() {
  const { isSearchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSearchOpen, setSearchOpen]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter((p) => {
      const haystack = [
        p.name,
        p.categoryLabel,
        p.material,
        p.shortDescription,
        ...p.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(trimmed);
    });
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Search collection"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="absolute inset-0 bg-[#181715]/45"
          />

          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full border-b border-[#E4DFD6] bg-[#FAF9F6] shadow-lg"
          >
            <div className="mx-auto max-w-[1040px] px-5 md:px-10 py-6">
              <div className="flex items-center gap-3 border-b border-[#181715] pb-3">
                <Search className="w-5 h-5 text-[#706A61] shrink-0" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search watches, wallets, eyewear, belts, or materials..."
                  className="w-full bg-transparent text-base md:text-lg text-[#181715] placeholder:text-[#827B71] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="flex h-9 w-9 items-center justify-center text-[#544F48] hover:text-[#181715] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Suggestions */}
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#706A61]">
                <span>Popular:</span>
                {SUGGESTIONS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="text-[#181715] underline underline-offset-4 decoration-[#CEC6B9] hover:decoration-[#181715] cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>

              {/* Results */}
              <div className="mt-6 max-h-[58vh] overflow-y-auto">
                <p className="text-[11px] font-medium tracking-[0.08em] text-[#706A61] mb-4">
                  {query.trim()
                    ? `${results.length} MATCHING PIECE${results.length === 1 ? '' : 'S'}`
                    : 'FEATURED SELECTIONS'}
                </p>

                {results.length === 0 ? (
                  <div className="py-10 text-center">
                    <p className="font-display text-2xl text-[#181715]">No matching products found</p>
                    <p className="mt-2 text-sm text-[#544F48]">
                      Try searching for a category like &ldquo;watch&rdquo;, &ldquo;wallet&rdquo;, &ldquo;sunglasses&rdquo;, or &ldquo;belt&rdquo;.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
                    {results.slice(0, 8).map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="group flex sm:flex-col gap-3 sm:gap-2"
                      >
                        <StoreImage
                          image={product.images[0]}
                          alt={product.name}
                          className="h-20 w-20 sm:h-auto sm:w-full sm:aspect-[4/5] shrink-0"
                          hoverZoom
                        />
                        <div className="flex flex-col justify-center min-w-0">
                          <span className="text-[11px] text-[#706A61] truncate">
                            {product.categoryLabel}
                          </span>
                          <span className="mt-0.5 text-sm font-medium text-[#181715] group-hover:text-[#7D6344] truncate">
                            {product.name}
                          </span>
                          <span className="mt-1 text-xs font-medium tabular-nums text-[#544F48]">
                            {formatPKR(product.price)}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                {query.trim() && results.length > 0 && (
                  <div className="mt-6 pt-4 border-t border-[#E4DFD6] flex justify-end">
                    <Link
                      to={`/shop?q=${encodeURIComponent(query.trim())}`}
                      onClick={() => setSearchOpen(false)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#181715] hover:text-[#7D6344]"
                    >
                      <span>View all results in Shop</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
