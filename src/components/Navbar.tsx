import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Menu, X, Search, ArrowRight } from 'lucide-react';

interface NavbarProps {
  onOpenAuth: (mode: 'login' | 'register') => void;
  onOpenSearch: () => void;
  onNavigateHome?: (targetId?: string) => void;
}

interface DropdownItem {
  label: string;
  href: string;
  description: string;
}

interface NavGroup {
  id: string;
  label: string;
  heading: string;
  items: DropdownItem[];
  highlightTitle: string;
  highlightText: string;
  highlightHref: string;
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: 'start',
    label: 'Start',
    heading: 'Begin Selling from India to the US',
    items: [
      {
        label: 'How It Works (6 Steps)',
        href: '#how-it-works',
        description: 'Follow the step-by-step launch guide from product selection to scale',
      },
      {
        label: 'Required Documents',
        href: '#requirements',
        description: 'Interactive checklist for PAN, GST, IEC, bank, and W-8BEN details',
      },
      {
        label: 'Why Sell Globally?',
        href: '#why-sell',
        description: 'Discover how Indian businesses reach US shoppers worldwide',
      },
    ],
    highlightTitle: 'Document Readiness Check',
    highlightText: 'Verify all 8 export & business documents before registering.',
    highlightHref: '#requirements',
  },
  {
    id: 'pricing',
    label: 'Pricing',
    heading: 'Fulfillment Models & Cost Planning',
    items: [
      {
        label: 'Compare FBA vs. FBM',
        href: '#fulfillment',
        description: 'Review storage, pick-pack, and international courier cost structures',
      },
      {
        label: 'Selling Fee FAQs',
        href: '#faq',
        description: 'Understand referral percentages, duties, and USD remittance',
      },
      {
        label: 'Market Scale Benchmarks',
        href: '#stats',
        description: 'Illustrative US online retail benchmarks for planning',
      },
    ],
    highlightTitle: 'Cost & Fulfillment Clarity',
    highlightText: 'Evaluate US warehouse storage versus direct merchant shipping.',
    highlightHref: '#fulfillment',
  },
  {
    id: 'brands',
    label: 'Brands',
    heading: 'Build & Protect Your Indian Brand',
    items: [
      {
        label: 'Brand Building & IP',
        href: '#benefits',
        description: 'Protect trademarks and create rich international storefronts',
      },
      {
        label: 'Seller Success Stories',
        href: '#stories',
        description: 'Read illustrative journeys from Jaipur, Kochi, and Pune exporters',
      },
    ],
    highlightTitle: 'Export Brand Equity',
    highlightText: 'Position authentic Indian craftsmanship for long-term US growth.',
    highlightHref: '#stories',
  },
  {
    id: 'services',
    label: 'Services',
    heading: 'Cross-Border Fulfillment & Growth Tools',
    items: [
      {
        label: 'Shipping & Fulfillment',
        href: '#fulfillment',
        description: 'Fulfillment by Amazon (FBA) or Fulfilled by Merchant (FBM)',
      },
      {
        label: 'Seller Analytics & Ads',
        href: '#benefits',
        description: 'Track conversion rates, inventory velocity, and sponsored ads',
      },
      {
        label: 'Advisory Desk',
        href: '#contact',
        description: 'Connect with our India-to-USA seller readiness team',
      },
    ],
    highlightTitle: 'End-to-End Logistics',
    highlightText: 'Air express and ocean freight pathways tailored for Indian SKUs.',
    highlightHref: '#fulfillment',
  },
  {
    id: 'resources',
    label: 'Resources',
    heading: 'Guides, FAQs & Seller Support',
    items: [
      {
        label: 'Frequently Asked Questions',
        href: '#faq',
        description: 'Answers on US bank accounts, fees, beginners, and shipping',
      },
      {
        label: 'Contact Export Team',
        href: '#contact',
        description: 'Submit your product category for tailored onboarding steps',
      },
      {
        label: 'Global Expansion Overview',
        href: '#stats',
        description: 'Explore international categories and US demand drivers',
      },
    ],
    highlightTitle: 'Need Direct Guidance?',
    highlightText: 'Message our advisory desk for India-to-USA export help.',
    highlightHref: '#contact',
  },
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenAuth,
  onOpenSearch,
  onNavigateHome,
}) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('English');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setLangOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setLangOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const navigateTo = (href: string) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    const id = href.replace('#', '');
    if (onNavigateHome) {
      onNavigateHome(id);
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeGroup = NAV_GROUPS.find((g) => g.id === openDropdown) || null;

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 w-full"
      onMouseLeave={() => setOpenDropdown(null)}
    >
      {/* Top Green-to-Charcoal Announcement Strip matching screenshot */}
      <div
        className="text-white text-[13px]"
        style={{
          background:
            'linear-gradient(90deg, #4E8218 0%, #447316 38%, #1E291F 62%, #131921 100%)',
        }}
      >
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0 truncate">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0"
            >
              <circle cx="8" cy="8" r="7.5" fill="#FFFFFF" />
              <path
                d="M8 3.6L9.15 6.35L12.1 6.6L9.85 8.55L10.55 11.45L8 9.9L5.45 11.45L6.15 8.55L3.9 6.6L6.85 6.35L8 3.6Z"
                fill="#487A17"
              />
            </svg>
            <p className="truncate text-white font-semibold tracking-[-0.01em]">
              <span>Explore India-to-USA global selling tools, documents, and export benefits.</span>{' '}
              <button
                type="button"
                onClick={() => navigateTo('#how-it-works')}
                className="underline underline-offset-[3px] font-semibold text-white hover:text-orange-200 transition-colors"
              >
                Learn how
              </button>
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-6 shrink-0 text-[13px] font-semibold">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-1.5 text-white hover:text-orange-200 transition-colors whitespace-nowrap py-1"
            >
              <Search className="w-3.5 h-3.5 stroke-[2.4]" aria-hidden="true" />
              <span>Search</span>
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setLangOpen(!langOpen)}
                aria-expanded={langOpen}
                className="inline-flex items-center gap-1.5 text-white hover:text-orange-200 transition-colors whitespace-nowrap py-1"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <circle cx="8" cy="8" r="6.8" stroke="#FFFFFF" strokeWidth="1.4" />
                  <path
                    d="M5.2 2.2C4.5 3.6 4.7 5.1 5.6 5.9C6.5 6.7 6.3 8.1 5.1 8.8C4.3 9.3 3.7 10.6 4.2 12.1M10.4 2.1C11.2 3.1 11.4 4.4 10.5 5.4C9.7 6.3 10.3 7.7 11.5 8.1C12.7 8.5 12.9 10.4 11.6 12.6"
                    stroke="#FFFFFF"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
                <span>{selectedLang}</span>
              </button>

              {langOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-48 bg-white text-[#161E27] border border-slate-200 rounded-xl shadow-lg p-1.5 z-50">
                  {[
                    { label: 'English', desc: 'India → USA Guide' },
                    { label: 'English (IN)', desc: 'INR & GST Context' },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => {
                        setSelectedLang(opt.label);
                        setLangOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors ${
                        selectedLang === opt.label
                          ? 'bg-slate-100 font-semibold text-[#161E27]'
                          : 'hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div>{opt.label}</div>
                      <div className="text-[11px] text-slate-500 font-normal">{opt.desc}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main White Menu Bar matching screenshot proportions on 768px+ */}
      <div className="bg-white border-b border-slate-200/70 shadow-[0_1px_2px_rgba(0,0,0,0.03)] relative">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-5 lg:gap-8 min-w-0">
            {/* Clean Typographic Wordmark + Directional Arc (Original Brand, Reference Style) */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('#hero');
              }}
              className="inline-flex flex-col items-start text-[#161E27] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6200] rounded-md py-1"
            >
              <span className="font-display font-extrabold text-[22px] tracking-[-0.04em] leading-none lowercase">
                indusbridge
              </span>
              <svg
                width="98"
                height="12"
                viewBox="0 0 98 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="-mt-0.5 ml-1"
              >
                <path
                  d="M4 2.5C28 10.5 64 10.5 87 3.5"
                  stroke="#161E27"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M82 2L88.5 3L85 8.5"
                  stroke="#161E27"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            {/* 5 Dropdown Links: Start, Pricing, Brands, Services, Resources */}
            <nav
              className="hidden md:flex items-center gap-3.5 lg:gap-6 text-[13.5px] lg:text-[15px] font-semibold text-[#161E27]"
              aria-label="Primary"
            >
              {NAV_GROUPS.map((group) => {
                const isOpen = openDropdown === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onMouseEnter={() => setOpenDropdown(group.id)}
                    onClick={() => setOpenDropdown(isOpen ? null : group.id)}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    className={`inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6200] rounded-sm ${
                      isOpen ? 'text-[#FF6200]' : 'hover:text-[#FF6200]'
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 lg:w-4 lg:h-4 stroke-[2.3] transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#FF6200]' : 'text-[#161E27]'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right Pill Action Buttons matching screenshot */}
          <div className="hidden md:flex items-center gap-2.5 lg:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="inline-flex items-center gap-2 px-4 lg:px-6 h-[42px] lg:h-[46px] text-[13.5px] lg:text-[14px] font-bold text-[#161E27] bg-[#F4F2ED] hover:bg-[#E9E5DD] rounded-full transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#161E27]"
            >
              <svg
                width="14"
                height="15"
                viewBox="0 0 14 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="shrink-0"
              >
                <path
                  d="M4 7V5C4 3.34315 5.34315 2 7 2C8.65685 2 10 3.34315 10 5V7"
                  stroke="#161E27"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <rect x="2" y="7" width="10" height="7.5" rx="2" fill="#161E27" />
                <circle cx="7" cy="10.75" r="1" fill="#F4F2ED" />
              </svg>
              <span>Log in</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('register')}
              className="inline-flex items-center justify-center px-5 lg:px-7 h-[42px] lg:h-[46px] text-[13.5px] lg:text-[14px] font-bold text-[#161E27] bg-[#FF6200] hover:bg-[#E85900] rounded-full transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6200] focus-visible:ring-offset-2"
            >
              <span>Start selling</span>
            </button>
          </div>

          {/* Mobile Controls (< 768px) */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search guide"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[#161E27] hover:bg-slate-100"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#161E27] hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Full-Width Structured Mega-Dropdown Panel */}
        {activeGroup && (
          <div className="hidden md:block absolute inset-x-0 top-full bg-white border-b border-slate-200 shadow-lg z-50">
            <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-7">
              <div className="grid grid-cols-12 gap-8 items-start">
                <div className="col-span-8">
                  <div className="text-xs font-semibold text-slate-500 mb-3">
                    {activeGroup.heading}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {activeGroup.items.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo(item.href);
                        }}
                        className="rounded-xl p-3.5 hover:bg-[#F7F5F0] transition-colors group border border-transparent hover:border-slate-200/80"
                      >
                        <div className="text-sm font-bold text-[#161E27] group-hover:text-[#FF6200] transition-colors">
                          {item.label}
                        </div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {item.description}
                        </p>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="col-span-4 bg-[#F7F5F0] rounded-xl p-5 border border-slate-200/70">
                  <div className="text-xs font-semibold text-[#FF6200]">Quick Action</div>
                  <div className="mt-1 font-display text-base font-bold text-[#161E27]">
                    {activeGroup.highlightTitle}
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    {activeGroup.highlightText}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigateTo(activeGroup.highlightHref)}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#161E27] hover:text-[#FF6200] transition-colors"
                  >
                    <span>Explore section</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-1 shadow-lg max-h-[calc(100vh-6rem)] overflow-y-auto">
          {[
            { label: 'Home', href: '#hero' },
            { label: 'Why Sell Globally?', href: '#why-sell' },
            { label: 'How It Works', href: '#how-it-works' },
            { label: 'Required Documents', href: '#requirements' },
            { label: 'Shipping & Fulfillment', href: '#fulfillment' },
            { label: 'Seller Benefits', href: '#benefits' },
            { label: 'Success Stories', href: '#stories' },
            { label: 'FAQ', href: '#faq' },
            { label: 'Contact Us', href: '#contact' },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                navigateTo(link.href);
              }}
              className="px-3 py-2.5 text-sm font-medium text-slate-700 hover:text-[#161E27] hover:bg-slate-50 rounded-md min-h-[44px] flex items-center"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 mt-3 border-t border-slate-200 flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth('login');
              }}
              className="w-full sm:w-1/2 py-2.5 px-4 text-sm font-bold text-[#161E27] bg-[#F4F2ED] rounded-full hover:bg-[#E9E5DD] min-h-[44px]"
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth('register');
              }}
              className="w-full sm:w-1/2 py-2.5 px-4 text-sm font-bold text-[#161E27] bg-[#FF6200] hover:bg-[#E85900] rounded-full min-h-[44px]"
            >
              Start selling
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
