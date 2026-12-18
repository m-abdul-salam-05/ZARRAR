import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../data/products';
import { SITE_CONFIG } from '../../data/siteConfig';
import { buildWhatsAppUrl } from '../../utils/format';

export function Footer() {
  const waUrl = buildWhatsAppUrl(SITE_CONFIG.whatsappDefaultMessage);

  return (
    <footer className="border-t border-[#E4DFD6] bg-[#FAF9F6] text-[#181715]">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-14 md:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2 pr-4">
            <Link
              to="/"
              className="font-display text-3xl font-semibold tracking-[0.16em] text-[#181715]"
            >
              {SITE_CONFIG.brandName}
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#544F48]">
              Understated men&apos;s accessories and curated gift boxes selected for everyday distinction, practical utility, and calm presentation across Pakistan.
            </p>
            <div className="mt-6 flex items-center gap-5 text-xs tracking-[0.04em] text-[#544F48]">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[#181715]"
              >
                WhatsApp
              </a>
              <Link to="/contact" className="underline underline-offset-4 hover:text-[#181715]">
                Instagram (Placeholder)
              </Link>
              <Link to="/contact" className="underline underline-offset-4 hover:text-[#181715]">
                Contact
              </Link>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-[11px] font-medium tracking-[0.08em] text-[#706A61]">
              SHOP
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#544F48]">
              <li>
                <Link to="/shop" className="hover:text-[#181715] transition-colors">
                  Shop All
                </Link>
              </li>
              <li>
                <Link to="/collections/best-sellers" className="hover:text-[#181715] transition-colors">
                  Best Sellers
                </Link>
              </li>
              <li>
                <Link to="/collections/new-arrivals" className="hover:text-[#181715] transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/collections/gift-sets" className="hover:text-[#181715] transition-colors">
                  Gift Sets
                </Link>
              </li>
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/collections/${cat.slug}`}
                    className="hover:text-[#181715] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-[11px] font-medium tracking-[0.08em] text-[#706A61]">
              CUSTOMER CARE
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#544F48]">
              <li>
                <Link to="/contact" className="hover:text-[#181715] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-[#181715] transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/shipping-returns" className="hover:text-[#181715] transition-colors">
                  Shipping Information
                </Link>
              </li>
              <li>
                <Link to="/shipping-returns#returns" className="hover:text-[#181715] transition-colors">
                  Returns &amp; Exchanges
                </Link>
              </li>
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#181715] transition-colors"
                >
                  Order Tracking Help
                </a>
              </li>
            </ul>
          </div>

          {/* Information & Contact */}
          <div>
            <h3 className="text-[11px] font-medium tracking-[0.08em] text-[#706A61]">
              INFORMATION
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#544F48]">
              <li>
                <Link to="/about" className="hover:text-[#181715] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/craftsmanship" className="hover:text-[#181715] transition-colors">
                  Our Craftsmanship
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#181715] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#181715] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>

            <div className="mt-6 pt-5 border-t border-[#E4DFD6] text-xs leading-relaxed text-[#544F48]">
              <p className="font-medium text-[#181715]">Direct Support</p>
              <p className="mt-1">WhatsApp: {SITE_CONFIG.whatsappDisplay}</p>
              <p className="break-all">{SITE_CONFIG.supportEmail}</p>
              <p className="mt-1 text-[#706A61]">Nationwide Delivery · Pakistan</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Payment Preparation Note */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[#E4DFD6] pt-6 sm:flex-row sm:items-center sm:justify-between text-xs text-[#706A61]">
          <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.</p>
          <p>
            Checkout prepared for Cash on Delivery · Bank Transfer · JazzCash · Easypaisa (preview storefront)
          </p>
        </div>
      </div>
    </footer>
  );
}
