import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ExternalLink,
  Minus,
  Play,
  Plus,
  Search,
  X,
} from 'lucide-react';
import warehouseHeroImg from '../assets/images/opportunity_explorer_warehouse_hero_1796637773203.jpg';
import quoteCoffeeImg from '../assets/images/explorer_quote_coffee_gear_1796638797348.jpg';
import quoteAvatarImg from '../assets/images/explorer_quote_founder_avatar_1796638797013.jpg';
import explorerLaunchImg from '../assets/images/explorer_launch_porch_packages_1796639634314.jpg';

interface ProductOpportunityExplorerPageProps {
  onBack: () => void;
  onStartSelling: () => void;
  onLogin: () => void;
}

interface NicheOpportunity {
  id: string;
  niche: string;
  category:
    | 'Home & Textiles'
    | 'Kitchen & Brassware'
    | 'Wellness & Ayurveda'
    | 'Handicrafts & Decor'
    | 'Leather & Apparel';
  searchVolume360d: string;
  growthYoY: string;
  avgPriceUsd: string;
  competition: 'Low' | 'Moderate' | 'Medium-High';
  topKeywords: string[];
  exportAdvantage: string;
  estMarginNote: string;
  returnRate: string;
}

const US_NICHE_OPPORTUNITIES: NicheOpportunity[] = [
  {
    id: 'organic-cotton-bedding',
    niche: 'Block-Printed Organic Cotton Bedding',
    category: 'Home & Textiles',
    searchVolume360d: '184,200',
    growthYoY: '+34%',
    avgPriceUsd: '$78.50',
    competition: 'Low',
    topKeywords: ['organic cotton quilt', 'jaipur block print duvet', 'breathable percale sheet'],
    exportAdvantage:
      'GOTS-certified textile hubs in Jaipur and Panipat command strong craft authenticity and 3.5x retail markups in US home decor.',
    estMarginNote: 'Est. 32%–40% net landed margin via ocean FBA consolidation',
    returnRate: '2.8%',
  },
  {
    id: 'copper-hydration-vessels',
    niche: 'Hammered Pure Copper Drinkware Sets',
    category: 'Kitchen & Brassware',
    searchVolume360d: '142,800',
    growthYoY: '+28%',
    avgPriceUsd: '$44.00',
    competition: 'Moderate',
    topKeywords: ['ayurvedic copper bottle', 'hammered copper mug set', 'pure copper pitcher'],
    exportAdvantage:
      'Moradabad brass and copper artisans lead global supply; giftable 2-pack bundles with care cards achieve high US repeat gifting.',
    estMarginNote: 'Est. 35%–42% net landed margin with compact FBA packaging',
    returnRate: '1.9%',
  },
  {
    id: 'herbal-scalp-oil',
    niche: 'Cold-Pressed Botanical Hair & Scalp Oils',
    category: 'Wellness & Ayurveda',
    searchVolume360d: '268,900',
    growthYoY: '+46%',
    avgPriceUsd: '$26.90',
    competition: 'Moderate',
    topKeywords: ['bhringraj hair oil', 'rosemary botanical scalp oil', 'natural hair growth serum'],
    exportAdvantage:
      'Clean-beauty US shoppers actively search Ayurvedic botanicals; FDA-compliant ingredient labeling unlocks Subscribe & Save reorders.',
    estMarginNote: 'Est. 38%–45% net landed margin with lightweight air-express FBA',
    returnRate: '1.6%',
  },
  {
    id: 'woven-jute-baskets',
    niche: 'Handwoven Jute & Seagrass Storage Baskets',
    category: 'Handicrafts & Decor',
    searchVolume360d: '119,400',
    growthYoY: '+22%',
    avgPriceUsd: '$36.80',
    competition: 'Low',
    topKeywords: ['woven laundry hamper', 'jute nursery basket', 'boho planter basket'],
    exportAdvantage:
      'West Bengal natural fiber weaves fit minimalist US interiors; collapsible flat-pack designs lower dimensional FBA shipping fees.',
    estMarginNote: 'Est. 29%–36% net landed margin when shipped flat-packed',
    returnRate: '2.1%',
  },
  {
    id: 'full-grain-weekender',
    niche: 'Full-Grain Buffalo Leather Travel Duffles',
    category: 'Leather & Apparel',
    searchVolume360d: '96,500',
    growthYoY: '+19%',
    avgPriceUsd: '$134.00',
    competition: 'Moderate',
    topKeywords: ['leather weekender bag', 'vintage cabin carry on', 'handcrafted leather duffle'],
    exportAdvantage:
      'Kanpur and Kolkata leather workshops deliver heirloom brass-hardware bags well below European heritage price points.',
    estMarginNote: 'Est. 30%–37% net landed margin at high average order value',
    returnRate: '3.2%',
  },
  {
    id: 'turmeric-adaptogen-gummies',
    niche: 'Standardized Ashwagandha & Curcumin Blends',
    category: 'Wellness & Ayurveda',
    searchVolume360d: '312,000',
    growthYoY: '+39%',
    avgPriceUsd: '$29.95',
    competition: 'Medium-High',
    topKeywords: ['ksm-66 ashwagandha', 'organic turmeric black pepper', 'daily stress support'],
    exportAdvantage:
      'India supplies core standardized botanical extracts globally; third-party US lab COA badges convert health-conscious buyers.',
    estMarginNote: 'Est. 34%–43% net landed margin with repeat monthly replenishment',
    returnRate: '1.4%',
  },
  {
    id: 'waffle-bath-towels',
    niche: 'Combed Cotton Waffle Spa Bath Towels',
    category: 'Home & Textiles',
    searchVolume360d: '158,600',
    growthYoY: '+31%',
    avgPriceUsd: '$49.50',
    competition: 'Low',
    topKeywords: ['waffle weave bath sheet', 'quick dry cotton towel', 'hotel spa towel set'],
    exportAdvantage:
      'Karur and Solapur mills produce lightweight quick-dry weaves that pack smaller and cut US FBA fulfillment weight tiers.',
    estMarginNote: 'Est. 31%–38% net landed margin per 2-piece bath set',
    returnRate: '2.3%',
  },
];

