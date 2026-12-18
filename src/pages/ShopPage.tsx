import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CATEGORIES,
  GIFT_SETS,
  MATERIAL_THEMES,
  PRODUCTS,
  type CategorySlug,
  type MaterialTheme,
} from '../data/products';
import { ProductCard } from '../components/products/ProductCard';
import { GiftSetCard } from '../components/home/GiftSetCard';
import { NewsletterSection } from '../components/common/NewsletterSection';

type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'best-selling';

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-6000', label: 'Under PKR 6,000', min: 0, max: 5999 },
  { id: '6000-12000', label: 'PKR 6,000 – 12,000', min: 6000, max: 12000 },
  { id: 'over-12000', label: 'Over PKR 12,000', min: 12001, max: Infinity },
];

export function ShopPage() {
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const isGiftSetsView = slug === 'gift-sets';
  const isBestSellersView = slug === 'best-sellers';
  const isNewArrivalsView = slug === 'new-arrivals';
  const matchedCategory = CATEGORIES.find((c) => c.slug === slug);

  const [selectedCategories, setSelectedCategories] = useState<CategorySlug[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<MaterialTheme[]>([]);
  const [priceRangeId, setPriceRangeId] = useState<string>('all');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchText, setSearchText] = useState('');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync URL params when navigating between collections or clicking material themes
  useEffect(() => {
    const q = searchParams.get('q') ?? '';
    const mat = searchParams.get('material') as MaterialTheme | null;
    setSearchText(q);
    if (mat && MATERIAL_THEMES.some((m) => m.name === mat)) {
      setSelectedMaterials([mat]);
    } else if (!searchParams.get('material')) {
      setSelectedMaterials([]);
    }
    if (matchedCategory) {
      setSelectedCategories([matchedCategory.slug]);
    } else {
      setSelectedCategories([]);
    }
    if (isBestSellersView) {
      setSortBy('best-selling');
    } else if (isNewArrivalsView) {
      setSortBy('newest');
    }
  }, [slug, matchedCategory, isBestSellersView, isNewArrivalsView, searchParams]);

  const toggleCategory = (cat: CategorySlug) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const toggleMaterial = (mat: MaterialTheme) => {
    setSelectedMaterials((prev) =>
      prev.includes(mat) ? prev.filter((m) => m !== mat) : [...prev, mat]
    );
  };

  const clearAll = () => {
    setSelectedCategories(matchedCategory ? [matchedCategory.slug] : []);
    setSelectedMaterials([]);
    setPriceRangeId('all');
    setInStockOnly(false);
    setSearchText('');
    setSortBy('featured');
    if (searchParams.toString()) {
      setSearchParams({});
    }
  };

  const filteredProducts = useMemo(() => {
    const range = PRICE_RANGES.find((r) => r.id === priceRangeId) ?? PRICE_RANGES[0];
    const query = searchText.trim().toLowerCase();

    const list = PRODUCTS.filter((p) => {
      if (isBestSellersView && !p.isBestSeller) return false;
      if (isNewArrivalsView && !p.isNewArrival) return false;
      if (selectedCategories.length > 0 && !selectedCategories.includes(p.category)) {
        return false;
      }
      if (selectedMaterials.length > 0 && !selectedMaterials.includes(p.material)) {
        return false;
      }
      if (p.price < range.min || p.price > range.max) return false;
      if (inStockOnly && !p.inStock) return false;
      if (query) {
        const hay = [
          p.name,
          p.categoryLabel,
          p.material,
          p.shortDescription,
          ...p.keywords,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        sorted.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
        break;
      case 'best-selling':
        sorted.sort((a, b) => Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller)));
        break;
      default:
        sorted.sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)));
        break;
    }
    return sorted;
  }, [
    isBestSellersView,
    isNewArrivalsView,
    selectedCategories,
    selectedMaterials,
    priceRangeId,
    inStockOnly,
    searchText,
    sortBy,
  ]);

  const pageTitle = isGiftSetsView
    ? 'Curated Gift Sets'
    : isBestSellersView
      ? 'Best Sellers'
      : isNewArrivalsView
        ? 'New Arrivals'
        : matchedCategory
          ? matchedCategory.name
          : 'Shop All Accessories';

  const pageSubtitle = isGiftSetsView
    ? 'Thoughtfully paired essentials arranged in presentation-ready keepsake boxes with bundle savings.'
    : isBestSellersView
      ? 'Customer favorites selected for understated versatility and lasting utility.'
      : isNewArrivalsView
        ? 'Recently introduced silhouettes across watches, wallets, eyewear, and formal accents.'
        : matchedCategory
          ? matchedCategory.description
          : 'Explore our complete preview catalog of 24 men’s accessories across four essential collections.';

  const activeFilterCount =
    (matchedCategory ? 0 : selectedCategories.length) +
    selectedMaterials.length +
    (priceRangeId !== 'all' ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (searchText.trim() ? 1 : 0);

  const filterPanel = (
    <div className="space-y-8">
      {/* Search inside collection */}
      <div>
        <label htmlFor="shop-search" className="block text-[11px] font-medium tracking-[0.08em] text-[#706A61] mb-2.5">
          SEARCH
        </label>
        <input
          id="shop-search"
          type="search"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="Filter by keyword..."
          className="h-10 w-full border border-[#CEC6B9] bg-[#FAF9F6] px-3 text-sm text-[#181715] placeholder:text-[#827B71] focus:border-[#181715] focus:outline-none"
        />
      </div>

      {/* Category Filter */}
      {!matchedCategory && (
        <div className="border-t border-[#E4DFD6] pt-6">
          <p className="text-[11px] font-medium tracking-[0.08em] text-[#706A61] mb-3">
            CATEGORY
          </p>
          <div className="space-y-2.5">
            {CATEGORIES.map((cat) => (
              <label key={cat.slug} className="flex items-center gap-2.5 text-sm text-[#544F48] cursor-pointer hover:text-[#181715]">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat.slug)}
                  onChange={() => toggleCategory(cat.slug)}
                  className="h-4 w-4 accent-[#181715]"
                />
                <span>{cat.name}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Material Filter */}
      <div className="border-t border-[#E4DFD6] pt-6">
        <p className="text-[11px] font-medium tracking-[0.08em] text-[#706A61] mb-3">
          MATERIAL THEME
        </p>
        <div className="space-y-2.5">
          {MATERIAL_THEMES.map((mat) => (
            <label key={mat.id} className="flex items-center gap-2.5 text-sm text-[#544F48] cursor-pointer hover:text-[#181715]">
              <input
                type="checkbox"
                checked={selectedMaterials.includes(mat.name)}
                onChange={() => toggleMaterial(mat.name)}
                className="h-4 w-4 accent-[#181715]"
              />
              <span>{mat.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="border-t border-[#E4DFD6] pt-6">
        <p className="text-[11px] font-medium tracking-[0.08em] text-[#706A61] mb-3">
          PRICE RANGE
        </p>
        <div className="space-y-2.5">
          {PRICE_RANGES.map((range) => (
            <label key={range.id} className="flex items-center gap-2.5 text-sm text-[#544F48] cursor-pointer hover:text-[#181715]">
              <input
                type="radio"
                name="price-range"
                checked={priceRangeId === range.id}
                onChange={() => setPriceRangeId(range.id)}
                className="h-4 w-4 accent-[#181715]"
              />
              <span>{range.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div className="border-t border-[#E4DFD6] pt-6">
        <p className="text-[11px] font-medium tracking-[0.08em] text-[#706A61] mb-3">
          AVAILABILITY
        </p>
        <label className="flex items-center gap-2.5 text-sm text-[#544F48] cursor-pointer hover:text-[#181715]">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="h-4 w-4 accent-[#181715]"
          />
          <span>In stock only</span>
        </label>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={clearAll}
          className="text-xs font-medium underline underline-offset-4 text-[#181715] hover:text-[#7D6344] cursor-pointer"
        >
          Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <div>
      {/* Collection Banner */}
      <section className="border-b border-[#E4DFD6] bg-[#F2EFEA]">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="text-xs text-[#706A61] mb-4">
            <Link to="/" className="hover:text-[#181715]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-[#181715]">{pageTitle}</span>
          </nav>
          <h1 className="font-display text-4xl md:text-5xl font-medium tracking-[-0.015em] text-[#181715]">
            {pageTitle}
          </h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#544F48]">
            {pageSubtitle}
          </p>
        </div>
      </section>

      {isGiftSetsView ? (
        <section className="mx-auto max-w-[1440px] px-5 md:px-10 py-14 md:py-20 space-y-8">
          <GiftSetCard giftSet={GIFT_SETS[4]} featured />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {GIFT_SETS.slice(0, 4).map((set) => (
              <GiftSetCard key={set.id} giftSet={set} />
            ))}
          </div>
        </section>
      ) : (
        <section className="mx-auto max-w-[1440px] px-5 md:px-10 py-10 md:py-14">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4DFD6] pb-5 mb-8">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(true)}
                className="inline-flex lg:hidden h-10 items-center gap-2 border border-[#CEC6B9] bg-[#FAF9F6] px-4 text-xs font-medium text-[#181715] cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}</span>
              </button>
              <p className="text-sm text-[#544F48] tabular-nums">
                Showing <span className="font-medium text-[#181715]">{filteredProducts.length}</span> product{filteredProducts.length === 1 ? '' : 's'}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <label htmlFor="sort-select" className="text-xs text-[#706A61] whitespace-nowrap">
                Sort by
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-10 border border-[#CEC6B9] bg-[#FAF9F6] px-3 pr-8 text-xs font-medium text-[#181715] focus:border-[#181715] focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="best-selling">Best Selling</option>
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Desktop Sidebar Filters */}
            <aside className="hidden lg:block lg:col-span-3 pr-4">
              {filterPanel}
            </aside>

            {/* Product Grid */}
            <div className="lg:col-span-9">
              {filteredProducts.length === 0 ? (
                <div className="border border-[#E4DFD6] bg-[#F2EFEA] px-6 py-16 text-center">
                  <h2 className="font-display text-3xl text-[#181715]">No products match your selection</h2>
                  <p className="mt-2 text-sm text-[#544F48]">
                    Try adjusting or clearing your active filters to explore more accessories.
                  </p>
                  <button
                    type="button"
                    onClick={clearAll}
                    className="mt-6 h-11 bg-[#181715] px-7 text-sm font-medium text-[#FAF9F6] hover:bg-[#33302B] cursor-pointer"
                  >
                    Clear All Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-12">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Product filters">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="absolute inset-0 bg-[#181715]/40"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex h-full w-[86%] max-w-sm flex-col bg-[#FAF9F6] shadow-xl"
            >
              <div className="flex h-16 items-center justify-between border-b border-[#E4DFD6] px-5">
                <h2 className="text-sm font-medium tracking-wide text-[#181715]">Filters</h2>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  aria-label="Close filters"
                  className="flex h-9 w-9 items-center justify-center text-[#181715] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 py-6">{filterPanel}</div>
              <div className="border-t border-[#E4DFD6] p-4 bg-[#FAF9F6]">
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="h-11 w-full bg-[#181715] text-sm font-medium text-[#FAF9F6] cursor-pointer"
                >
                  View {filteredProducts.length} Result{filteredProducts.length === 1 ? '' : 's'}
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      <NewsletterSection />
    </div>
  );
}
