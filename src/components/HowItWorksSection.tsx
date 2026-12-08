import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  ListPlus,
  PackageSearch,
  Plane,
  Play,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  X,
} from 'lucide-react';
import { LAUNCH_STEPS, LaunchStep } from '../data/globalSellingData';

interface HowItWorksSectionProps {
  onSelectStepModal: (step: LaunchStep) => void;
  onStartSelling: () => void;
  onOpenOpportunityExplorer?: () => void;
  onOpenAutomatePricing?: () => void;
}

const renderStepIcon = (iconName: LaunchStep['iconName']) => {
  const cls = 'w-4 h-4 text-[#FF6200] shrink-0';
  switch (iconName) {
    case 'package-search':
      return <PackageSearch className={cls} aria-hidden="true" />;
    case 'user-check':
      return <UserCheck className={cls} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'list-plus':
      return <ListPlus className={cls} aria-hidden="true" />;
    case 'plane':
      return <Plane className={cls} aria-hidden="true" />;
    case 'trending-up':
      return <TrendingUp className={cls} aria-hidden="true" />;
  }
};

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({
  onSelectStepModal,
  onStartSelling,
  onOpenOpportunityExplorer,
  onOpenAutomatePricing,
}) => {
  const [expandedIds, setExpandedIds] = useState<string[]>([]);
  const [activeVideoModal, setActiveVideoModal] = useState<
    null | 'configure-account' | 'enroll-brand' | 'build-listings' | 'intro-listing' | 'fba-works'
  >(null);

  const VIDEO_GUIDES = {
    'configure-account': {
      title: 'Configure your IndusBridge Seller Central account',
      youtubeId: 'qW06KfjRwEk',
      watchUrl: 'https://youtu.be/qW06KfjRwEk?si=KDuVPXZzSDqdJKW1',
      ctaLabel: 'Start Account Setup',
    },
    'enroll-brand': {
      title: 'Enroll your brand in Brand Registry',
      youtubeId: 'Mx5A2Z8tctM',
      watchUrl: 'https://youtu.be/Mx5A2Z8tctM?si=c89YIFqmQ4NS_bBf',
      ctaLabel: 'Start Brand Enrollment',
    },
    'build-listings': {
      title: 'Build International Listings',
      youtubeId: 'qW06KfjRwEk',
      watchUrl: 'https://youtu.be/qW06KfjRwEk?si=VzbEK81npkIVqhDL',
      ctaLabel: 'Start Listing Products',
    },
    'intro-listing': {
      title: 'Intro to listing products in our global store',
      youtubeId: 'GGLI_aIUO0M',
      watchUrl: 'https://youtu.be/GGLI_aIUO0M?si=5EGCbbE-TtHvIs9l',
      ctaLabel: 'Start Listing Products',
    },
    'fba-works': {
      title: 'How Fulfillment by Amazon (FBA) works',
      youtubeId: 'e3dUj98NovY',
      watchUrl: 'https://youtu.be/e3dUj98NovY?si=ZMmgZyImuENoww3s',
      ctaLabel: 'Explore Fulfillment Options',
    },
  } as const;

  const activeGuide = activeVideoModal ? VIDEO_GUIDES[activeVideoModal] : null;

  const [activeToolModal, setActiveToolModal] = useState<
    | null
    | 'opportunity-explorer'
    | 'automate-pricing'
    | 'currency-converter'
    | 'coupons-deals'
    | 'sponsored-products'
    | 'global-b2b'
    | 'new-seller-incentives'
  >(null);

  const MANAGEMENT_TOOLS = {
    'opportunity-explorer': {
      title: 'Product Opportunity Explorer',
      subtitle: 'Discover high-demand US niches before launching inventory',
      bullets: [
        'Analyze real US customer search volume, click-through share, and seasonal demand curves across categories.',
        'Spot underserved niches where Indian craftsmanship or manufacturing offers superior pricing or quality.',
        'Evaluate top-performing unit economics, average review counts, and return rates prior to shipping stock.',
      ],
    },
    'automate-pricing': {
      title: 'Automate Pricing',
      subtitle: 'Keep USD offers competitive automatically',
      bullets: [
        'Define minimum and maximum USD floor/ceiling prices so margins stay protected across FX shifts.',
        'Automatically match or beat Featured Offer thresholds without manual daily price checks.',
        'Apply separate pricing rules for FBA Prime-eligible SKUs versus merchant-fulfilled catalog items.',
      ],
    },
    'currency-converter': {
      title: 'Global Currency Converter',
      subtitle: 'Receive payouts directly in INR with transparent settlement',
      bullets: [
        'Connect your Indian business bank account directly without maintaining an overseas US bank entity.',
        'Convert USD, CAD, and MXN marketplace sales into automated INR bank disbursements.',
        'Download Foreign Inward Remittance Advice (FIRA) and e-BRC documentation for Indian GST & export compliance.',
      ],
    },
    'coupons-deals': {
      title: 'Coupons and Deals',
      subtitle: 'Drive discovery and conversion with targeted USD promotions',
      bullets: [
        'Launch percentage-off or dollar-off coupons displayed on Coupons pages, US search results, and product detail pages.',
        'Schedule Lightning Deals and 7-day promotional events ahead of high-traffic US shopping seasons like Prime Day and Black Friday.',
        'Set strict budget caps and SKU eligibility rules so promotional discounts stay aligned with landed export margins.',
      ],
    },
    'sponsored-products': {
      title: 'Sponsored Products',
      subtitle: 'Accelerate SKU visibility with cost-per-click (CPC) US ads',
      bullets: [
        'Create cost-per-click campaigns that surface your products in high-intent US shopping search results and detail pages.',
        'Start with automatic keyword targeting to gather US shopper search term data, then optimize high-converting exact-match bids.',
        'Pay only when shoppers click your ad, with daily campaign budgets and real-time ACoS/ROAS reporting.',
      ],
    },
    'global-b2b': {
      title: 'B2B Storefront',
      subtitle: 'Unlock bulk institutional orders with lower return rates',
      bullets: [
        'Offer tiered quantity discounts and wholesale pricing exclusively to verified US corporate, hospitality, and institutional buyers.',
        'Benefit from business buyers who typically place larger multi-unit orders with significantly lower return rates.',
        'Display verified business credentials and GST/export compliance profiles to win repeat procurement contracts.',
      ],
    },
    'new-seller-incentives': {
      title: 'New Seller Incentives',
      subtitle: 'Launch credits and fee rebates for eligible new US exporters',
      bullets: [
        'Qualify for promotional advertising credits, FBA fulfillment fee rebates, and global shipping credits upon brand enrollment.',
        'Offset initial product launch costs across Brand Registry, Sponsored Products, and first US inventory inbound shipments.',
        'Track milestone completion windows and claimable incentive balances directly inside Seller Central.',
      ],
    },
  } as const;

  const activeTool = activeToolModal ? MANAGEMENT_TOOLS[activeToolModal] : null;

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="how-it-works" className="mt-16 pt-14 border-t border-slate-200/80 scroll-mt-28">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <h2
          className="font-display font-extrabold text-[#161E27] tracking-[-0.03em] leading-[1.06]"
          style={{ fontSize: 'clamp(2rem, 3.6vw, 2.75rem)', textWrap: 'balance' }}
        >
          Ready to sell in the US?
        </h2>

        <button
          type="button"
          onClick={onStartSelling}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-[#161E27] bg-[#FF6200] hover:bg-[#E55800] rounded-full transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto min-h-[40px]"
        >
          <span>Start Selling</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Editorial 6-Step List Matching Reference Screenshot */}
      <div className="mt-10 space-y-12">
        {LAUNCH_STEPS.map((step, index) => {
          const isExpanded = expandedIds.includes(step.id);
          const stepNum = index + 1;

          return (
            <article
              key={step.id}
              id={step.id}
              data-step-anchor={step.id}
              className="scroll-mt-32"
            >
              <h3 className="font-display font-extrabold text-[23px] sm:text-[27px] text-[#161E27] tracking-[-0.025em] leading-tight">
                Step {stepNum}: {step.title}
              </h3>

              <div className="mt-4 space-y-4 text-[14px] sm:text-[15px] text-[#334155] leading-[1.65] max-w-[760px]">
                {stepNum === 1 ? (
                  <>
                    <p>
                      When choosing products to sell in the US, start by reviewing{' '}
                      <button
                        type="button"
                        onClick={() => scrollTo('requirements')}
                        className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                      >
                        US taxes and regulations
                      </button>
                      . You should also verify marketplace requirements for{' '}
                      <button
                        type="button"
                        onClick={() => scrollTo('requirements')}
                        className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                      >
                        product compliance, safety, and listing
                      </button>
                      . Use our{' '}
                      <button
                        type="button"
                        onClick={() => scrollTo('requirements')}
                        className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                      >
                        export readiness checklist
                      </button>{' '}
                      to navigate documentation requirements and prepare compliant paperwork before shipping.
                    </p>

                    <p>
                      Next, explore{' '}
                      <button
                        type="button"
                        onClick={() => scrollTo('stats')}
                        className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                      >
                        popular US product categories
                      </button>
                      . Strong Indian export categories include Kitchen, Home Textiles, Beauty,
                      Luggage, and Furniture. Note that while many categories are open to new
                      sellers, some require a{' '}
                      <button
                        type="button"
                        onClick={() => scrollTo('faq')}
                        className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                      >
                        professional selling plan
                      </button>
                      , some{' '}
                      <button
                        type="button"
                        onClick={() => scrollTo('faq')}
                        className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                      >
                        require category approval
                      </button>
                      , and restricted items cannot be sold cross-border.
                    </p>

                    <p>
                      If a product belongs to an existing trademarked brand, your ability to list
                      and sell it in US stores will depend on your authorized relationship with the
                      brand owner.
                    </p>
                  </>
                ) : stepNum === 2 ? (
                  <>
                    <p>
                      To sell from India to the US, create a{' '}
                      <button
                        type="button"
                        onClick={() => scrollTo('requirements')}
                        className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                      >
                        North America unified selling profile
                      </button>
                      . You&apos;ll be able to use one international dashboard to{' '}
                      <button
                        type="button"
                        onClick={() => scrollTo('benefits')}
                        className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                      >
                        sell in the US, plus Canada and Mexico
                      </button>
                      .
                    </p>

                    <div className="pt-2">
                      <h4 className="font-display font-extrabold text-[18px] sm:text-[20px] text-[#161E27] tracking-[-0.015em]">
                        Collect required materials
                      </h4>
                      <p className="mt-1.5 text-[14px] text-[#334155]">
                        Before creating your international selling account, make sure you have the
                        following:
                      </p>

                      <ul className="mt-4 list-disc pl-6 space-y-2.5 text-[14px] text-[#334155]">
                        <li>PAN Card and Government-issued ID, like a passport</li>
                        <li>Mobile phone number</li>
                        <li>Business email address</li>
                        <li>Internationally chargeable credit or debit card</li>
                        <li>
                          Bank account and payout routing details{' '}
                          <button
                            type="button"
                            onClick={() => scrollTo('faq')}
                            className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                          >
                            Learn more
                          </button>
                        </li>
                        <li>Business license or registration (GST, Incorporation, or Udyam)</li>
                        <li>
                          Proof of registered address in India dated from the last 180 days, like a
                          bank account or credit card statement
                        </li>
                        <li>Tax information (IEC, GSTIN, and US W-8BEN declaration)</li>
                        <li>Product details (HS export codes and GS1 barcodes)</li>
                      </ul>

                      <div className="mt-5">
                        <button
                          type="button"
                          onClick={() => scrollTo('requirements')}
                          className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#161E27] hover:text-[#FF6200] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6200] rounded-sm"
                        >
                          <span>See interactive registration requirements checklist</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {/* Create your account subsection matching reference screenshot */}
                    <div className="pt-5">
                      <h4 className="font-display font-extrabold text-[19px] sm:text-[22px] text-[#161E27] tracking-[-0.02em]">
                        Create your account
                      </h4>
                      <p className="mt-1.5 text-[14px] text-[#334155]">
                        We&apos;ll guide you through account creation step-by-step. You&apos;ll
                        provide information about yourself and your business.
                      </p>

                      <div className="mt-4">
                        <button
                          type="button"
                          onClick={() => onSelectStepModal(step)}
                          className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#161E27] hover:text-[#FF6200] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6200] rounded-sm"
                        >
                          <span>Learn more about creating a selling account</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-6 rounded-xl border border-slate-300/90 overflow-x-auto bg-white">
                        <table className="w-full min-w-[540px] border-collapse text-left text-[13px] sm:text-[13.5px] text-[#161E27]">
                          <thead>
                            <tr className="border-b border-slate-300/90">
                              <th
                                scope="col"
                                className="w-[46%] px-5 py-4 font-bold text-[#161E27] border-r border-slate-300/90 align-top"
                              >
                                Account status
                              </th>
                              <th
                                scope="col"
                                className="w-[54%] px-5 py-4 font-bold text-[#161E27] align-top"
                              >
                                How to create a North America account
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-300/90">
                            <tr>
                              <td className="px-5 py-4 border-r border-slate-300/90 align-middle text-[#334155]">
                                Have a selling account for another international store
                              </td>
                              <td className="px-5 py-4 align-middle text-[#334155] leading-relaxed">
                                Visit your{' '}
                                <button
                                  type="button"
                                  onClick={onStartSelling}
                                  className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] transition-colors"
                                >
                                  Sell Globally
                                </button>{' '}
                                dashboard and create your North America unified profile from the{' '}
                                <strong className="font-bold text-[#161E27]">Americas tab</strong>.
                              </td>
                            </tr>
                            <tr>
                              <td className="px-5 py-4 border-r border-slate-300/90 align-middle text-[#334155]">
                                Don&apos;t have a selling account and only want to sell in the
                                Americas
                              </td>
                              <td className="px-5 py-4 align-middle text-[#334155] leading-relaxed">
                                <button
                                  type="button"
                                  onClick={onStartSelling}
                                  className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] transition-colors text-left"
                                >
                                  Sign up for a North America unified account
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td className="px-5 py-4 border-r border-slate-300/90 align-middle text-[#334155]">
                                Don&apos;t have a selling account and want to sell in India and the
                                Americas
                              </td>
                              <td className="px-5 py-4 align-middle text-[#334155] leading-relaxed">
                                <button
                                  type="button"
                                  onClick={onStartSelling}
                                  className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] transition-colors text-left"
                                >
                                  Sign up for an India account
                                </button>
                                . Then visit your{' '}
                                <button
                                  type="button"
                                  onClick={onStartSelling}
                                  className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] transition-colors"
                                >
                                  Sell Globally
                                </button>{' '}
                                dashboard and create your North America unified profile from the{' '}
                                <strong className="font-bold text-[#161E27]">Americas tab</strong>.
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Verify your identity */}
                    <div className="pt-6">
                      <h4 className="font-display font-extrabold text-[19px] sm:text-[22px] text-[#161E27] tracking-[-0.02em]">
                        Verify your identity
                      </h4>
                      <p className="mt-1.5 text-[14px] text-[#334155]">
                        In many cases, you&apos;ll need to verify your identity using a scheduled or
                        instant video call. Bring your government-issued ID and proof of residential
                        address.
                      </p>
                    </div>

                    {/* Configure your account */}
                    <div className="pt-4">
                      <h4 className="font-display font-extrabold text-[19px] sm:text-[22px] text-[#161E27] tracking-[-0.02em]">
                        Configure your account
                      </h4>
                      <p className="mt-1.5 text-[14px] text-[#334155]">
                        After creating a selling account, you should confirm and configure settings
                        for your business, including preferences for shipping and returns. You&apos;ll
                        also complete a tax interview, which will create the appropriate tax form on
                        your behalf.
                      </p>

                      {/* Illustrated Video Walkthrough Card */}
                      <button
                        type="button"
                        onClick={() => setActiveVideoModal('configure-account')}
                        aria-label="Play video walkthrough: Configure your IndusBridge Seller Central account (12:05)"
                        className="mt-6 w-full rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_28px_rgba(15,23,42,0.07)] hover:-translate-y-1 hover:border-[#FF6200] hover:ring-2 hover:ring-[#FF6200]/20 hover:shadow-[0_18px_40px_rgba(255,98,0,0.16),0_8px_20px_rgba(15,23,42,0.08)] transition-all duration-200 ease-out overflow-hidden flex flex-col sm:flex-row text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6200]"
                      >
                        <div className="sm:w-[44%] min-h-[200px] sm:min-h-[230px] relative bg-[#E6E2D8] overflow-hidden shrink-0">
                          <svg
                            viewBox="0 0 360 240"
                            className="w-full h-full object-cover block transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                            aria-hidden="true"
                          >
                            {/* Office wall & warm architectural bands */}
                            <rect width="360" height="240" fill="#E6E2D8" />
                            <rect x="0" y="0" width="360" height="196" fill="#DDD8CB" />
                            <rect x="0" y="196" width="360" height="44" fill="#CFC9BA" />
                            {/* Translucent studio wall panels */}
                            <rect x="44" y="10" width="66" height="46" rx="2" fill="#F8F7F2" />
                            <rect x="130" y="10" width="66" height="46" rx="2" fill="#F8F7F2" />
                            {/* Floor reflection shadow */}
                            <ellipse cx="180" cy="212" rx="145" ry="12" fill="#C2BCA9" opacity="0.55" />

                            {/* Background right chair */}
                            <rect x="292" y="114" width="44" height="36" rx="10" fill="#1E293B" />
                            <rect x="298" y="158" width="44" height="10" rx="5" fill="#1E293B" />
                            <rect x="318" y="168" width="6" height="32" fill="#94A3B8" />
                            <path d="M298 202 L344 202" stroke="#64748B" strokeWidth="5" strokeLinecap="round" />
                            <circle cx="301" cy="208" r="4" fill="#1E293B" />
                            <circle cx="341" cy="208" r="4" fill="#1E293B" />

                            {/* Left office chair behind entrepreneur */}
                            <rect x="12" y="146" width="48" height="10" rx="5" fill="#334155" />
                            <rect x="12" y="108" width="12" height="42" rx="6" fill="#1E293B" />
                            <rect x="33" y="156" width="5" height="40" fill="#94A3B8" />
                            <path d="M16 198 L56 198" stroke="#475569" strokeWidth="4" strokeLinecap="round" />

                            {/* Center frosted glass desk divider */}
                            <rect x="190" y="62" width="10" height="150" rx="3" fill="#F1EFE8" />

                            {/* Minimalist workstation desk */}
                            <rect x="86" y="116" width="104" height="8" rx="3" fill="#94A3B8" />
                            <rect x="136" y="124" width="6" height="86" fill="#64748B" />
                            <rect x="116" y="206" width="46" height="5" rx="2.5" fill="#475569" />

                            {/* Laptop on desk */}
                            <polygon points="104,116 144,116 154,94 116,94" fill="#334155" />
                            <rect x="92" y="113" width="38" height="3" rx="1.5" fill="#475569" />

                            {/* Entrepreneur seated working */}
                            {/* Hair bun & head */}
                            <circle cx="62" cy="52" r="10" fill="#161E27" />
                            <circle cx="57" cy="66" r="13" fill="#8C583A" />
                            <path
                              d="M44 64 C44 54, 70 54, 70 66 C65 61, 51 61, 44 64 Z"
                              fill="#161E27"
                            />
                            {/* Earring */}
                            <polygon points="48,73 43,82 52,82" fill="#EAB308" />

                            {/* Green sweater torso & arm */}
                            <path
                              d="M36 82 C46 77, 66 78, 72 90 L86 112 L74 118 L54 118 L34 118 C28 106, 28 90, 36 82 Z"
                              fill="#00A859"
                            />
                            {/* Extended forearm & hand to laptop */}
                            <path
                              d="M62 104 L98 110 L98 116 L58 114 Z"
                              fill="#008F4B"
                            />
                            <ellipse cx="102" cy="113" rx="6" ry="3.5" fill="#8C583A" />

                            {/* Navy trousers & shoes */}
                            <path
                              d="M32 118 L72 118 L92 146 L76 196 L56 196 L56 152 L34 152 Z"
                              fill="#0F3C8A"
                            />
                            <path
                              d="M72 118 L98 144 L94 196 L76 196 L80 150 L62 138 Z"
                              fill="#1649A3"
                            />
                            <path
                              d="M52 196 L78 196 C82 204, 78 210, 62 210 L50 210 Z"
                              fill="#161E27"
                            />
                            <path
                              d="M74 196 L98 196 C103 204, 100 210, 84 210 L72 210 Z"
                              fill="#161E27"
                            />
                          </svg>

                          {/* Centered Circular Play Overlay */}
                          <div className="absolute inset-0 flex items-center justify-center bg-slate-900/5 group-hover:bg-slate-900/15 transition-colors duration-200">
                            <span className="w-14 h-14 rounded-full bg-[#232F3E]/85 group-hover:bg-[#FF6200] group-hover:scale-110 transition-all duration-200 flex items-center justify-center shadow-lg">
                              <Play className="w-6 h-6 fill-white text-white ml-0.5" aria-hidden="true" />
                            </span>
                          </div>
                        </div>

                        <div className="sm:w-[56%] p-6 sm:p-8 flex flex-col justify-center bg-white group-hover:bg-[#FFF9F4] transition-colors duration-200">
                          <div className="inline-flex items-center gap-2.5">
                            <span className="px-2 py-0.5 rounded bg-[#FFF1E8] text-[#FF6200] group-hover:bg-[#FF6200] group-hover:text-white text-xs font-semibold transition-colors duration-200">
                              Video
                            </span>
                            <span className="text-xs font-medium text-[#FF6200] font-mono">
                              12:05
                            </span>
                          </div>

                          <h5 className="mt-3 font-display font-extrabold text-[19px] sm:text-[22px] text-[#161E27] leading-[1.25] tracking-[-0.02em] group-hover:text-[#FF6200] transition-colors">
                            Configure your IndusBridge Seller Central account
                          </h5>

                          <p className="mt-2.5 text-[13.5px] sm:text-[14px] text-[#475569] leading-[1.6]">
                            Find out how to configure settings for your Seller Central account, and
                            how to complete or update your account information.
                          </p>
                        </div>
                      </button>
                    </div>
                  </>
                ) : stepNum === 3 ? (
                  <>
                    <p>
                      If you&apos;re new to global selling and are the rights owner for an eligible
                      brand, we recommend enrolling it in{' '}
                      <button
                        type="button"
                        onClick={() => scrollTo('benefits')}
                        className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                      >
                        Brand Registry
                      </button>{' '}
                      before you list your products. Brand Registry is free and provides sellers with
                      a suite of additional selling benefits and protection tools, including{' '}
                      <button
                        type="button"
                        onClick={() => scrollTo('benefits')}
                        className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                      >
                        A+ Content
                      </button>
                      ,{' '}
                      <button
                        type="button"
                        onClick={() => scrollTo('benefits')}
                        className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                      >
                        Brand Analytics
                      </button>
                      , and{' '}
                      <button
                        type="button"
                        onClick={() => scrollTo('benefits')}
                        className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                      >
                        Manage Your Experiments
                      </button>
                      .
                    </p>

                    <p>You only need to meet two basic requirements to enroll:</p>

                    <ul className="list-disc pl-6 space-y-2.5 text-[14px] text-[#334155]">
                      <li>
                        <strong className="font-bold text-[#161E27]">Brand name and logo:</strong>{' '}
                        Have a logo that includes your brand name permanently affixed to your products
                        or packaging.
                      </li>
                      <li>
                        <strong className="font-bold text-[#161E27]">Trademark:</strong> Have a
                        pending or registered trademark for your brand name or logo that&apos;s
                        issued by the designated government trademark office of a country with an
                        eligible store (such as India&apos;s CGPDTM or the USPTO).
                      </li>
                    </ul>

                    <p>
                      After a single country&apos;s trademark has been approved by Brand Registry,
                      you&apos;ll have a global brand profile that can be used across international
                      storefronts worldwide.
                    </p>

                    {/* Illustrated Brand Registry Video Card */}
                    <button
                      type="button"
                      onClick={() => setActiveVideoModal('enroll-brand')}
                      aria-label="Play video walkthrough: Enroll your brand in Brand Registry (11:10)"
                      className="mt-6 w-full rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_28px_rgba(15,23,42,0.07)] hover:-translate-y-1 hover:border-[#FF6200] hover:ring-2 hover:ring-[#FF6200]/20 hover:shadow-[0_18px_40px_rgba(255,98,0,0.16),0_8px_20px_rgba(15,23,42,0.08)] transition-all duration-200 ease-out overflow-hidden flex flex-col sm:flex-row text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6200]"
                    >
                      <div className="sm:w-[44%] min-h-[200px] sm:min-h-[230px] relative bg-[#ECEAE4] overflow-hidden shrink-0">
                        <svg
                          viewBox="0 0 360 240"
                          className="w-full h-full object-cover block transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                          aria-hidden="true"
                        >
                          {/* Studio background & soft light windows */}
                          <rect width="360" height="240" fill="#ECEAE4" />
                          <rect x="24" y="28" width="128" height="106" rx="2" fill="#F5F3EE" />
                          <rect x="172" y="28" width="128" height="106" rx="2" fill="#F5F3EE" />

                          {/* Left indoor botanical plant */}
                          <path d="M18 228 L8 128 L20 156 L26 110 L36 164 L44 134 L34 228 Z" fill="#C4BFB3" />

                          {/* Chair behind brand owner */}
                          <rect x="268" y="138" width="54" height="72" rx="16" fill="#D5D0C3" />

                          {/* Brand owner seated working */}
                          <circle cx="242" cy="116" r="16" fill="#161E27" />
                          <circle cx="236" cy="122" r="15" fill="#F4C7A1" />
                          <path d="M222 118 C222 106, 250 105, 252 120 C244 114, 232 114, 222 118 Z" fill="#161E27" />
                          <path d="M214 148 C224 136, 254 136, 266 154 L276 206 L216 206 L212 182 Z" fill="#00A859" />
                          {/* Arm & hand on keyboard */}
                          <path d="M224 164 L182 198 L194 206 L236 180 Z" fill="#008F4B" />
                          <ellipse cx="174" cy="202" rx="14" ry="6" fill="#F4C7A1" />
                          <ellipse cx="222" cy="202" rx="10" ry="5" fill="#F4C7A1" />

                          {/* Coffee cup on desk */}
                          <rect x="308" y="168" width="22" height="36" rx="2" fill="#94A3B8" />
                          <rect x="306" y="164" width="26" height="6" rx="2" fill="#334155" />
                          <rect x="308" y="178" width="22" height="12" fill="#1E293B" />

                          {/* Computer monitor & keyboard */}
                          <polygon points="84,92 178,100 178,176 84,180" fill="#1E293B" />
                          <polygon points="104,174 128,174 138,204 94,204" fill="#334155" />
                          <circle cx="116" cy="188" r="4" fill="#FFFFFF" />
                          <rect x="136" y="198" width="76" height="8" rx="3" fill="#1E293B" />

                          {/* Wooden desk surface */}
                          <rect x="64" y="204" width="286" height="36" fill="#8C5A3C" />
                          <rect x="64" y="204" width="286" height="6" fill="#74482E" />

                          {/* Floating bright orange Enroll pill & click cursor */}
                          <rect x="108" y="42" width="96" height="32" rx="16" fill="#FF6200" />
                          <text
                            x="156"
                            y="63"
                            textAnchor="middle"
                            fill="#FFFFFF"
                            fontSize="15"
                            fontWeight="700"
                            fontFamily="system-ui, sans-serif"
                          >
                            Enroll
                          </text>
                          <path d="M180 34 L188 28 M188 42 L196 36" stroke="#FF6200" strokeWidth="2.5" strokeLinecap="round" />
                          <path d="M108 78 L116 84" stroke="#FF6200" strokeWidth="2.5" strokeLinecap="round" />
                          {/* Mouse cursor clicking Enroll */}
                          <polygon
                            points="186,62 186,92 194,85 201,96 205,94 198,83 207,81"
                            fill="#161E27"
                            stroke="#FFFFFF"
                            strokeWidth="2"
                            strokeLinejoin="round"
                          />
                        </svg>

                        {/* Centered Circular Play Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center bg-slate-900/5 group-hover:bg-slate-900/15 transition-colors duration-200">
                          <span className="w-14 h-14 rounded-full bg-[#232F3E]/85 group-hover:bg-[#FF6200] group-hover:scale-110 transition-all duration-200 flex items-center justify-center shadow-lg">
                            <Play className="w-6 h-6 fill-white text-white ml-0.5" aria-hidden="true" />
                          </span>
                        </div>
                      </div>

                      <div className="sm:w-[56%] p-6 sm:p-8 flex flex-col justify-center bg-white group-hover:bg-[#FFF9F4] transition-colors duration-200">
                        <div className="inline-flex items-center gap-2.5">
                          <span className="px-2 py-0.5 rounded bg-[#FFF1E8] text-[#FF6200] group-hover:bg-[#FF6200] group-hover:text-white text-xs font-semibold transition-colors duration-200">
                            Video
                          </span>
                          <span className="text-xs font-medium text-[#FF6200] font-mono">
                            11:10
                          </span>
                        </div>

                        <h5 className="mt-3 font-display font-extrabold text-[19px] sm:text-[22px] text-[#161E27] leading-[1.25] tracking-[-0.02em] group-hover:text-[#FF6200] transition-colors">
                          Enroll your brand in Brand Registry
                        </h5>

                        <p className="mt-2.5 text-[13.5px] sm:text-[14px] text-[#475569] leading-[1.6]">
                          Review requirements and get step-by-step guidance on enrolling a brand in
                          Brand Registry.
                        </p>
                      </div>
                    </button>

                    {/* Warm Stone Brand Protection Statement Banner */}
                    <div className="mt-8 bg-[#F7F5F0] rounded-2xl px-6 sm:px-10 py-6 sm:py-7 text-center">
                      <p className="font-display font-medium text-[18px] sm:text-[21px] text-[#161E27] leading-[1.4] tracking-[-0.015em] max-w-2xl mx-auto">
                        Proactive Brand Registry controls help detect and block unauthorized product
                        listings before they reach buyers across US and global stores.
                      </p>
                    </div>
                  </>
                ) : stepNum === 4 ? (
                  <>
                    <p>Ready to list products in our US store?</p>

                    <p>
                      If you already sell in another global store, you can use the{' '}
                      <button
                        type="button"
                        onClick={() => setActiveVideoModal('build-listings')}
                        className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                      >
                        Build International Listings
                      </button>{' '}
                      tool to list your products across{' '}
                      <button
                        type="button"
                        onClick={() => scrollTo('stats')}
                        className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                      >
                        US Storefront
                      </button>
                      , as well as{' '}
                      <button
                        type="button"
                        onClick={() => scrollTo('benefits')}
                        className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                      >
                        Canada
                      </button>
                      ,{' '}
                      <button
                        type="button"
                        onClick={() => scrollTo('benefits')}
                        className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                      >
                        Mexico
                      </button>
                      , and{' '}
                      <button
                        type="button"
                        onClick={() => scrollTo('benefits')}
                        className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                      >
                        Brazil
                      </button>
                      .
                    </p>

                    <div>
                      <button
                        type="button"
                        onClick={() => onSelectStepModal(step)}
                        className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#161E27] hover:text-[#FF6200] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6200] rounded-sm"
                      >
                        <span>Learn more</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    {/* Illustrated Build International Listings Video Card */}
                    <button
                      type="button"
                      onClick={() => setActiveVideoModal('build-listings')}
                      aria-label="Play video walkthrough: Build International Listings (5:12)"
                      className="mt-6 w-full rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_28px_rgba(15,23,42,0.07)] hover:-translate-y-1 hover:border-[#FF6200] hover:ring-2 hover:ring-[#FF6200]/20 hover:shadow-[0_18px_40px_rgba(255,98,0,0.16),0_8px_20px_rgba(15,23,42,0.08)] transition-all duration-200 ease-out overflow-hidden flex flex-col sm:flex-row text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6200]"
                    >
                      <div className="sm:w-[44%] min-h-[200px] sm:min-h-[230px] relative bg-[#E6E3DC] overflow-hidden shrink-0">
                        <svg
                          viewBox="0 0 360 240"
                          className="w-full h-full object-cover block transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                          aria-hidden="true"
                        >
                          {/* Studio walls & desk reflection */}
                          <rect width="360" height="240" fill="#E6E3DC" />
                          <rect x="0" y="182" width="360" height="58" fill="#DCD8CF" />

                          {/* Office chair behind seller */}
                          <rect x="26" y="164" width="44" height="54" rx="14" fill="#1E293B" />

                          {/* Workstation desk & stand */}
                          <rect x="192" y="190" width="136" height="10" rx="3" fill="#94A3B8" />
                          <rect x="256" y="200" width="8" height="40" fill="#64748B" />
                          <rect x="242" y="218" width="54" height="10" rx="2" fill="#475569" />

                          {/* Open dark laptop */}
                          <polygon points="222,190 278,190 296,134 242,134" fill="#334155" />
                          <rect x="192" y="186" width="54" height="4" rx="2" fill="#1E293B" />

                          {/* Seated seller with natural curly hair, sky-blue top, and orange pants */}
                          {/* Hair */}
                          <circle cx="102" cy="70" r="24" fill="#161E27" />
                          <circle cx="88" cy="60" r="12" fill="#161E27" />
                          <circle cx="116" cy="58" r="11" fill="#161E27" />
                          <circle cx="122" cy="74" r="10" fill="#161E27" />
                          {/* Head & yellow triangle earring */}
                          <circle cx="110" cy="84" r="16" fill="#A06745" />
                          <path d="M94 82 C96 68, 122 68, 124 84 C115 76, 102 76, 94 82 Z" fill="#161E27" />
                          <polygon points="98,92 94,100 102,100" fill="#FACC15" />

                          {/* Sky-blue patterned top */}
                          <path
                            d="M72 110 C82 100, 122 100, 134 114 L152 178 L72 184 C62 158, 62 128, 72 110 Z"
                            fill="#60A5FA"
                          />
                          {/* Subtle white dot accents on top */}
                          <circle cx="88" cy="134" r="2" fill="#E0F2FE" />
                          <circle cx="112" cy="126" r="2" fill="#E0F2FE" />
                          <circle cx="98" cy="154" r="2" fill="#E0F2FE" />
                          <circle cx="124" cy="148" r="2" fill="#E0F2FE" />
                          <circle cx="84" cy="168" r="2" fill="#E0F2FE" />

                          {/* Extended arm & hand typing on laptop */}
                          <path d="M126 124 L182 176 L172 188 L114 148 Z" fill="#3B82F6" />
                          <ellipse cx="192" cy="182" rx="14" ry="7" fill="#A06745" />

                          {/* Bright orange trousers */}
                          <path
                            d="M68 184 L156 178 L184 218 L184 240 L54 240 Z"
                            fill="#FF6200"
                          />
                          <path
                            d="M92 204 L154 200"
                            stroke="#EA580C"
                            strokeWidth="4"
                            strokeLinecap="round"
                          />
                        </svg>

                        {/* Centered Circular Play Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center bg-slate-900/5 group-hover:bg-slate-900/15 transition-colors duration-200">
                          <span className="w-14 h-14 rounded-full bg-[#232F3E]/85 group-hover:bg-[#FF6200] group-hover:scale-110 transition-all duration-200 flex items-center justify-center shadow-lg">
                            <Play className="w-6 h-6 fill-white text-white ml-0.5" aria-hidden="true" />
                          </span>
                        </div>
                      </div>

                      <div className="sm:w-[56%] p-6 sm:p-8 flex flex-col justify-center bg-white group-hover:bg-[#FFF9F4] transition-colors duration-200">
                        <div className="inline-flex items-center gap-2.5">
                          <span className="px-2 py-0.5 rounded bg-[#FFF1E8] text-[#FF6200] group-hover:bg-[#FF6200] group-hover:text-white text-xs font-semibold transition-colors duration-200">
                            Video
                          </span>
                          <span className="text-xs font-medium text-[#FF6200] font-mono">
                            5:12
                          </span>
                        </div>

                        <h5 className="mt-3 font-display font-extrabold text-[19px] sm:text-[22px] text-[#161E27] leading-[1.25] tracking-[-0.02em] group-hover:text-[#FF6200] transition-colors">
                          Build International Listings
                        </h5>

                        <p className="mt-2.5 text-[13.5px] sm:text-[14px] text-[#475569] leading-[1.6]">
                          Learn how to use the Build International Listings tool to sell
                          internationally.
                        </p>
                      </div>
                    </button>

                    <p className="pt-2">
                      If you&apos;re listing products for the first time, you can match offers to
                      existing product detail pages, or you can create new product detail pages for
                      your preferred destination store. Then you can use Build International Listings
                      to cross-list in other global stores. For example, you can list in your{' '}
                      <button
                        type="button"
                        onClick={() => scrollTo('requirements')}
                        className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                      >
                        India store
                      </button>
                      , then cross-list to{' '}
                      <button
                        type="button"
                        onClick={() => scrollTo('stats')}
                        className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                      >
                        US
                      </button>
                      ,{' '}
                      <button
                        type="button"
                        onClick={() => scrollTo('benefits')}
                        className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                      >
                        Canada
                      </button>
                      ,{' '}
                      <button
                        type="button"
                        onClick={() => scrollTo('benefits')}
                        className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                      >
                        Mexico
                      </button>
                      , and{' '}
                      <button
                        type="button"
                        onClick={() => scrollTo('benefits')}
                        className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                      >
                        Brazil
                      </button>
                      .
                    </p>

                    {/* Second Video Card in Step 4: Intro to listing products */}
                    <button
                      type="button"
                      onClick={() => setActiveVideoModal('intro-listing')}
                      aria-label="Play video walkthrough: Intro to listing products in our global store (7:12)"
                      className="mt-6 w-full rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_28px_rgba(15,23,42,0.07)] hover:-translate-y-1 hover:border-[#FF6200] hover:ring-2 hover:ring-[#FF6200]/20 hover:shadow-[0_18px_40px_rgba(255,98,0,0.16),0_8px_20px_rgba(15,23,42,0.08)] transition-all duration-200 ease-out overflow-hidden flex flex-col sm:flex-row text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6200]"
                    >
                      <div className="sm:w-[44%] min-h-[200px] sm:min-h-[230px] relative bg-[#EAE6DD] overflow-hidden shrink-0">
                        <svg
                          viewBox="0 0 360 240"
                          className="w-full h-full object-cover block transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                          aria-hidden="true"
                        >
                          {/* Studio background */}
                          <rect width="360" height="240" fill="#ECEAE4" />

                          {/* Desk stationery cup & pencils */}
                          <rect x="294" y="138" width="26" height="58" rx="2" fill="#D6D3CB" />
                          <rect x="298" y="106" width="5" height="32" fill="#C0BCB2" />
                          <polygon points="309,102 315,102 313,138 307,138" fill="#B4B0A5" />
                          <rect x="330" y="158" width="24" height="38" rx="2" fill="#DBD7CE" />

                          {/* Desktop Monitor frame & screen UI */}
                          <rect x="86" y="14" width="224" height="156" rx="4" fill="#0F3C8A" />
                          <rect x="178" y="170" width="40" height="26" fill="#0A2B66" />
                          <rect x="102" y="28" width="192" height="128" rx="2" fill="#FFFFFF" />

                          {/* Monitor UI content: List Your Products */}
                          <text
                            x="118"
                            y="48"
                            fill="#161E27"
                            fontSize="9"
                            fontWeight="700"
                            fontFamily="system-ui, sans-serif"
                          >
                            List Your Products
                          </text>
                          <rect x="118" y="56" width="32" height="28" rx="2" fill="#F1F5F9" stroke="#E2E8F0" />
                          <rect x="156" y="56" width="32" height="28" rx="2" fill="#F8FAFC" stroke="#CBD5E1" />
                          <rect x="194" y="56" width="32" height="28" rx="2" fill="#F1F5F9" stroke="#E2E8F0" />
                          <rect x="232" y="56" width="32" height="28" rx="2" fill="#F1F5F9" stroke="#E2E8F0" />
                          <rect x="118" y="92" width="146" height="44" rx="2" fill="#F8FAFC" stroke="#E2E8F0" />
                          <rect x="174" y="110" width="34" height="10" rx="2" fill="#334155" />
                          {/* Small cursor arrow on monitor screen */}
                          <polygon points="168,68 168,84 173,80 177,86 179,85 175,79 180,78" fill="#161E27" />

                          {/* Wooden Desk surface */}
                          <rect x="0" y="196" width="360" height="44" fill="#8C5A3C" />
                          <rect x="0" y="196" width="360" height="6" fill="#74482E" />

                          {/* Seated Seller in Bright Yellow Shirt */}
                          <circle cx="52" cy="54" r="18" fill="#161E27" />
                          <circle cx="58" cy="70" r="18" fill="#B4764B" />
                          <path d="M40 62 C44 46, 76 48, 74 64 C66 56, 52 56, 40 62 Z" fill="#161E27" />
                          <path d="M58 64 L54 78 L42 78" fill="#161E27" />

                          {/* Yellow shirt torso & extended arm */}
                          <path
                            d="M0 112 C18 96, 56 96, 74 114 L88 188 L178 162 L184 182 L82 224 L0 224 Z"
                            fill="#FACC15"
                          />
                          <ellipse cx="192" cy="174" rx="14" ry="8" fill="#B4764B" />
                          <ellipse cx="238" cy="196" rx="18" ry="8" fill="#1E293B" />
                        </svg>

                        {/* Centered Circular Play Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center bg-slate-900/5 group-hover:bg-slate-900/15 transition-colors duration-200">
                          <span className="w-14 h-14 rounded-full bg-[#232F3E]/85 group-hover:bg-[#FF6200] group-hover:scale-110 transition-all duration-200 flex items-center justify-center shadow-lg">
                            <Play className="w-6 h-6 fill-white text-white ml-0.5" aria-hidden="true" />
                          </span>
                        </div>
                      </div>

                      <div className="sm:w-[56%] p-6 sm:p-8 flex flex-col justify-center bg-white group-hover:bg-[#FFF9F4] transition-colors duration-200">
                        <div className="inline-flex items-center gap-2.5">
                          <span className="px-2 py-0.5 rounded bg-[#FFF1E8] text-[#FF6200] group-hover:bg-[#FF6200] group-hover:text-white text-xs font-semibold transition-colors duration-200">
                            Video
                          </span>
                          <span className="text-xs font-medium text-[#FF6200] font-mono">
                            7:12
                          </span>
                        </div>

                        <h5 className="mt-3 font-display font-extrabold text-[19px] sm:text-[22px] text-[#161E27] leading-[1.25] tracking-[-0.02em] group-hover:text-[#FF6200] transition-colors">
                          Intro to listing products in our global store
                        </h5>

                        <p className="mt-2.5 text-[13.5px] sm:text-[14px] text-[#475569] leading-[1.6]">
                          Learn what you need before you list products and how to match offers and
                          create product detail pages both one at a time and in bulk.
                        </p>
                      </div>
                    </button>

                    {/* Warm Stone Account Sign-Up Banner */}
                    <div className="mt-8 bg-[#F7F5F0] rounded-2xl px-6 sm:px-10 py-10 sm:py-12 text-center">
                      <h4 className="font-display font-extrabold text-[26px] sm:text-[34px] text-[#161E27] tracking-[-0.025em] leading-[1.15] max-w-md mx-auto">
                        Don&apos;t have a global selling account yet?
                      </h4>
                      <div className="mt-6">
                        <button
                          type="button"
                          onClick={onStartSelling}
                          className="inline-flex items-center justify-center px-8 py-3.5 text-[14px] font-bold text-[#161E27] bg-[#FF6200] hover:bg-[#E55800] rounded-full transition-colors cursor-pointer"
                        >
                          Sign up*
                        </button>
                      </div>
                    </div>
                  </>
                ) : stepNum === 5 ? (
                  <>
                    <p>You have two basic options when it comes to getting US customers their orders.</p>

                    <ul className="list-disc pl-6 space-y-2.5 text-[14px] text-[#334155]">
                      <li>
                        You can use{' '}
                        <button
                          type="button"
                          onClick={() => scrollTo('fulfillment')}
                          className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                        >
                          Vetted Export Delivery Carriers
                        </button>{' '}
                        to ship your inventory to{' '}
                        <button
                          type="button"
                          onClick={() => scrollTo('fulfillment')}
                          className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                        >
                          Fulfillment by Amazon (FBA)
                        </button>{' '}
                        and{' '}
                        <button
                          type="button"
                          onClick={() => scrollTo('fulfillment')}
                          className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                        >
                          US Bulk Warehousing &amp; Distribution (AWD)
                        </button>{' '}
                        centers in the US. With FBA, US fulfillment centers store, pick, pack, and
                        ship orders while handling returns and buyer support, and bulk storage helps
                        distribute inventory across marketplace and multi-channel storefronts.
                      </li>
                    </ul>

                    {/* Warm Stone FBA Cost & Efficiency Statement Banner */}
                    <div className="mt-8 bg-[#F7F5F0] rounded-2xl px-6 sm:px-10 py-6 sm:py-7 text-center">
                      <p className="font-display font-medium text-[18px] sm:text-[21px] text-[#161E27] leading-[1.4] tracking-[-0.015em] max-w-2xl mx-auto">
                        Consolidated FBA shipping and US warehouse storage help Indian exporters
                        deliver orders faster while lowering per-unit domestic carrier costs.
                      </p>
                    </div>

                    {/* Illustrated How FBA Works Video Card */}
                    <button
                      type="button"
                      onClick={() => setActiveVideoModal('fba-works')}
                      aria-label="Play video walkthrough: How Fulfillment by Amazon (FBA) works (5:12)"
                      className="mt-6 w-full rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_28px_rgba(15,23,42,0.07)] hover:-translate-y-1 hover:border-[#FF6200] hover:ring-2 hover:ring-[#FF6200]/20 hover:shadow-[0_18px_40px_rgba(255,98,0,0.16),0_8px_20px_rgba(15,23,42,0.08)] transition-all duration-200 ease-out overflow-hidden flex flex-col sm:flex-row text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6200]"
                    >
                      <div className="sm:w-[44%] min-h-[200px] sm:min-h-[230px] relative bg-[#EAE6DC] overflow-hidden shrink-0">
                        <svg
                          viewBox="0 0 360 240"
                          className="w-full h-full object-cover block transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                          aria-hidden="true"
                        >
                          {/* Fulfillment center background & skylight bays */}
                          <rect width="360" height="240" fill="#EAE6DC" />
                          <rect x="74" y="18" width="96" height="58" rx="2" fill="#F5F3EE" />
                          <rect x="190" y="18" width="96" height="58" rx="2" fill="#F5F3EE" />
                          <rect x="74" y="88" width="96" height="58" rx="2" fill="#F5F3EE" />
                          <rect x="190" y="88" width="96" height="58" rx="2" fill="#F5F3EE" />

                          {/* Background shelves silhouette */}
                          <rect x="292" y="96" width="60" height="110" fill="#DCD8CE" />

                          {/* Conveyor belt boxes (right side) */}
                          <rect x="296" y="138" width="56" height="66" rx="2" fill="#DFAD84" />
                          <rect x="318" y="138" width="12" height="16" fill="#FF6200" />
                          <rect x="176" y="160" width="98" height="44" rx="2" fill="#DDA87D" />
                          <rect x="218" y="160" width="12" height="12" fill="#FF6200" />
                          <rect x="252" y="160" width="6" height="18" fill="#161E27" />
                          <path
                            d="M196 184 C210 192, 232 192, 246 184"
                            stroke="#FF6200"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            fill="none"
                          />

                          {/* Fulfillment associate in orange safety vest & green trousers */}
                          {/* Head & hair */}
                          <circle cx="62" cy="54" r="14" fill="#A8744F" />
                          <path d="M48 50 C50 38, 74 38, 76 52 C68 46, 56 46, 48 50 Z" fill="#5C3D2E" />
                          {/* Light-blue collar shirt */}
                          <path d="M40 72 C52 66, 74 68, 86 80 L94 148 L36 148 Z" fill="#BFDBFE" />
                          {/* Bright orange safety vest */}
                          <path d="M42 74 L58 74 L60 152 L34 152 Z" fill="#FF6200" />
                          <path d="M68 74 L84 74 L90 152 L66 152 Z" fill="#FF6200" />
                          {/* Green trousers */}
                          <rect x="38" y="152" width="54" height="54" fill="#009E52" />

                          {/* Parcel box being placed onto conveyor */}
                          <polygon points="74,98 144,108 134,158 64,148" fill="#E3B58E" />
                          <polygon points="144,108 164,98 154,148 134,158" fill="#C9966D" />
                          <polygon points="74,98 96,88 164,98 144,108" fill="#F0C7A3" />
                          <rect x="108" y="96" width="12" height="18" fill="#FF6200" />

                          {/* Extended arm holding parcel */}
                          <path d="M42 96 L84 128 L76 140 L34 114 Z" fill="#93C5FD" />
                          <ellipse cx="86" cy="134" rx="10" ry="6" fill="#A8744F" />

                          {/* Silver conveyor belt track */}
                          <rect x="0" y="204" width="360" height="22" fill="#CBD5E1" />
                          <rect x="0" y="204" width="360" height="4" fill="#94A3B8" />
                          <rect x="0" y="226" width="360" height="14" fill="#E2E8F0" />
                          {[24, 56, 88, 120, 152, 184, 216, 248, 280, 312, 344].map((xPos) => (
                            <circle key={xPos} cx={xPos} cy={215} r="4" fill="#475569" />
                          ))}
                        </svg>

                        {/* Centered Circular Play Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center bg-slate-900/5 group-hover:bg-slate-900/15 transition-colors duration-200">
                          <span className="w-14 h-14 rounded-full bg-[#232F3E]/85 group-hover:bg-[#FF6200] group-hover:scale-110 transition-all duration-200 flex items-center justify-center shadow-lg">
                            <Play className="w-6 h-6 fill-white text-white ml-0.5" aria-hidden="true" />
                          </span>
                        </div>
                      </div>

                      <div className="sm:w-[56%] p-6 sm:p-8 flex flex-col justify-center bg-white group-hover:bg-[#FFF9F4] transition-colors duration-200">
                        <div className="inline-flex items-center gap-2.5">
                          <span className="px-2 py-0.5 rounded bg-[#FFF1E8] text-[#FF6200] group-hover:bg-[#FF6200] group-hover:text-white text-xs font-semibold transition-colors duration-200">
                            Video
                          </span>
                          <span className="text-xs font-medium text-[#FF6200] font-mono">
                            5:12
                          </span>
                        </div>

                        <h5 className="mt-3 font-display font-extrabold text-[19px] sm:text-[22px] text-[#161E27] leading-[1.25] tracking-[-0.02em] group-hover:text-[#FF6200] transition-colors">
                          How Fulfillment by Amazon (FBA) works
                        </h5>

                        <p className="mt-2.5 text-[13.5px] sm:text-[14px] text-[#475569] leading-[1.6]">
                          Learn how to use FBA to offer fast Prime-eligible delivery and have US
                          fulfillment centers pick, pack, and ship orders.
                        </p>
                      </div>
                    </button>

                    {/* Second Step 5 Option: Fulfilled by Merchant (FBM) */}
                    <ul className="mt-6 list-disc pl-6 space-y-2.5 text-[14px] text-[#334155]">
                      <li>
                        Ship orders to customers yourself using a suite of solutions called{' '}
                        <button
                          type="button"
                          onClick={() => scrollTo('fulfillment')}
                          className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                        >
                          Fulfilled by Merchant
                        </button>
                        . Connect with a{' '}
                        <button
                          type="button"
                          onClick={() => scrollTo('fulfillment')}
                          className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                        >
                          network of vetted providers for global shipping
                        </button>{' '}
                        that offer competitive international rates.
                      </li>
                    </ul>

                    {/* Warm Stone Buy Shipping Statement Banner */}
                    <div className="mt-7 bg-[#F7F5F0] rounded-2xl px-6 sm:px-10 py-6 sm:py-7 text-center">
                      <p className="font-display font-medium text-[18px] sm:text-[21px] text-[#161E27] leading-[1.4] tracking-[-0.015em] max-w-2xl mx-auto">
                        With Fulfilled by Merchant&apos;s{' '}
                        <button
                          type="button"
                          onClick={() => scrollTo('fulfillment')}
                          className="text-[#0044FF] hover:text-[#FF6200] underline underline-offset-[3px] transition-colors"
                        >
                          Buy Shipping
                        </button>{' '}
                        tools, exporters can compare pre-negotiated carrier rates across major US
                        and international courier networks.
                      </p>
                    </div>
                  </>
                ) : stepNum === 6 ? (
                  <>
                    <p>
                      Use tools in{' '}
                      <button
                        type="button"
                        onClick={onStartSelling}
                        className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                      >
                        Seller Central
                      </button>{' '}
                      to manage and automate your global operations. Explore a variety of{' '}
                      <button
                        type="button"
                        onClick={() => scrollTo('benefits')}
                        className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                      >
                        tools
                      </button>{' '}
                      and{' '}
                      <button
                        type="button"
                        onClick={() => scrollTo('faq')}
                        className="underline underline-offset-[3px] text-[#161E27] hover:text-[#FF6200] font-normal transition-colors"
                      >
                        programs
                      </button>{' '}
                      to help you run your business, reach new customers, and grow your sales,
                      including:
                    </p>

                    {/* 3-Column Business Management Tools Cards Matching Screenshot */}
                    <div className="pt-4 grid grid-cols-1 md:grid-cols-3 gap-5">
                      {/* Card 1: Product Opportunity Explorer (Opens Full Explorer Page on Click) */}
                      <button
                        type="button"
                        onClick={() => {
                          if (onOpenOpportunityExplorer) {
                            onOpenOpportunityExplorer();
                          } else {
                            setActiveToolModal('opportunity-explorer');
                          }
                        }}
                        className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_8px_28px_rgba(15,23,42,0.06)] hover:-translate-y-1 hover:border-[#FF6200] hover:shadow-[0_14px_34px_rgba(255,98,0,0.12),0_6px_16px_rgba(15,23,42,0.06)] transition-all duration-200 flex flex-col justify-between text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6200]"
                      >
                        <div>
                          <div className="mb-5 text-[#161E27]">
                            <svg
                              width="36"
                              height="36"
                              viewBox="0 0 40 40"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                            >
                              <path
                                d="M20 6V3M10 10L7.8 7.8M30 10L32.2 7.8M6 20H3M37 20H34"
                                stroke="#161E27"
                                strokeWidth="1.9"
                                strokeLinecap="round"
                              />
                              <path
                                d="M15 26.5C13.1 24.8 12 22.3 12 19.6C12 15.1 15.6 11.5 20 11.5C24.4 11.5 28 15.1 28 19.6C28 22.3 26.9 24.8 25 26.5C24.3 27.1 23.8 28 23.8 29H16.2C16.2 28 15.7 27.1 15 26.5Z"
                                stroke="#161E27"
                                strokeWidth="1.9"
                                strokeLinejoin="round"
                              />
                              <path
                                d="M17 32.5H23M18.2 35.5H21.8"
                                stroke="#161E27"
                                strokeWidth="1.9"
                                strokeLinecap="round"
                              />
                            </svg>
                          </div>

                          <h4 className="font-display font-extrabold text-[18px] text-[#161E27] group-hover:text-[#FF6200] leading-[1.25] tracking-[-0.015em] transition-colors">
                            Product Opportunity Explorer
                          </h4>

                          <p className="mt-2.5 text-[13px] text-[#475569] leading-[1.6]">
                            Get ideas for new products or offers. Product Opportunity Explorer
                            generates insights about US customer search and purchasing behavior.
                          </p>
                        </div>

                        <div className="mt-6">
                          <span className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#161E27] group-hover:text-[#FF6200] transition-colors">
                            <span>Learn more</span>
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </button>

                      {/* Card 2: Automate Pricing (Opens Full Automate Pricing Page on Click) */}
                      <button
                        type="button"
                        onClick={() => {
                          if (onOpenAutomatePricing) {
                            onOpenAutomatePricing();
                          } else {
                            setActiveToolModal('automate-pricing');
                          }
                        }}
                        className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_8px_28px_rgba(15,23,42,0.06)] hover:-translate-y-1 hover:border-[#FF6200] hover:shadow-[0_14px_34px_rgba(255,98,0,0.12),0_6px_16px_rgba(15,23,42,0.06)] transition-all duration-200 flex flex-col justify-between text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6200]"
                      >
                        <div>
                          <div className="mb-5 text-[#161E27]">
                            <svg
                              width="36"
                              height="36"
                              viewBox="0 0 40 40"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                            >
                              <circle
                                cx="17"
                                cy="21"
                                r="5"
                                stroke="#161E27"
                                strokeWidth="1.9"
                              />
                              <path
                                d="M17 10V12.5M17 29.5V32M6 21H8.5M25.5 21H28M9.2 13.2L11 15M23 27L24.8 28.8M9.2 28.8L11 27"
                                stroke="#161E27"
                                strokeWidth="2.1"
                                strokeLinecap="round"
                              />
                              <circle
                                cx="27.5"
                                cy="12.5"
                                r="6.5"
                                fill="#FFFFFF"
                                stroke="#161E27"
                                strokeWidth="1.9"
                              />
                              <text
                                x="27.5"
                                y="15.7"
                                textAnchor="middle"
                                fill="#161E27"
                                fontSize="9.5"
                                fontWeight="800"
                                fontFamily="system-ui, sans-serif"
                              >
                                $
                              </text>
                            </svg>
                          </div>

                          <h4 className="font-display font-extrabold text-[18px] text-[#161E27] group-hover:text-[#FF6200] leading-[1.25] tracking-[-0.015em] transition-colors">
                            Automate Pricing
                          </h4>

                          <p className="mt-2.5 text-[13px] text-[#475569] leading-[1.6]">
                            Create and apply dynamic pricing rules to help increase your chances of
                            becoming the Featured Offer in US stores.
                          </p>
                        </div>

                        <div className="mt-6">
                          <span className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#161E27] group-hover:text-[#FF6200] transition-colors">
                            <span>Learn more</span>
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </button>

                      {/* Card 3: Global Currency Converter */}
                      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_8px_28px_rgba(15,23,42,0.06)] hover:-translate-y-1 hover:border-[#FF6200] hover:shadow-[0_14px_34px_rgba(255,98,0,0.12),0_6px_16px_rgba(15,23,42,0.06)] transition-all duration-200 flex flex-col justify-between">
                        <div>
                          <div className="mb-5 text-[#161E27]">
                            <svg
                              width="36"
                              height="36"
                              viewBox="0 0 40 40"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                            >
                              <circle
                                cx="13.5"
                                cy="24.5"
                                r="7.5"
                                stroke="#161E27"
                                strokeWidth="1.9"
                              />
                              <text
                                x="13.5"
                                y="28"
                                textAnchor="middle"
                                fill="#161E27"
                                fontSize="10"
                                fontWeight="800"
                                fontFamily="system-ui, sans-serif"
                              >
                                $
                              </text>
                              <circle
                                cx="26.5"
                                cy="14.5"
                                r="7.5"
                                stroke="#161E27"
                                strokeWidth="1.9"
                              />
                              <text
                                x="26.5"
                                y="18"
                                textAnchor="middle"
                                fill="#161E27"
                                fontSize="10"
                                fontWeight="800"
                                fontFamily="system-ui, sans-serif"
                              >
                                ₹
                              </text>
                              <path
                                d="M8 14C8.8 10.6 11.4 8.2 14.8 7.6M12.8 6L15.4 7.5L13.5 9.8"
                                stroke="#161E27"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <path
                                d="M32 25C31.2 28.4 28.6 30.8 25.2 31.4M27.2 33L24.6 31.5L26.5 29.2"
                                stroke="#161E27"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>

                          <h4 className="font-display font-extrabold text-[18px] text-[#161E27] leading-[1.25] tracking-[-0.015em]">
                            Global Currency Converter
                          </h4>

                          <p className="mt-2.5 text-[13px] text-[#475569] leading-[1.6]">
                            If you sell across stores in multiple countries, put global INR
                            disbursements on auto-pilot with automated currency conversion.
                          </p>
                        </div>

                        <div className="mt-6">
                          <button
                            type="button"
                            onClick={() => setActiveToolModal('currency-converter')}
                            className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#161E27] hover:text-[#FF6200] transition-colors group"
                          >
                            <span>Learn more</span>
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                          </button>
                        </div>
                      </div>

                      {/* Card 4: Coupons and Deals */}
                      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_8px_28px_rgba(15,23,42,0.06)] hover:-translate-y-1 hover:border-[#FF6200] hover:shadow-[0_14px_34px_rgba(255,98,0,0.12),0_6px_16px_rgba(15,23,42,0.06)] transition-all duration-200 flex flex-col justify-between">
                        <div>
                          <div className="mb-5 text-[#161E27]">
                            <svg
                              width="36"
                              height="36"
                              viewBox="0 0 40 40"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                            >
                              <path
                                d="M6 13C6 11.9 6.9 11 8 11H32C33.1 11 34 11.9 34 13V16.5C32.3 16.5 31 17.8 31 19.5C31 21.2 32.3 22.5 34 22.5V26C34 27.1 33.1 28 32 28H8C6.9 28 6 27.1 6 26V22.5C7.7 22.5 9 21.2 9 19.5C9 17.8 7.7 16.5 6 16.5V13Z"
                                stroke="#161E27"
                                strokeWidth="1.9"
                                strokeLinejoin="round"
                              />
                              <path
                                d="M14.5 14V16.5M14.5 19V21.5M14.5 24V26.5"
                                stroke="#161E27"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                              />
                              <path
                                d="M20.5 23.5L26.5 15.5"
                                stroke="#161E27"
                                strokeWidth="1.9"
                                strokeLinecap="round"
                              />
                              <circle cx="21" cy="16.5" r="1.4" fill="#161E27" />
                              <circle cx="26" cy="22.5" r="1.4" fill="#161E27" />
                            </svg>
                          </div>

                          <h4 className="font-display font-extrabold text-[18px] text-[#161E27] leading-[1.25] tracking-[-0.015em]">
                            Coupons and Deals
                          </h4>

                          <p className="mt-2.5 text-[13px] text-[#475569] leading-[1.6]">
                            Create coupons that appear on the US store Coupons page, in search
                            results, and on product detail pages.
                          </p>
                        </div>

                        <div className="mt-6">
                          <button
                            type="button"
                            onClick={() => setActiveToolModal('coupons-deals')}
                            className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#161E27] hover:text-[#FF6200] transition-colors group"
                          >
                            <span>Learn more</span>
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                          </button>
                        </div>
                      </div>

                      {/* Card 5: Sponsored Products */}
                      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_8px_28px_rgba(15,23,42,0.06)] hover:-translate-y-1 hover:border-[#FF6200] hover:shadow-[0_14px_34px_rgba(255,98,0,0.12),0_6px_16px_rgba(15,23,42,0.06)] transition-all duration-200 flex flex-col justify-between">
                        <div>
                          <div className="mb-5 text-[#161E27]">
                            <svg
                              width="36"
                              height="36"
                              viewBox="0 0 40 40"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                            >
                              <rect
                                x="6"
                                y="8"
                                width="28"
                                height="20"
                                rx="2.5"
                                stroke="#161E27"
                                strokeWidth="1.9"
                              />
                              <path
                                d="M20 28V33M14 33H26"
                                stroke="#161E27"
                                strokeWidth="1.9"
                                strokeLinecap="round"
                              />
                              <rect
                                x="10.5"
                                y="12"
                                width="4.5"
                                height="7.5"
                                rx="0.8"
                                stroke="#161E27"
                                strokeWidth="1.6"
                              />
                              <rect
                                x="17.75"
                                y="12"
                                width="4.5"
                                height="7.5"
                                rx="0.8"
                                stroke="#161E27"
                                strokeWidth="1.6"
                              />
                              <rect
                                x="25"
                                y="12"
                                width="4.5"
                                height="7.5"
                                rx="0.8"
                                stroke="#161E27"
                                strokeWidth="1.6"
                              />
                              <path
                                d="M10.5 23.5H29.5"
                                stroke="#161E27"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                              />
                            </svg>
                          </div>

                          <h4 className="font-display font-extrabold text-[18px] text-[#161E27] leading-[1.25] tracking-[-0.015em]">
                            Sponsored Products
                          </h4>

                          <p className="mt-2.5 text-[13px] text-[#475569] leading-[1.6]">
                            Create cost-per-click (CPC) campaigns that appear across US storefront
                            search and product detail pages.
                          </p>
                        </div>

                        <div className="mt-6">
                          <button
                            type="button"
                            onClick={() => setActiveToolModal('sponsored-products')}
                            className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#161E27] hover:text-[#FF6200] transition-colors group"
                          >
                            <span>Learn more</span>
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                          </button>
                        </div>
                      </div>

                      {/* Card 6: B2B Storefront */}
                      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_8px_28px_rgba(15,23,42,0.06)] hover:-translate-y-1 hover:border-[#FF6200] hover:shadow-[0_14px_34px_rgba(255,98,0,0.12),0_6px_16px_rgba(15,23,42,0.06)] transition-all duration-200 flex flex-col justify-between">
                        <div>
                          <div className="mb-5 text-[#161E27]">
                            <svg
                              width="36"
                              height="36"
                              viewBox="0 0 40 40"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                            >
                              <rect
                                x="6"
                                y="8"
                                width="28"
                                height="20"
                                rx="2.5"
                                stroke="#161E27"
                                strokeWidth="1.9"
                              />
                              <path
                                d="M20 28V33M14 33H26"
                                stroke="#161E27"
                                strokeWidth="1.9"
                                strokeLinecap="round"
                              />
                              <path
                                d="M13 13.5H15.5L17.2 21H25.2L26.8 15.5H16.2"
                                stroke="#161E27"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <circle cx="18.2" cy="24" r="1.2" fill="#161E27" />
                              <circle cx="24.2" cy="24" r="1.2" fill="#161E27" />
                            </svg>
                          </div>

                          <h4 className="font-display font-extrabold text-[18px] text-[#161E27] leading-[1.25] tracking-[-0.015em]">
                            B2B Storefront
                          </h4>

                          <p className="mt-2.5 text-[13px] text-[#475569] leading-[1.6]">
                            Business customers tend to buy more items in larger quantities and
                            return items less. Use B2B pricing features to attract corporate buyers.
                          </p>
                        </div>

                        <div className="mt-6">
                          <button
                            type="button"
                            onClick={() => setActiveToolModal('global-b2b')}
                            className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#161E27] hover:text-[#FF6200] transition-colors group"
                          >
                            <span>Learn more</span>
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                          </button>
                        </div>
                      </div>

                      {/* Card 7: New Seller Incentives */}
                      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_8px_28px_rgba(15,23,42,0.06)] hover:-translate-y-1 hover:border-[#FF6200] hover:shadow-[0_14px_34px_rgba(255,98,0,0.12),0_6px_16px_rgba(15,23,42,0.06)] transition-all duration-200 flex flex-col justify-between">
                        <div>
                          <div className="mb-5 text-[#161E27]">
                            <svg
                              width="36"
                              height="36"
                              viewBox="0 0 40 40"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                            >
                              <circle
                                cx="14.5"
                                cy="17"
                                r="7.5"
                                stroke="#161E27"
                                strokeWidth="1.9"
                              />
                              <path
                                d="M14.5 13.8V20.2M11.3 17H17.7"
                                stroke="#161E27"
                                strokeWidth="1.9"
                                strokeLinecap="round"
                              />
                              <circle
                                cx="24"
                                cy="25"
                                r="7.5"
                                fill="#FFFFFF"
                                stroke="#161E27"
                                strokeWidth="1.9"
                              />
                              <text
                                x="24"
                                y="28.3"
                                textAnchor="middle"
                                fill="#161E27"
                                fontSize="10"
                                fontWeight="800"
                                fontFamily="system-ui, sans-serif"
                              >
                                $
                              </text>
                              <circle cx="24.5" cy="9.5" r="1.2" fill="#161E27" />
                              <circle cx="29.5" cy="13.5" r="1" fill="#161E27" />
                              <circle cx="11" cy="28" r="1" fill="#161E27" />
                            </svg>
                          </div>

                          <h4 className="font-display font-extrabold text-[18px] text-[#161E27] leading-[1.25] tracking-[-0.015em]">
                            New Seller Incentives
                          </h4>

                          <p className="mt-2.5 text-[13px] text-[#475569] leading-[1.6]">
                            Explore launch credits and onboarding incentives designed to support
                            your expansion into the US store.
                          </p>
                        </div>

                        <div className="mt-6">
                          <button
                            type="button"
                            onClick={() => setActiveToolModal('new-seller-incentives')}
                            className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#161E27] hover:text-[#FF6200] transition-colors group"
                          >
                            <span>Learn more</span>
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <p>{step.overview}</p>
                  </>
                )}
              </div>

              {/* Learn More Toggle Link Matching Screenshot */}
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => toggleExpand(step.id)}
                  aria-expanded={isExpanded}
                  className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#161E27] hover:text-[#FF6200] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6200] rounded-sm py-1"
                >
                  <span>{isExpanded ? 'Show less' : 'Learn more'}</span>
                  <ArrowDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isExpanded ? 'rotate-180 text-[#FF6200]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {/* Expandable Checklist Panel */}
              {isExpanded && (
                <div className="mt-4 bg-[#F7F5F0] rounded-xl p-5 sm:p-6 border border-slate-200/80 max-w-[760px]">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="inline-flex items-center gap-2 text-xs font-bold text-[#161E27]">
                      {renderStepIcon(step.iconName)}
                      <span>Step {step.stepNumber} Checklist</span>
                    </div>
                    <div className="inline-flex items-center gap-1 text-xs text-slate-600">
                      <Clock className="w-3.5 h-3.5 text-[#FF6200]" aria-hidden="true" />
                      <span>Estimated timeline: {step.estimatedTime}</span>
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {step.actionChecklist.map((task) => (
                      <li
                        key={task}
                        className="flex items-start gap-2.5 text-[13.5px] text-[#161E27]"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#FF6200] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 pt-3.5 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-xs text-slate-600">
                      <strong className="font-semibold text-[#161E27]">Tip: </strong>
                      {step.keyTip}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectStepModal(step)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#161E27] hover:text-[#FF6200] whitespace-nowrap shrink-0"
                    >
                      <span>Open Full Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Embedded YouTube Video Walkthrough Modal for Step 2 & Step 3 */}
      {activeGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#161E27]/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="walkthrough-video-title"
          onClick={() => setActiveVideoModal(null)}
        >
          <div
            className="w-full max-w-3xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 bg-[#161E27] text-white">
              <div className="flex items-center gap-2.5">
                <span className="px-2 py-0.5 rounded bg-[#FF6200] text-[#161E27] text-xs font-bold">
                  Video Guide
                </span>
                <h4
                  id="walkthrough-video-title"
                  className="text-sm font-bold text-white truncate max-w-[220px] sm:max-w-md"
                >
                  {activeGuide.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideoModal(null)}
                aria-label="Close video walkthrough"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Responsive 16:9 YouTube Video Player */}
            <div className="relative w-full aspect-video bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${activeGuide.youtubeId}?autoplay=1&rel=0`}
                title={activeGuide.title}
                className="absolute inset-0 w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            <div className="px-5 sm:px-6 py-4 bg-[#F7F5F0] border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <a
                href={activeGuide.watchUrl}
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
                  setActiveVideoModal(null);
                  onStartSelling();
                }}
                className="inline-flex items-center gap-2 px-5 py-2 text-xs font-bold text-[#161E27] bg-[#FF6200] hover:bg-[#E55800] rounded-full transition-colors"
              >
                <span>{activeGuide.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 6 Business Tool Detail Modal */}
      {activeTool && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#161E27]/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="step6-tool-title"
          onClick={() => setActiveToolModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 bg-[#161E27] text-white">
              <span className="text-xs font-bold uppercase tracking-wider text-[#FF6200]">
                Step 6 &middot; Seller Central Tool
              </span>
              <button
                type="button"
                onClick={() => setActiveToolModal(null)}
                aria-label="Close tool details"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <h4
                id="step6-tool-title"
                className="font-display font-extrabold text-xl text-[#161E27] tracking-[-0.02em]"
              >
                {activeTool.title}
              </h4>
              <p className="mt-1 text-sm text-slate-600">{activeTool.subtitle}</p>

              <ul className="mt-5 space-y-3">
                {activeTool.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#161E27]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#FF6200] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveToolModal(null)}
                  className="text-xs font-semibold text-slate-600 hover:text-[#161E27]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveToolModal(null);
                    onStartSelling();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2 text-xs font-bold text-[#161E27] bg-[#FF6200] hover:bg-[#E55800] rounded-full transition-colors"
                >
                  <span>Explore in Seller Portal</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