const CATEGORIES = [
  'All Categories',
  'Home & Textiles',
  'Kitchen & Brassware',
  'Wellness & Ayurveda',
  'Handicrafts & Decor',
  'Leather & Apparel',
] as const;

export const ProductOpportunityExplorerPage: React.FC<ProductOpportunityExplorerPageProps> = ({
  onBack,
  onStartSelling,
  onLogin,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Categories');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNicheId, setSelectedNicheId] = useState<string>(US_NICHE_OPPORTUNITIES[0].id);
  const [overviewModalOpen, setOverviewModalOpen] = useState(false);
  const [learnMoreModalOpen, setLearnMoreModalOpen] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [quoteImgFailed, setQuoteImgFailed] = useState(false);
  const [teamImgFailed, setTeamImgFailed] = useState(false);
  const [launchImgFailed, setLaunchImgFailed] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  const POE_FAQS = [
    {
      question: 'What are the best products to sell in US online stores?',
      answer:
        'Products that combine rising customer search demand with manageable competition and low return rates tend to perform best. Indian exporters frequently see strong traction in organic cotton home textiles, hammered copper/brass kitchenware, botanical personal care, woven home storage, and full-grain leather goods where local craftsmanship supports healthy margins.',
    },
    {
      question: 'How does Product Opportunity Explorer generate opportunities?',
      answer:
        'It groups millions of US shopper search queries and browse-to-purchase interactions into customer-need niches. Each niche surfaces 90-day and 360-day search volume growth, average selling prices, click share concentration, customer review themes, and unmet demand signals where conversion benchmarks show buyers want better options.',
    },
    {
      question: 'Can I request new metrics be added to Product Opportunity Explorer?',
      answer:
        'Yes. Inside Seller Central under Growth > Product Opportunity Explorer, sellers can use the in-dashboard feedback tool to suggest additional category filters, seasonal demand breakdowns, or margin benchmark fields for upcoming tool releases.',
    },
    {
      question: 'Are these product opportunities guaranteed to succeed?',
      answer:
        'No tool guarantees sales outcomes on its own. Product Opportunity Explorer equips you with quantitative demand, pricing, and customer review insights to reduce guesswork—while final results depend on product quality, US regulatory compliance, competitive landed pricing, listing clarity, and reliable FBA or FBM fulfillment.',
    },
  ];

  const [subscribeEmail, setSubscribeEmail] = useState('');
  const [subscribeError, setSubscribeError] = useState('');
  const [subscribeSuccess, setSubscribeSuccess] = useState(false);

  const filteredNiches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return US_NICHE_OPPORTUNITIES.filter((item) => {
      const catMatch = selectedCategory === 'All Categories' || item.category === selectedCategory;
      const queryMatch =
        !q ||
        item.niche.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.topKeywords.some((kw) => kw.toLowerCase().includes(q));
      return catMatch && queryMatch;
    });
  }, [selectedCategory, searchQuery]);

  const activeNiche =
    US_NICHE_OPPORTUNITIES.find((n) => n.id === selectedNicheId) ||
    filteredNiches[0] ||
    US_NICHE_OPPORTUNITIES[0];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = subscribeEmail.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setSubscribeError('Please enter a valid work or business email address.');
      return;
    }
    setSubscribeError('');
    setSubscribeSuccess(true);
    setSubscribeEmail('');
  };

  return (
    <div className="bg-white text-[#161E27]">
      {/* Subtle Return Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 h-11 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-slate-600 hover:text-[#FF6200] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to India-to-USA Global Selling Guide</span>
          </button>

          <span className="hidden sm:inline text-xs text-slate-500">
            Step 6 &middot; Manage Your Business Tools
          </span>
        </div>
      </div>

      {/* 1. Hero Split Matching Reference Screenshot */}
      <section className="pt-8 pb-12 md:pt-12 md:pb-16 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="md:col-span-6 lg:col-span-7">
              <p className="text-[13.5px] font-medium text-[#161E27]">
                Product Opportunity Explorer
              </p>

              <h1
                className="mt-3 font-display font-extrabold text-[#161E27] tracking-[-0.03em] leading-[1.03] max-w-[540px]"
                style={{ fontSize: 'clamp(2.15rem, 4.1vw, 3.55rem)', textWrap: 'balance' }}
              >
                Turn market gaps into growth opportunities
              </h1>

              <p className="mt-4 text-[15px] sm:text-[15.5px] text-[#334155] leading-[1.58] max-w-[500px]">
                Invest in new product ideas with confidence using exclusive product and purchasing
                insights to uncover opportunities with unmet customer demand and high sales
                potential.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollTo('niche-explorer')}
                  className="inline-flex items-center justify-center px-6 lg:px-7 py-3.5 text-[13.5px] lg:text-[14px] font-bold text-white bg-[#161E27] hover:bg-[#232F3E] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Start exploring product opportunities
                </button>

                <button
                  type="button"
                  onClick={() => setOverviewModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-6 lg:px-7 py-3.5 text-[13.5px] lg:text-[14px] font-bold text-[#161E27] bg-white border border-[#161E27] hover:bg-slate-50 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Watch overview</span>
                </button>
              </div>
            </div>

            {/* Right Warehouse Smartphone Visual Side-by-Side with Copy */}
            <div className="md:col-span-6 lg:col-span-5 flex justify-center md:justify-end">
              <div className="w-full max-w-[400px] lg:max-w-[460px]">
                <div className="rounded-2xl overflow-hidden bg-[#F7F5F0] shadow-[0_12px_32px_rgba(15,23,42,0.08)] aspect-[4/3] relative">
                  {!heroImgFailed ? (
                    <img
                      src={warehouseHeroImg}
                      alt="Seller in a fulfillment warehouse aisle holding a smartphone showing Product Opportunity Explorer demand metrics"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full object-cover object-[42%_center] scale-[1.06]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F7F5F0] to-[#EAE6DC]">
                      <BarChart3 className="w-10 h-10 text-[#FF6200] mb-3" aria-hidden="true" />
                      <p className="font-display font-bold text-lg text-[#161E27]">
                        Product Opportunity Explorer
                      </p>
                      <p className="text-sm text-slate-600 mt-1 max-w-xs">
                        Real-time US buyer search volume, niche growth trends, and price benchmarks.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Full-Width Warm Stone Stat Banner Directly Below Hero */}
      <section className="bg-[#F7F5F0] py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-y border-slate-200/70">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-display font-medium text-[19px] sm:text-[25px] text-[#161E27] leading-[1.35] tracking-[-0.015em]">
            New products launched using insights from Product Opportunity Explorer have{' '}
            <strong className="font-extrabold">2.5x higher sales potential</strong> in their first
            three months<sup className="text-[13px] font-bold ml-0.5">1</sup>
          </p>
        </div>
      </section>

      {/* 3. Why Product Opportunity Explorer? (6 Unboxed Line-Icon Pillars Matching Screenshots 1 & 2) */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
            <div>
              <h2
                className="font-display font-extrabold text-[#161E27] tracking-[-0.03em] leading-[1.06]"
                style={{ fontSize: 'clamp(2rem, 3.6vw, 2.75rem)', textWrap: 'balance' }}
              >
                Why Product Opportunity Explorer?
              </h2>
              <p className="mt-4 text-[15px] sm:text-[16px] text-[#334155] leading-[1.6] max-w-2xl">
                Product Opportunity Explorer is a tool that can help you avoid costly research or
                guesswork with exclusive US marketplace data and customer insights that identify
                market gaps and the products customers truly want.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setLearnMoreModalOpen(true)}
              className="inline-flex items-center justify-center px-6 py-2.5 text-[13.5px] font-bold text-[#161E27] bg-white border border-[#161E27] hover:bg-slate-50 rounded-full transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer"
            >
              Learn more
            </button>
          </div>

          <div className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {/* Item 1 */}
            <div>
              <div className="mb-5 text-[#161E27]">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M20 5V2M9.5 9.5L7.3 7.3M30.5 9.5L32.7 7.3M5 20H2M38 20H35"
                    stroke="#161E27"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M14.5 26.8C12.5 25 11.4 22.4 11.4 19.6C11.4 14.8 15.2 11 20 11C24.8 11 28.6 14.8 28.6 19.6C28.6 22.4 27.5 25 25.5 26.8C24.7 27.5 24.1 28.4 24.1 29.5H15.9C15.9 28.4 15.3 27.5 14.5 26.8Z"
                    stroke="#161E27"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M16.8 33H23.2M18.2 36H21.8"
                    stroke="#161E27"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h3 className="font-display font-extrabold text-[19px] text-[#161E27] leading-[1.22] tracking-[-0.015em]">
                Discover opportunities with high potential
              </h3>
              <p className="mt-3 text-[13.5px] sm:text-[14px] text-[#475569] leading-[1.6]">
                Increase your chances of launch success and steady sales by pursuing products with
                high customer demand and low competition.
              </p>
            </div>

            {/* Item 2 */}
            <div>
              <div className="mb-5 text-[#161E27]">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <circle cx="15" cy="14" r="4" stroke="#161E27" strokeWidth="2" />
                  <path
                    d="M8 26.5C8 23.2 11.1 21 15 21C16.8 21 18.4 21.5 19.6 22.3"
                    stroke="#161E27"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="25.5" cy="12.5" r="3.5" stroke="#161E27" strokeWidth="2" />
                  <path
                    d="M22.5 19C23.4 18.6 24.4 18.4 25.5 18.4C28.8 18.4 31.5 20.4 31.5 23.3"
                    stroke="#161E27"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M11 34L19 26.5L23.5 30L32 21.5M26.5 21.5H32V27"
                    stroke="#161E27"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="font-display font-extrabold text-[19px] text-[#161E27] leading-[1.22] tracking-[-0.015em]">
                Achieve more with fewer resources
              </h3>
              <p className="mt-3 text-[13.5px] sm:text-[14px] text-[#475569] leading-[1.6]">
                Avoid costly, time-consuming research with robust data and insights in one dashboard
                that can help you uncover untapped opportunities instantly.
              </p>
            </div>

            {/* Item 3 */}
            <div>
              <div className="mb-5 text-[#161E27]">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M7 9V31H33"
                    stroke="#161E27"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11 25L17.5 18.5L22.5 22L31 12.5"
                    stroke="#161E27"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M25.5 12.5H31V18"
                    stroke="#161E27"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="font-display font-extrabold text-[19px] text-[#161E27] leading-[1.22] tracking-[-0.015em]">
                Make smarter investment decisions
              </h3>
              <p className="mt-3 text-[13.5px] sm:text-[14px] text-[#475569] leading-[1.6]">
                Minimize uncertainty and the financial risk of unvalidated ideas with promising
                product opportunities that you can launch confidently and quickly.
              </p>
            </div>

            {/* Item 4 */}
            <div>
              <div className="mb-5 text-[#161E27]">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <circle cx="20" cy="11.5" r="5" stroke="#161E27" strokeWidth="2" />
                  <path
                    d="M18 11.5L19.4 12.9L22.2 10.1"
                    stroke="#161E27"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 21H31V33C31 33.8 30.3 34.5 29.5 34.5H10.5C9.7 34.5 9 33.8 9 33V21Z"
                    stroke="#161E27"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 21L6.5 16H14M31 21L33.5 16H26M20 21V34.5"
                    stroke="#161E27"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="font-display font-extrabold text-[19px] text-[#161E27] leading-[1.22] tracking-[-0.015em]">
                Reduce returns with in-demand products
              </h3>
              <p className="mt-3 text-[13.5px] sm:text-[14px] text-[#475569] leading-[1.6]">
                Tap into purchasing and returns insights to discover and launch high-quality products
                that address true customer demand.
              </p>
            </div>

            {/* Item 5 */}
            <div>
              <div className="mb-5 text-[#161E27]">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M15 9.5L18 8H22L25 9.5L28 12L26 15L24.5 14V23.5H15.5V14L14 15L12 12L15 9.5Z"
                    stroke="#161E27"
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7 26.5H17C18.5 26.5 19.6 27.6 19.6 29C19.6 29 24.5 27.5 28 27.2C29.4 27.1 30.5 28.2 30.5 29.5C30.5 30.6 29.8 31.6 28.7 31.9L20.5 34.2C19.1 34.6 17.6 34.5 16.3 33.9L7 29.8V26.5Z"
                    stroke="#161E27"
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="font-display font-extrabold text-[19px] text-[#161E27] leading-[1.22] tracking-[-0.015em]">
                Improve existing products, listings, or campaigns
              </h3>
              <p className="mt-3 text-[13.5px] sm:text-[14px] text-[#475569] leading-[1.6]">
                Dive into product performance and review insights to identify ways to improve your
                products, listings, or marketing strategies.
              </p>
            </div>

            {/* Item 6 */}
            <div>
              <div className="mb-5 text-[#161E27]">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <circle cx="17.5" cy="17.5" r="9.5" stroke="#161E27" strokeWidth="2" />
                  <circle cx="17.5" cy="17.5" r="5.8" stroke="#161E27" strokeWidth="1.6" />
                  <path
                    d="M24.5 24.5L33 33"
                    stroke="#161E27"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h3 className="font-display font-extrabold text-[19px] text-[#161E27] leading-[1.22] tracking-[-0.015em]">
                Optimize search terms for discoverability
              </h3>
              <p className="mt-3 text-[13.5px] sm:text-[14px] text-[#475569] leading-[1.6]">
                Identify the best search terms to boost discovery of your new products using product
                and category insights.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Editorial Brand Founder Quote Split Card Matching Screenshot 3 */}
      <section className="pb-16 lg:pb-20 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden bg-[#F7F5F0] grid grid-cols-1 md:grid-cols-12 items-stretch shadow-[0_8px_28px_rgba(15,23,42,0.05)]">
            {/* Left Full-Bleed Lifestyle Image */}
            <div className="md:col-span-5 relative min-h-[280px] sm:min-h-[340px] md:min-h-[420px] bg-[#E6E3DC]">
              {!quoteImgFailed ? (
                <img
                  src={quoteCoffeeImg}
                  alt="Specialty coffee brand founder pouring ground roast into a stainless steel outdoor percolator"
                  referrerPolicy="no-referrer"
                  onError={() => setQuoteImgFailed(true)}
                  className="w-full h-full object-cover md:absolute md:inset-0"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center bg-gradient-to-br from-[#232F3E] to-[#161E27] text-white">
                  <div>
                    <div className="font-display font-extrabold text-xl">LOGHAVEN COFFEE</div>
                    <p className="text-xs text-slate-300 mt-1">Specialty Outdoor Brews</p>
                  </div>
                </div>
              )}
            </div>

            {/* Right Warm-Stone Quote Panel */}
            <div className="md:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
              <div>
                {/* Mountain Emblem + Brand Wordmark */}
                <div className="inline-flex flex-col items-start text-[#161E27]">
                  <svg
                    width="44"
                    height="22"
                    viewBox="0 0 44 22"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 19L15 5L22 14L27 8L39 19H4Z"
                      stroke="#161E27"
                      strokeWidth="2.2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M11 11L15 13.5L18.5 11"
                      stroke="#161E27"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="mt-1 font-display font-extrabold text-xs tracking-[0.14em] uppercase text-[#161E27]">
                    LOGHAVEN
                  </span>
                </div>

                <blockquote className="mt-6 font-display font-medium text-[20px] sm:text-[25px] lg:text-[27px] text-[#161E27] leading-[1.32] tracking-[-0.015em]">
                  &ldquo;Getting insights from Opportunity Explorer into why customers are purchasing
                  has been incredibly helpful. We&apos;re able to drill down into unique aspects of
                  those insights, which has helped us identify adjacent categories and
                  products.&rdquo;
                </blockquote>
              </div>

              <div className="mt-8 flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-[#FF6200] shrink-0">
                  <img
                    src={quoteAvatarImg}
                    alt="Marcus Cole, Founder at Loghaven Coffee"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-display font-bold text-[14.5px] text-[#161E27]">
                    Marcus Cole
                  </div>
                  <div className="text-[12.5px] text-slate-600">Founder, Loghaven Coffee</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. How Product Opportunity Explorer Works (Sticky Left + 4 Numbered Steps Matching Screenshots 4 & 5) */}
      <section className="py-16 lg:py-20 bg-white border-t border-slate-100">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Sticky Left Heading + Warehouse Team Photo */}
            <div className="md:col-span-5 md:sticky md:top-28">
              <h2
                className="font-display font-extrabold text-[#161E27] tracking-[-0.03em] leading-[1.05]"
                style={{ fontSize: 'clamp(2rem, 3.6vw, 2.85rem)', textWrap: 'balance' }}
              >
                How Product Opportunity Explorer works
              </h2>

              <div className="mt-8 rounded-2xl overflow-hidden bg-[#F7F5F0] shadow-[0_10px_30px_rgba(15,23,42,0.07)] aspect-[10/11]">
                {!teamImgFailed ? (
                  <img
                    src="/assets/aistudio/image_d6b95aaf.png"
                    alt="Two e-commerce co-founders reviewing niche demand analytics on a monitor inside a warehouse"
                    referrerPolicy="no-referrer"
                    onError={() => setTeamImgFailed(true)}
                    className="w-full h-full object-cover object-[50%_46%] scale-[1.26]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-8 text-center bg-gradient-to-br from-[#F7F5F0] to-[#EAE6DC]">
                    <p className="font-display font-bold text-base text-[#161E27]">
                      4-Step Opportunity Research Workflow
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right 4 Numbered Steps */}
            <div className="md:col-span-7 space-y-11">
              {/* Step 1 */}
              <div className="flex items-start gap-5 sm:gap-6">
                <span className="w-9 h-9 rounded-full bg-[#F7F5F0] text-[#161E27] font-display font-bold text-[15px] flex items-center justify-center shrink-0 mt-0.5">
                  1
                </span>
                <div className="space-y-3 text-[14.5px] sm:text-[15px] text-[#334155] leading-[1.65]">
                  <h3 className="font-display font-extrabold text-[20px] sm:text-[22px] text-[#161E27] tracking-[-0.02em]">
                    Access the tool
                  </h3>
                  <p>
                    <button
                      type="button"
                      onClick={onStartSelling}
                      className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors cursor-pointer"
                    >
                      Sign up*
                    </button>{' '}
                    for a selling account or{' '}
                    <button
                      type="button"
                      onClick={onLogin}
                      className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors cursor-pointer"
                    >
                      log in
                    </button>{' '}
                    to Seller Central if you already have one.
                  </p>
                  <p>
                    In the main menu in Seller Central, select{' '}
                    <strong className="font-bold text-[#161E27]">Growth</strong>, then{' '}
                    <strong className="font-bold text-[#161E27]">
                      Product Opportunity Explorer
                    </strong>
                    .
                  </p>
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={onStartSelling}
                      className="inline-flex items-center gap-2 text-[14px] font-bold text-[#161E27] hover:text-[#FF6200] transition-colors group cursor-pointer"
                    >
                      <span>Sign up</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex items-start gap-5 sm:gap-6">
                <span className="w-9 h-9 rounded-full bg-[#F7F5F0] text-[#161E27] font-display font-bold text-[15px] flex items-center justify-center shrink-0 mt-0.5">
                  2
                </span>
                <div className="space-y-3 text-[14.5px] sm:text-[15px] text-[#334155] leading-[1.65]">
                  <h3 className="font-display font-extrabold text-[20px] sm:text-[22px] text-[#161E27] tracking-[-0.02em]">
                    Understand the different opportunities
                  </h3>
                  <p>
                    Product Opportunity Explorer primarily categorizes products within niches, which
                    represent specific customer needs. Niches are created by grouping search terms
                    based on the products customers view or purchase after searching. You can
                    uncover market demand trends for specific niches by browsing categories,
                    searching by keyword or product, or exploring recommended niches to find ones
                    that make sense for your business. The tool also surfaces opportunities with
                    unmet demand, which are collections of similar search terms that have lower
                    conversion rates than the benchmark, indicating high customer demand but low
                    competition. You can see the top unmet demand opportunities for your brand and
                    explore by category or keyword.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex items-start gap-5 sm:gap-6">
                <span className="w-9 h-9 rounded-full bg-[#F7F5F0] text-[#161E27] font-display font-bold text-[15px] flex items-center justify-center shrink-0 mt-0.5">
                  3
                </span>
                <div className="space-y-3 text-[14.5px] sm:text-[15px] text-[#334155] leading-[1.65]">
                  <h3 className="font-display font-extrabold text-[20px] sm:text-[22px] text-[#161E27] tracking-[-0.02em]">
                    Analyze the data
                  </h3>
                  <p>
                    Filter, sort, and explore data and trends for demand and purchasing behavior,
                    competition and saturation, search terms and volume, customer reviews, and
                    return activity. With this information, you can identify features customers
                    value or issues they have had with products, highlighting areas of unmet need
                    that can inform your product development and marketing strategies.
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex items-start gap-5 sm:gap-6">
                <span className="w-9 h-9 rounded-full bg-[#F7F5F0] text-[#161E27] font-display font-bold text-[15px] flex items-center justify-center shrink-0 mt-0.5">
                  4
                </span>
                <div className="space-y-3 text-[14.5px] sm:text-[15px] text-[#334155] leading-[1.65]">
                  <h3 className="font-display font-extrabold text-[20px] sm:text-[22px] text-[#161E27] tracking-[-0.02em]">
                    Inform your launches
                  </h3>
                  <p>
                    Use these learnings and product opportunities to develop brand new products or
                    upgrade your existing products with new features. You can also use the insights
                    to optimize your listings and advertising campaigns.
                  </p>
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => scrollTo('niche-explorer')}
                      className="inline-flex items-center gap-2 text-[14px] font-bold text-[#161E27] hover:text-[#FF6200] transition-colors group cursor-pointer"
                    >
                      <span>Start exploring product opportunities</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Interactive US Niche Opportunity Explorer Workbench */}
      <section id="niche-explorer" className="py-16 lg:py-20 bg-[#F7F5F0]/60 border-t border-slate-200/80 scroll-mt-24">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2
                className="font-display font-extrabold text-[#161E27] tracking-[-0.025em] leading-[1.1]"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', textWrap: 'balance' }}
              >
                Explore high-potential US customer niches
              </h2>
              <p className="mt-2.5 text-[15px] text-[#475569] max-w-2xl">
                Filter export-ready categories where Indian manufacturers and brand owners hold
                strong unit economics and rising US buyer demand.
              </p>
            </div>

            <div className="relative w-full md:w-72 shrink-0">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search product or keyword..."
                aria-label="Search US product niches"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF6200]/30 focus:border-[#FF6200]"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#161E27] text-white'
                      : 'bg-white text-[#334155] border border-slate-200 hover:border-slate-300 hover:text-[#161E27]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F7F5F0] border-b border-slate-200 text-[12px] font-bold text-[#161E27]">
                      <th className="py-3.5 px-4">Customer Niche</th>
                      <th className="py-3.5 px-3 text-right">Search Vol (360d)</th>
                      <th className="py-3.5 px-3 text-right">YoY</th>
                      <th className="py-3.5 px-4 text-right">Avg. Price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-[13.5px]">
                    {filteredNiches.length > 0 ? (
                      filteredNiches.map((item) => {
                        const isSelected = activeNiche.id === item.id;
                        return (
                          <tr
                            key={item.id}
                            onClick={() => setSelectedNicheId(item.id)}
                            className={`cursor-pointer transition-colors ${
                              isSelected ? 'bg-[#FFF7F0]' : 'hover:bg-slate-50/90'
                            }`}
                          >
                            <td className="py-3.5 px-4">
                              <div
                                className={`font-bold ${
                                  isSelected ? 'text-[#FF6200]' : 'text-[#161E27]'
                                }`}
                              >
                                {item.niche}
                              </div>
                              <div className="text-[11.5px] text-slate-500 mt-0.5">
                                {item.category} &middot; {item.competition} competition
                              </div>
                            </td>
                            <td className="py-3.5 px-3 text-right font-mono tabular-nums text-[#161E27]">
                              {item.searchVolume360d}
                            </td>
                            <td className="py-3.5 px-3 text-right font-mono tabular-nums font-bold text-emerald-700">
                              {item.growthYoY}
                            </td>
                            <td className="py-3.5 px-4 text-right font-mono tabular-nums font-semibold text-[#161E27]">
                              {item.avgPriceUsd}
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan={4} className="py-10 px-4 text-center text-sm text-slate-500">
                          No matching US niches found. Try clearing your keyword search or choosing
                          &ldquo;All Categories&rdquo;.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 shadow-sm">
              <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
                <span className="font-semibold text-[#FF6200]">Selected Niche Insights</span>
                <span>{activeNiche.category}</span>
              </div>

              <h3 className="mt-2 font-display font-extrabold text-[21px] text-[#161E27] leading-snug">
                {activeNiche.niche}
              </h3>

              <div className="mt-5 grid grid-cols-3 gap-3 py-4 border-y border-slate-200">
                <div>
                  <div className="text-[11px] text-slate-500">US Searches</div>
                  <div className="mt-0.5 font-mono tabular-nums text-base font-bold text-[#161E27]">
                    {activeNiche.searchVolume360d}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-500">360d Growth</div>
                  <div className="mt-0.5 font-mono tabular-nums text-base font-bold text-emerald-700">
                    {activeNiche.growthYoY}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-500">Return Rate</div>
                  <div className="mt-0.5 font-mono tabular-nums text-base font-bold text-[#161E27]">
                    {activeNiche.returnRate}
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-4 text-[13.5px] text-[#334155]">
                <div>
                  <div className="text-xs font-bold text-[#161E27] mb-1">
                    Top US Customer Search Terms
                  </div>
                  <p className="text-slate-700">{activeNiche.topKeywords.join(' · ')}</p>
                </div>

                <div>
                  <div className="text-xs font-bold text-[#161E27] mb-1">
                    India Export Advantage
                  </div>
                  <p className="leading-relaxed">{activeNiche.exportAdvantage}</p>
                </div>

                <div className="flex items-start gap-2 pt-1 text-xs font-semibold text-[#161E27]">
                  <CheckCircle2 className="w-4 h-4 text-[#FF6200] shrink-0 mt-0.5" />
                  <span>{activeNiche.estMarginNote}</span>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200">
                <button
                  type="button"
                  onClick={onStartSelling}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-[13.5px] font-bold text-[#161E27] bg-[#FF6200] hover:bg-[#E55800] rounded-full transition-colors cursor-pointer"
                >
                  <span>Start Launching in This Niche</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 7. Bottom Newsletter Subscribe Strip Matching Screenshot 5 */}
      <section className="py-12 lg:py-16 bg-white border-t border-slate-200/80">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <h2 className="font-display font-extrabold text-[22px] sm:text-[26px] text-[#161E27] tracking-[-0.02em]">
              Wondering what it&apos;s like to sell globally?
            </h2>

            {subscribeSuccess ? (
              <div className="inline-flex items-center gap-2.5 bg-[#F7F5F0] border border-emerald-200 rounded-xl px-5 py-3 text-sm font-medium text-[#161E27]">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                <span>
                  Subscribed! We&apos;ll send you India-to-USA opportunity highlights and Seller
                  Central tips.
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                noValidate
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto"
              >
                <div className="flex-1 sm:w-80">
                  <input
                    type="email"
                    value={subscribeEmail}
                    onChange={(e) => {
                      setSubscribeEmail(e.target.value);
                      if (subscribeError) setSubscribeError('');
                    }}
                    placeholder="Enter your email"
                    aria-label="Enter your email to subscribe"
                    className="w-full px-4 py-3.5 text-sm bg-[#F4F2ED] border border-transparent focus:border-[#161E27] focus:bg-white rounded-lg text-[#161E27] placeholder:text-slate-500 focus:outline-none transition-colors"
                  />
                  {subscribeError && (
                    <p className="mt-1.5 text-xs text-red-600 font-medium">{subscribeError}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-7 py-3.5 text-[14px] font-bold text-[#161E27] bg-[#FF6200] hover:bg-[#E55800] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Subscribe now
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 8. Frequently Asked Questions Accordion Matching Screenshot 1 */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className="font-display font-extrabold text-[#161E27] tracking-[-0.03em] leading-[1.08]"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', textWrap: 'balance' }}
          >
            Frequently Asked Questions
          </h2>

          <div className="mt-8 border-t border-slate-200 divide-y divide-slate-200">
            {POE_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-6 text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6200] rounded-sm"
                  >
                    <span className="text-[15.5px] sm:text-[16.5px] font-medium text-[#161E27] group-hover:text-[#FF6200] transition-colors">
                      {faq.question}
                    </span>
                    <span className="text-[#161E27] shrink-0">
                      {isOpen ? (
                        <Minus className="w-5 h-5" aria-hidden="true" />
                      ) : (
                        <Plus className="w-5 h-5" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-6 pr-8 text-[14.5px] text-[#475569] leading-[1.65] max-w-4xl">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Final Launch CTA Split Banner + Porch Visual Matching Screenshot 2 */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Copy & Sign Up CTA */}
            <div className="md:col-span-6">
              <h2
                className="font-display font-extrabold text-[#161E27] tracking-[-0.03em] leading-[1.03] max-w-[460px]"
                style={{ fontSize: 'clamp(2.2rem, 4.1vw, 3.45rem)', textWrap: 'balance' }}
              >
                Drive success with in-demand product launches
              </h2>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={onStartSelling}
                  className="inline-flex items-center justify-center px-8 py-3.5 text-[15px] font-bold text-[#161E27] bg-[#FF6200] hover:bg-[#E55800] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                >
                  Sign up*
                </button>
              </div>

              <p className="mt-4 text-[13px] text-[#161E27]">
                Unlock <strong className="font-bold">launch credits &amp; export guidance</strong>{' '}
                when scaling your Indian catalog to US buyers
              </p>
            </div>

            {/* Right Sunny Mustard-Door Porch Packages Photo */}
            <div className="md:col-span-6 flex justify-center md:justify-end">
              <div className="w-full max-w-[520px] rounded-2xl overflow-hidden bg-[#F7F5F0] shadow-[0_12px_32px_rgba(15,23,42,0.08)] aspect-[16/10] relative">
                {!launchImgFailed ? (
                  <img
                    src={explorerLaunchImg}
                    alt="Delivered export cartons neatly stacked beside a sunny yellow front porch door"
                    referrerPolicy="no-referrer"
                    onError={() => setLaunchImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F7F5F0] to-[#EAE6DC]">
                    <BarChart3 className="w-9 h-9 text-[#FF6200] mb-2" aria-hidden="true" />
                    <p className="font-display font-bold text-base text-[#161E27]">
                      Ready for US Customer Delivery
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 10. Clean Editorial Footnotes Directly Above Global Footer Matching Screenshot 3 */}
          <div className="mt-16 pt-8 border-t border-slate-100 space-y-2.5 text-[12px] text-slate-600 leading-relaxed">
            <p>
              *Professional global selling plans include cross-border launch tools and Seller Central
              access.{' '}
              <button
                type="button"
                onClick={() => setLearnMoreModalOpen(true)}
                className="underline underline-offset-2 text-[#161E27] hover:text-[#FF6200] font-medium transition-colors cursor-pointer"
              >
                Learn more
              </button>
            </p>
            <p>
              <sup>1</sup> Illustrative cross-border launch benchmark comparing data-validated
              catalog introductions against baseline catalog launches across an initial 90-day US
              storefront window.
            </p>
          </div>
        </div>
      </section>

      {/* Learn More Info Modal */}
      {learnMoreModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#161E27]/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="poe-learn-more-title"
          onClick={() => setLearnMoreModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 bg-[#161E27] text-white">
              <span className="text-xs font-bold uppercase tracking-wider text-[#FF6200]">
                Product Opportunity Explorer
              </span>
              <button
                type="button"
                onClick={() => setLearnMoreModalOpen(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <h4
                id="poe-learn-more-title"
                className="font-display font-extrabold text-xl text-[#161E27]"
              >
                Inside Seller Central Opportunity Data
              </h4>
              <p className="mt-1.5 text-sm text-slate-600">
                Included with a Professional global selling account at zero extra software fee.
              </p>
              <ul className="mt-5 space-y-3">
                {[
                  'Inspect niche search volume trends over 90-day and 360-day horizons.',
                  'View search click-through share, average selling prices, and return rates.',
                  'Analyze synthesized customer review positive & negative sentiment themes.',
                  'Track competitive launch density and Sponsored Products ad saturation before shipping stock from India.',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-[#161E27]">
                    <CheckCircle2 className="w-4 h-4 text-[#FF6200] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setLearnMoreModalOpen(false);
                    scrollTo('niche-explorer');
                  }}
                  className="text-xs font-bold text-[#161E27] hover:text-[#FF6200]"
                >
                  Try Live US Niche Explorer &rarr;
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLearnMoreModalOpen(false);
                    onStartSelling();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2 text-xs font-bold text-[#161E27] bg-[#FF6200] hover:bg-[#E55800] rounded-full transition-colors"
                >
                  <span>Sign up*</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Watch Overview Video Modal */}
      {overviewModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#161E27]/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="poe-overview-video-title"
          onClick={() => setOverviewModalOpen(false)}
        >
          <div
            className="w-full max-w-3xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 bg-[#161E27] text-white">
              <div className="flex items-center gap-2.5">
                <Play className="w-4 h-4 text-[#FF6200] fill-[#FF6200]" aria-hidden="true" />
                <h4
                  id="poe-overview-video-title"
                  className="text-sm font-bold text-white truncate"
                >
                  Product Opportunity Explorer — Overview Walkthrough
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setOverviewModalOpen(false)}
                aria-label="Close overview video"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full aspect-video bg-black">
              <iframe
                src="https://www.youtube.com/embed/GGLI_aIUO0M?autoplay=1&rel=0"
                title="Product Opportunity Explorer Overview"
                className="absolute inset-0 w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            <div className="px-5 sm:px-6 py-4 bg-[#F7F5F0] border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <a
                href="https://youtu.be/GGLI_aIUO0M?si=5EGCbbE-TtHvIs9l"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#161E27] hover:text-[#FF6200] underline underline-offset-2"
              >
                <span>Open directly on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setOverviewModalOpen(false);
                  onStartSelling();
                }}
                className="inline-flex items-center gap-2 px-5 py-2 text-xs font-bold text-[#161E27] bg-[#FF6200] hover:bg-[#E55800] rounded-full transition-colors"
              >
                <span>Create Seller Account</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
