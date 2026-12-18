import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CATEGORIES } from '../../data/products';
import { SITE_CONFIG } from '../../data/siteConfig';
import { useStore } from '../../context/StoreContext';
import { cn } from '../../utils/format';

const PRIMARY_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Watches', to: '/collections/watches-organizers' },
  { label: 'Wallets', to: '/collections/wallets-cardholders' },
  { label: 'Eyewear', to: '/collections/sunglasses-eyewear' },
  { label: 'Belts', to: '/collections/belts-formal-accents' },
  { label: 'Gift Sets', to: '/collections/gift-sets' },
  { label: 'About Us', to: '/about' },
];

export function Header() {
  const {
    cartCount,
    wishlist,
    setCartOpen,
    setSearchOpen,
    isMobileMenuOpen,
    setMobileMenuOpen,
  } = useStore();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname, setMobileMenuOpen]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileMenuOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [setMobileMenuOpen, setSearchOpen]);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 w-full border-b bg-[#FAF9F6]/95 backdrop-blur-sm transition-colors duration-200',
          scrolled ? 'border-[#DCD6CA]' : 'border-[#E4DFD6]'
        )}
      >
        <div className="mx-auto flex h-16 md:h-[72px] max-w-[1440px] items-center justify-between gap-4 md:gap-8 px-4 md:px-10">
          {/* Mobile menu trigger */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center text-[#181715] cursor-pointer"
            >
              <Menu className="w-5 h-5 stroke-[1.6]" />
            </button>
          </div>

          {/* Zone 1: Brand wordmark (single text element) */}
          <Link
            to="/"
            className="font-display text-2xl md:text-[27px] font-semibold tracking-[0.16em] text-[#181715] whitespace-nowrap shrink-0"
          >
            {SITE_CONFIG.brandName}
          </Link>

          {/* Zone 2: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-7 text-[13px] font-medium tracking-[0.02em] text-[#544F48]"
          >
            <Link
              to="/"
              className={cn(
                'whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#181715]',
                location.pathname === '/' && 'text-[#181715] border-b border-[#181715]'
              )}
            >
              Home
            </Link>

            {/* Shop Mega Menu */}
            <div
              ref={megaRef}
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                type="button"
                onClick={() => setMegaOpen((prev) => !prev)}
                aria-expanded={megaOpen}
                className={cn(
                  'inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#181715] cursor-pointer',
                  location.pathname.startsWith('/shop') &&
                    'text-[#181715] border-b border-[#181715]'
                )}
              >
                <span>Shop</span>
                <ChevronDown
                  className={cn(
                    'w-3.5 h-3.5 transition-transform duration-150',
                    megaOpen && 'rotate-180'
                  )}
                />
              </button>

              <AnimatePresence>
                {megaOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-1/2 top-full pt-3 -translate-x-1/2 w-[560px] z-50"
                  >
                    <div className="border border-[#E4DFD6] bg-[#FAF9F6] p-6 shadow-sm">
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <p className="text-[11px] font-medium tracking-[0.08em] text-[#706A61] mb-3">
                            COLLECTIONS
                          </p>
                          <ul className="space-y-2.5 text-[14px]">
                            <li>
                              <Link
                                to="/shop"
                                className="text-[#181715] font-medium hover:text-[#7D6344] transition-colors"
                              >
                                Shop All Products
                              </Link>
                            </li>
                            <li>
                              <Link
                                to="/collections/best-sellers"
                                className="text-[#544F48] hover:text-[#181715] transition-colors"
                              >
                                Best Sellers
                              </Link>
                            </li>
                            <li>
                              <Link
                                to="/collections/new-arrivals"
                                className="text-[#544F48] hover:text-[#181715] transition-colors"
                              >
                                New Arrivals
                              </Link>
                            </li>
                            <li>
                              <Link
                                to="/collections/gift-sets"
                                className="text-[#544F48] hover:text-[#181715] transition-colors"
                              >
                                Curated Gift Sets
                              </Link>
                            </li>
                          </ul>
                        </div>

                        <div>
                          <p className="text-[11px] font-medium tracking-[0.08em] text-[#706A61] mb-3">
                            BY CATEGORY
                          </p>
                          <ul className="space-y-2.5 text-[14px]">
                            {CATEGORIES.map((cat) => (
                              <li key={cat.slug}>
                                <Link
                                  to={`/collections/${cat.slug}`}
                                  className="text-[#544F48] hover:text-[#181715] transition-colors"
                                >
                                  {cat.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {PRIMARY_LINKS.slice(1).map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    'whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#181715]',
                    active && 'text-[#181715] border-b border-[#181715]'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Utility Icons */}
          <div className="flex items-center gap-1 md:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="flex h-10 w-10 items-center justify-center text-[#181715] transition-colors hover:text-[#7D6344] cursor-pointer"
            >
              <Search className="w-[18px] h-[18px] stroke-[1.6]" />
            </button>

            <Link
              to="/wishlist"
              aria-label="Account and saved wishlist"
              className="hidden sm:flex h-10 w-10 items-center justify-center text-[#181715] transition-colors hover:text-[#7D6344]"
            >
              <User className="w-[18px] h-[18px] stroke-[1.6]" />
            </Link>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlist.length} items)`}
              className="relative hidden sm:flex h-10 w-10 items-center justify-center text-[#181715] transition-colors hover:text-[#7D6344]"
            >
              <Heart className="w-[18px] h-[18px] stroke-[1.6]" />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1 flex h-4 min-w-4 items-center justify-center bg-[#7D6344] px-1 text-[10px] font-medium text-[#FAF9F6] tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Shopping bag (${cartCount} items)`}
              className="relative flex h-10 w-10 items-center justify-center text-[#181715] transition-colors hover:text-[#7D6344] cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px] stroke-[1.6]" />
              {cartCount > 0 && (
                <span className="absolute top-1.5 right-1 flex h-4 min-w-4 items-center justify-center bg-[#181715] px-1 text-[10px] font-medium text-[#FAF9F6] tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile menu">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-[#181715]/40"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex h-full w-[86%] max-w-sm flex-col bg-[#FAF9F6] shadow-xl"
            >
              <div className="flex h-16 items-center justify-between border-b border-[#E4DFD6] px-5">
                <span className="font-display text-2xl font-semibold tracking-[0.16em] text-[#181715]">
                  {SITE_CONFIG.brandName}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 items-center justify-center text-[#181715] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-6">
                <p className="text-[11px] font-medium tracking-[0.08em] text-[#706A61] mb-3">
                  COLLECTIONS
                </p>
                <nav className="divide-y divide-[#E4DFD6] border-b border-[#E4DFD6]">
                  {[
                    { label: 'Home', to: '/' },
                    { label: 'Shop All', to: '/shop' },
                    { label: 'Best Sellers', to: '/collections/best-sellers' },
                    { label: 'New Arrivals', to: '/collections/new-arrivals' },
                    ...CATEGORIES.map((c) => ({ label: c.name, to: `/collections/${c.slug}` })),
                    { label: 'Gift Sets', to: '/collections/gift-sets' },
                  ].map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className="block py-3.5 text-[15px] font-medium text-[#181715] hover:text-[#7D6344]"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>

                <p className="mt-7 text-[11px] font-medium tracking-[0.08em] text-[#706A61] mb-3">
                  INFORMATION
                </p>
                <div className="space-y-3 text-sm text-[#544F48]">
                  <Link to="/about" className="block hover:text-[#181715]">
                    About Us
                  </Link>
                  <Link to="/craftsmanship" className="block hover:text-[#181715]">
                    Our Craftsmanship
                  </Link>
                  <Link to="/wishlist" className="block hover:text-[#181715]">
                    Wishlist ({wishlist.length})
                  </Link>
                  <Link to="/cart" className="block hover:text-[#181715]">
                    Shopping Bag ({cartCount})
                  </Link>
                  <Link to="/contact" className="block hover:text-[#181715]">
                    Contact Us
                  </Link>
                  <Link to="/faqs" className="block hover:text-[#181715]">
                    FAQs
                  </Link>
                </div>
              </div>

              <div className="border-t border-[#E4DFD6] p-5 bg-[#F2EFEA]">
                <p className="text-xs text-[#544F48]">
                  Direct WhatsApp Support: <span className="font-medium text-[#181715]">{SITE_CONFIG.whatsappDisplay}</span>
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
