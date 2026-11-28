import { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { NGO_CONFIG } from '../data/ngoData';
import { useCart } from '../context/CartContext';

export type AppRoute = '/' | '/donate' | '/shop';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

const NAV_ITEMS: { label: string; route: AppRoute; sectionId?: string }[] = [
  { label: 'About', route: '/', sectionId: 'about' },
  { label: 'Our Objectives', route: '/', sectionId: 'objectives' },
  { label: 'Our Story', route: '/', sectionId: 'story' },
  { label: 'Leadership', route: '/', sectionId: 'leadership' },
  { label: 'Shop', route: '/shop' },
  { label: 'Contact', route: '/', sectionId: 'contact' },
];

export function BrandLogo({ size = 'sm' }: { size?: 'sm' | 'lg' }) {
  const imgSize = size === 'lg' ? 'w-14 h-14' : 'w-11 h-11';
  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <img
        src={NGO_CONFIG.logoUrl}
        alt={`${NGO_CONFIG.name} logo`}
        className={`${imgSize} rounded-full object-cover bg-[#FAF5E8] border border-neutral-200/80 shadow-xs shrink-0`}
      />
      <span className="font-display text-[17px] sm:text-lg font-bold tracking-tight text-[#333333]">
        {NGO_CONFIG.name}
      </span>
    </span>
  );
}

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalItems, openDrawer } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (route: AppRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(route, sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm transition-shadow duration-200 ${
        scrolled ? 'shadow-sm border-b border-neutral-200/80' : 'border-b border-neutral-200/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="focus-visible:outline-[#EA6A54] rounded-sm"
          aria-label={`${NGO_CONFIG.name} Home`}
        >
          <BrandLogo />
        </a>

        {/* Zone 2: Primary Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#333333]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.route === '/shop' && currentRoute === '/shop';
            return (
              <a
                key={item.label}
                href={item.sectionId ? `/#${item.sectionId}` : item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route, item.sectionId);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#EA6A54] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-[#EA6A54] after:transition-all after:duration-200 ${
                  isActive
                    ? 'text-[#EA6A54] font-semibold after:w-full'
                    : 'after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Cart (Shop / active items) + Primary Donate CTA */}
        <div className="flex items-center gap-3 shrink-0">
          {(currentRoute === '/shop' || totalItems > 0) && (
            <button
              type="button"
              onClick={openDrawer}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-md border border-neutral-200 text-[#333333] hover:border-[#49B675] hover:text-[#49B675] transition-colors cursor-pointer"
              aria-label={`Open shopping cart with ${totalItems} items`}
            >
              <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-[#49B675] text-white text-[11px] font-bold flex items-center justify-center tabular-nums">
                  {totalItems}
                </span>
              )}
            </button>
          )}

          <a
            href="/donate"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/donate');
            }}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-md font-display text-xs font-bold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors duration-150 ${
              currentRoute === '/donate'
                ? 'bg-[#D55540] text-white'
                : 'bg-[#EA6A54] hover:bg-[#D55540] text-white'
            }`}
          >
            DONATE
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#333333] hover:bg-[#F7F7F7] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-neutral-200 bg-white">
          <nav
            aria-label="Mobile navigation"
            className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.sectionId ? `/#${item.sectionId}` : item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route, item.sectionId);
                }}
                className={`px-3 py-3 rounded-md text-[15px] font-medium transition-colors ${
                  item.route === '/shop' && currentRoute === '/shop'
                    ? 'bg-[#F7F7F7] text-[#EA6A54] font-semibold'
                    : 'text-[#333333] hover:bg-[#F7F7F7] hover:text-[#EA6A54]'
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-neutral-100">
              <a
                href="/donate"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/donate');
                }}
                className="w-full inline-flex items-center justify-center px-5 py-3 rounded-md bg-[#EA6A54] hover:bg-[#D55540] text-white font-display text-sm font-bold tracking-wider uppercase transition-colors"
              >
                DONATE NOW
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
