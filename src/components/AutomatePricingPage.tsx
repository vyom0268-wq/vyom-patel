import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Minus,
  Plus,
  X,
} from 'lucide-react';
import heroSellerImg from '../assets/images/automate_pricing_hero_seller_1796705340054.jpg';
import porchPackagesImg from '../assets/images/explorer_launch_porch_packages_1796639634314.jpg';

interface AutomatePricingPageProps {
  onBack: () => void;
  onStartSelling: () => void;
  onLogin: () => void;
  onOpenNewSellerGuide: () => void;
}

const PRICING_FAQS = [
  {
    question: 'How are pricing rules applied?',
    answer:
      'Once you define a rule—such as matching the Featured Offer or adjusting based on sales velocity—you assign eligible SKUs along with a mandatory minimum price and optional maximum price. Automate Pricing evaluates competitive price shifts continuously and updates your listing offer in real time within your configured profit bounds.',
  },
  {
    question: "Who's eligible for Automate Pricing?",
    answer:
      'Any seller operating an active Professional cross-border selling account in good standing can use Automate Pricing at no extra software charge across US, Canada, and global unified storefronts.',
  },
  {
    question: 'How long does it take for automated pricing rules to go into effect?',
    answer:
      'New rules and SKU assignments typically activate within minutes of saving. Automated adjustments then respond continuously whenever competing Featured Offer prices, external benchmark prices, or your unit sales targets change.',
  },
  {
    question: 'How much does it cost to automate my pricing?',
    answer:
      'Automate Pricing is included free with a Professional Seller Central account. There are no per-SKU repricing surcharges or third-party subscription fees.',
  },
  {
    question:
      "How can I see what my current price is on a product that I've applied a pricing rule to?",
    answer:
      'Open Manage Inventory or the Automate Pricing dashboard in Seller Central to view live SKU offer prices, assigned rule status, minimum/maximum guardrails, and a 30-day audit log of every automated price change.',
  },
  {
    question: "Does automating my price guarantee I'll become the Featured Offer?",
    answer:
      'No pricing tool can guarantee Featured Offer placement on its own. Featured Offer eligibility also considers fulfillment speed (such as FBA vs. FBM transit time), seller performance health, inventory availability, and competitive total landed price including shipping.',
  },
  {
    question:
      'How can I troubleshoot concerns or understand how my price will update in different scenarios?',
    answer:
      'Use the Pricing Rule Simulator and SKU Status column inside Automate Pricing to inspect why a price stayed at your minimum floor or paused. Common causes include hitting your configured minimum price margin guardrail or competing offers sitting below your threshold.',
  },
  {
    question: 'Can I control which account users can access Automate Pricing?',
    answer:
      'Yes. Account administrators can configure granular User Permissions inside Seller Central so team members only view reports or require approval before editing minimum price limits.',
  },
  {
    question: 'Do price changes through Automate Pricing count toward the daily price update allotment?',
    answer:
      'No. Automated repricing adjustments triggered by Automate Pricing rules are handled separately and do not consume your manual feed or API daily price update quota.',
  },
];

export const AutomatePricingPage: React.FC<AutomatePricingPageProps> = ({
  onBack,
  onStartSelling,
  onLogin,
  onOpenNewSellerGuide,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [porchImgFailed, setPorchImgFailed] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);
  const [b2bModalOpen, setB2bModalOpen] = useState(false);
  const [learnMoreOpen, setLearnMoreOpen] = useState(false);

  // Interactive rule simulator values inside the B2B / Pricing Rule modal
  const [simMinUsd, setSimMinUsd] = useState(32);
  const [simMaxUsd, setSimMaxUsd] = useState(48);
  const [simCompetitorUsd, setSimCompetitorUsd] = useState(39);
  const simulatedConsumerPrice = Math.min(
    Math.max(Number((simCompetitorUsd - 0.5).toFixed(2)), simMinUsd),
    simMaxUsd
  );
  const simulatedB2BPrice = Number((simulatedConsumerPrice * 0.92).toFixed(2));

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-white text-[#161E27]">
      {/* Subtle Return Breadcrumb Bar */}
      <div className="bg-[#F7F5F0] border-b border-slate-200/60">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 h-11 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-slate-600 hover:text-[#FF6200] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to India-to-USA Global Selling Guide</span>
          </button>

          <span className="hidden sm:inline text-xs text-slate-500">
            Step 6 &middot; Manage Your Business Tools
          </span>
        </div>
      </div>

      {/* 1. Hero Split on Warm Stone Canvas Matching Screenshot 1 */}
      <section className="bg-[#F7F5F0] pt-10 pb-14 md:pt-14 md:pb-20">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & Dual Pill CTAs */}
            <div className="md:col-span-6">
              <p className="text-[14px] font-medium text-[#161E27]">Automate Pricing</p>

              <h1
                className="mt-3 font-display font-extrabold text-[#161E27] tracking-[-0.03em] leading-[1.03] max-w-[460px]"
                style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.7rem)', textWrap: 'balance' }}
              >
                Simplify your pricing strategy
              </h1>

              <p className="mt-5 text-[15.5px] sm:text-[16.5px] text-[#334155] leading-[1.58] max-w-[490px]">
                Automate your pricing strategy and improve your potential to become the Featured
                Offer and increase sales.
              </p>

              <div className="mt-8 flex flex-wrap items-end gap-4 sm:gap-5">
                <div>
                  <div className="text-[11px] font-medium text-[#334155] mb-2 pl-2">
                    Already selling globally?
                  </div>
                  <button
                    type="button"
                    onClick={() => scrollTo('ready-to-start')}
                    className="inline-flex items-center justify-center px-7 py-3 text-[14.5px] font-bold text-[#161E27] bg-transparent border border-[#161E27] hover:bg-[#161E27] hover:text-white rounded-full transition-colors whitespace-nowrap cursor-pointer min-h-[46px]"
                  >
                    Get started
                  </button>
                </div>

                <div>
                  <div className="text-[11px] font-medium text-[#334155] mb-2 pl-2">
                    New to IndusBridge?
                  </div>
                  <button
                    type="button"
                    onClick={onStartSelling}
                    className="inline-flex items-center justify-center px-7 py-3 text-[14.5px] font-bold text-[#161E27] bg-[#FF6200] hover:bg-[#E55800] rounded-full transition-colors whitespace-nowrap cursor-pointer min-h-[46px]"
                  >
                    Sign up*
                  </button>
                </div>
              </div>
            </div>

            {/* Right Studio Portrait + Floating Automate Pricing UI Cards Matching Screenshot 1 */}
            <div className="md:col-span-6 flex justify-center md:justify-end">
              <div className="w-full max-w-[450px] relative">
                <div className="rounded-2xl overflow-hidden bg-[#EAE6DC] shadow-[0_14px_38px_rgba(15,23,42,0.1)] aspect-[4/3] relative">
                  {!heroImgFailed ? (
                    <img
                      src={heroSellerImg}
                      alt="Small business founder smiling in a bright sunlit studio workspace"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full object-cover object-[60%_22%]"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#F7F5F0] to-[#DDD7CB]" />
                  )}

                  {/* Floating UI Overlay 1: Create new pricing rule */}
                  <div className="absolute left-4 sm:left-6 top-[45%] bg-white/95 backdrop-blur-sm rounded-xl shadow-[0_10px_28px_rgba(15,23,42,0.14)] px-3.5 py-2.5 flex items-center gap-2.5 border border-slate-100">
                    <span className="w-6 h-6 rounded-full bg-[#FF6200] text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                      $
                    </span>
                    <span className="text-xs sm:text-[13px] font-extrabold text-[#161E27] whitespace-nowrap">
                      Create new pricing rule
                    </span>
                  </div>

                  {/* Floating UI Overlay 2: Featured Offer Analytics Card */}
                  <div className="absolute left-4 sm:left-6 bottom-4 right-10 sm:right-14 bg-white/95 backdrop-blur-sm rounded-xl shadow-[0_12px_32px_rgba(15,23,42,0.16)] p-3 sm:p-3.5 flex items-center gap-3.5 border border-slate-100">
                    {/* Crisp SVG Stainless Product Thumbnail */}
                    <div className="w-16 h-16 rounded-lg bg-[#F4F2ED] border border-slate-200/70 flex items-center justify-center shrink-0">
                      <svg
                        width="46"
                        height="46"
                        viewBox="0 0 46 46"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <rect
                          x="8"
                          y="16"
                          width="22"
                          height="16"
                          rx="3"
                          fill="#CBD5E1"
                          stroke="#64748B"
                          strokeWidth="1.4"
                        />
                        <rect x="11" y="19" width="16" height="10" rx="1.5" fill="#FF6200" />
                        <rect
                          x="18"
                          y="10"
                          width="20"
                          height="13"
                          rx="2.5"
                          fill="#E2E8F0"
                          stroke="#64748B"
                          strokeWidth="1.4"
                        />
                        <rect x="21" y="13" width="14" height="7" rx="1" fill="#F8FAFC" />
                      </svg>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="text-[13px] sm:text-sm font-extrabold text-[#161E27] leading-tight">
                        Automate pricing
                      </div>
                      <div className="text-[10.5px] font-bold text-[#FF6200] mt-0.5">
                        Featured Offer
                      </div>
                      {/* Ascending Pastel-to-Orange Bar Sparkline */}
                      <div className="mt-2 flex items-end gap-1.5 h-6">
                        <span className="flex-1 h-[45%] rounded-t-sm bg-[#FDE4D3]" />
                        <span className="flex-1 h-[62%] rounded-t-sm bg-[#FDD3B6]" />
                        <span className="flex-1 h-[40%] rounded-t-sm bg-[#FDE4D3]" />
                        <span className="flex-1 h-[78%] rounded-t-sm bg-[#FDBB8E]" />
                        <span className="flex-1 h-[64%] rounded-t-sm bg-[#FDD3B6]" />
                        <span className="flex-1 h-[96%] rounded-t-sm bg-[#FF6200]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Why Automate Pricing? (Rounded Warm-Stone Card with 5 Line-Icon Pillars + 2 Testimonial Cards) */}
      <section className="pt-10 pb-8 lg:pt-14 lg:pb-10 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F7F5F0] rounded-3xl p-6 sm:p-8 lg:p-14">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left 5-Benefit List */}
              <div className="md:col-span-7">
                <h2
                  className="font-display font-extrabold text-[#161E27] tracking-[-0.03em] leading-[1.06]"
                  style={{ fontSize: 'clamp(2rem, 3.6vw, 2.75rem)', textWrap: 'balance' }}
                >
                  Why Automate Pricing?
                </h2>

                <p className="mt-4 text-[14.5px] sm:text-[15px] text-[#334155] leading-[1.62]">
                  Our free Automate Pricing tool automatically adjusts your prices in real time.
                  You choose the rules and the tool responds 24/7, keeping you competitive while
                  freeing up valuable time. Select your products, customize your parameters, and let
                  Seller Central execute your pricing strategy and improve your chances of becoming
                  the Featured Offer.
                </p>

                <div className="mt-9 space-y-7">
                  {/* Benefit 1: Maximize sales potential */}
                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="shrink-0 mt-0.5 text-[#161E27]">
                      <svg
                        width="32"
                        height="32"
                        viewBox="0 0 36 36"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <circle cx="19" cy="12.5" r="6" stroke="#161E27" strokeWidth="1.8" />
                        <text
                          x="19"
                          y="15.8"
                          textAnchor="middle"
                          fill="#161E27"
                          fontSize="9"
                          fontWeight="800"
                          fontFamily="system-ui, sans-serif"
                        >
                          $
                        </text>
                        <path
                          d="M7 22H15.5C16.8 22 17.8 22.9 17.8 24.1C17.8 24.1 22.2 22.8 25.2 22.5C26.4 22.4 27.3 23.3 27.3 24.5C27.3 25.4 26.7 26.3 25.8 26.6L18.5 28.6C17.2 29 15.8 28.9 14.6 28.3L7 24.8V22Z"
                          stroke="#161E27"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-[17px] text-[#161E27]">
                        Maximize sales potential
                      </h3>
                      <p className="mt-1 text-[13.5px] text-[#475569] leading-[1.6]">
                        Competitive pricing increases your chance of becoming the Featured Offer and
                        gaining visibility that can lead to higher sales.
                      </p>
                    </div>
                  </div>

                  {/* Benefit 2: Price your way */}
                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="shrink-0 mt-0.5 text-[#161E27]">
                      <svg
                        width="32"
                        height="32"
                        viewBox="0 0 36 36"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path
                          d="M8 9.5L16.2 9.5L26.5 19.8L19.8 26.5L9.5 16.2L9.5 11C9.5 10.2 10.2 9.5 11 9.5Z"
                          stroke="#161E27"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                        <circle cx="13.8" cy="13.8" r="1.4" fill="#161E27" />
                        <text
                          x="19.5"
                          y="22.5"
                          textAnchor="middle"
                          fill="#161E27"
                          fontSize="8.5"
                          fontWeight="800"
                          fontFamily="system-ui, sans-serif"
                        >
                          $
                        </text>
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-[17px] text-[#161E27]">
                        Price your way
                      </h3>
                      <p className="mt-1 text-[13.5px] text-[#475569] leading-[1.6]">
                        Create demand-based rules or competitive rules to set prices below, above,
                        or at the reference price, then customize your approach with pricing ranges
                        so your margins stay right-sized for your business.
                      </p>
                    </div>
                  </div>

                  {/* Benefit 3: Save time and effort */}
                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="shrink-0 mt-0.5 text-[#161E27]">
                      <svg
                        width="32"
                        height="32"
                        viewBox="0 0 36 36"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <circle cx="19.5" cy="18" r="8.5" stroke="#161E27" strokeWidth="1.8" />
                        <path
                          d="M19.5 13.5V18L22.8 20"
                          stroke="#161E27"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M6 14H10.5M5 18H9.5M7 22H11"
                          stroke="#161E27"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-[17px] text-[#161E27]">
                        Save time and effort
                      </h3>
                      <p className="mt-1 text-[13.5px] text-[#475569] leading-[1.6]">
                        Stay focused on your business while prices automatically adjust in response
                        to pricing events or sales. Pause or modify your rules anytime.
                      </p>
                    </div>
                  </div>

                  {/* Benefit 4: Strengthen customer trust */}
                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="shrink-0 mt-0.5 text-[#161E27]">
                      <svg
                        width="32"
                        height="32"
                        viewBox="0 0 36 36"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path
                          d="M18 28.5C18 28.5 8 22.4 8 15C8 11.4 10.8 9 14 9C16.1 9 17.4 10.2 18 11.4C18.6 10.2 19.9 9 22 9C25.2 9 28 11.4 28 15C28 22.4 18 28.5 18 28.5Z"
                          stroke="#161E27"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                        <circle cx="18" cy="15.5" r="2.2" stroke="#161E27" strokeWidth="1.6" />
                        <path
                          d="M14.5 21.5C15.3 19.9 16.5 19.2 18 19.2C19.5 19.2 20.7 19.9 21.5 21.5"
                          stroke="#161E27"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-[17px] text-[#161E27]">
                        Strengthen customer trust
                      </h3>
                      <p className="mt-1 text-[13.5px] text-[#475569] leading-[1.6]">
                        Choose settings to compare prices in and beyond the US store. Set a maximum
                        price, or let automation ensure your offers stay competitive while never
                        going significantly higher than recent prices.
                      </p>
                    </div>
                  </div>

                  {/* Benefit 5: Extend your strategy to B2B */}
                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="shrink-0 mt-0.5 text-[#161E27]">
                      <svg
                        width="32"
                        height="32"
                        viewBox="0 0 36 36"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path
                          d="M7 14L9.5 8.5H26.5L29 14H7Z"
                          stroke="#161E27"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M9 14V27.5H27V14"
                          stroke="#161E27"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                        <rect
                          x="15"
                          y="19"
                          width="6"
                          height="8.5"
                          stroke="#161E27"
                          strokeWidth="1.7"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-[17px] text-[#161E27]">
                        Extend your strategy to B2B
                      </h3>
                      <p className="mt-1 text-[13.5px] text-[#475569] leading-[1.6]">
                        Optimize pricing for both B2C and B2B sales with business rules that
                        automatically update your business prices based on your consumer prices.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Two White Seller Testimonial Cards */}
              <div className="md:col-span-5 space-y-5 lg:space-y-6">
                <article className="bg-white rounded-2xl p-6 lg:p-8 shadow-[0_6px_22px_rgba(15,23,42,0.04)] border border-slate-200/70">
                  <div className="font-display font-extrabold text-[19px] text-[#161E27]">
                    Poolside Care
                  </div>
                  <blockquote className="mt-4 text-[14.5px] lg:text-[15.5px] text-[#161E27] leading-[1.6]">
                    &ldquo;I can be more hands off as I expand my product selection instead of
                    constantly monitoring and changing my pricing.&rdquo;
                  </blockquote>
                  <div className="mt-6">
                    <div className="text-[13px] font-bold text-[#161E27]">Annie Walker</div>
                    <div className="text-[11.5px] text-slate-500">Poolside Care</div>
                  </div>
                </article>

                <article className="bg-white rounded-2xl p-6 lg:p-8 shadow-[0_6px_22px_rgba(15,23,42,0.04)] border border-slate-200/70">
                  <div className="font-display font-extrabold text-[19px] text-[#161E27]">
                    LBIntegrity
                  </div>
                  <blockquote className="mt-4 text-[14.5px] lg:text-[15.5px] text-[#161E27] leading-[1.6]">
                    &ldquo;Automated pricing has definitely kept us in the game. I have noticed an
                    uptick in sales on the products we have enrolled.&rdquo;
                  </blockquote>
                  <div className="mt-6">
                    <div className="text-[13px] font-bold text-[#161E27]">Bryce Calcutt</div>
                    <div className="text-[11.5px] text-slate-500">LBIntegrity</div>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Did You Know? New Seller Guide Callout Matching Screenshot 3 & 4 */}
      <section className="py-6 lg:py-8 bg-white">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-[#F7F5F0] rounded-2xl p-7 sm:p-9 pl-9 sm:pl-11">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#FF6200]" aria-hidden="true" />

            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#FF6200] text-white text-xs font-extrabold shrink-0">
                ?
              </span>
              <span className="font-display font-bold text-[15px] text-[#FF6200]">
                Did you know?
              </span>
            </div>

            <h3 className="mt-2.5 font-display font-extrabold text-[22px] sm:text-[26px] text-[#161E27] tracking-[-0.02em] leading-snug">
              Automate Pricing is part of the New Seller Guide
            </h3>

            <p className="mt-3 text-[13.5px] sm:text-[14px] text-[#334155] leading-[1.6] max-w-3xl">
              Automate Pricing is one of the essential tools we recommend to Indian exporters
              getting started in US stores. Exporters who adopt structured pricing automation,
              Brand Registry, and FBA onboarding during their first 90 days build stronger revenue
              consistency.
            </p>

            <div className="mt-5">
              <button
                type="button"
                onClick={onOpenNewSellerGuide}
                className="inline-flex items-center gap-2 text-[14px] font-bold text-[#161E27] hover:text-[#FF6200] transition-colors group cursor-pointer"
              >
                <span>Learn more about the New Seller Guide</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

            <p className="mt-4 text-[11px] italic text-slate-500">
              ¹ Illustrative cross-border seller launch readiness benchmark for US storefronts.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Types of Automate Pricing Rules Matching Screenshots 4 & 5 */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className="font-display font-extrabold text-[#161E27] tracking-[-0.03em] leading-[1.08] text-center"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 2.85rem)', textWrap: 'balance' }}
          >
            Types of Automate Pricing rules
          </h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {/* Rule Type 1 */}
            <div>
              <div className="mb-4 text-[#161E27]">
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 36 36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <circle cx="19" cy="12" r="6" stroke="#161E27" strokeWidth="1.8" />
                  <text
                    x="19"
                    y="15.2"
                    textAnchor="middle"
                    fill="#161E27"
                    fontSize="9"
                    fontWeight="800"
                    fontFamily="system-ui, sans-serif"
                  >
                    $
                  </text>
                  <path
                    d="M7 22H15.5C16.8 22 17.8 22.9 17.8 24.1C17.8 24.1 22.2 22.8 25.2 22.5C26.4 22.4 27.3 23.3 27.3 24.5C27.3 25.4 26.7 26.3 25.8 26.6L18.5 28.6C17.2 29 15.8 28.9 14.6 28.3L7 24.8V22Z"
                    stroke="#161E27"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="font-display font-extrabold text-[18px] text-[#161E27] leading-[1.25]">
                Competitive price-based rules
              </h3>
              <p className="mt-2.5 text-[13.5px] text-[#475569] leading-[1.6]">
                Compare against the Featured Offer, lowest price, or lowest external price.
              </p>
            </div>

            {/* Rule Type 2 */}
            <div>
              <div className="mb-4 text-[#161E27]">
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 36 36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <rect
                    x="6"
                    y="7"
                    width="24"
                    height="17"
                    rx="2"
                    stroke="#161E27"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M18 24V28.5M12.5 28.5H23.5"
                    stroke="#161E27"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M13 13H17.5L22 17.5L18.5 21L14 16.5V13Z"
                    stroke="#161E27"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="font-display font-extrabold text-[18px] text-[#161E27] leading-[1.25]">
                Sales-based rules
              </h3>
              <p className="mt-2.5 text-[13.5px] text-[#475569] leading-[1.6]">
                Change your price based on your sales volume in a specified period of time.
              </p>
            </div>

            {/* Rule Type 3 */}
            <div>
              <div className="mb-4 text-[#161E27]">
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 36 36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M7 11L15 11L23 19L17.5 24.5L9.5 16.5V11Z"
                    stroke="#161E27"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M15 9H22L29.5 16.5L24.5 21.5"
                    stroke="#161E27"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="12.5" cy="14" r="1.2" fill="#161E27" />
                </svg>
              </div>
              <h3 className="font-display font-extrabold text-[18px] text-[#161E27] leading-[1.25]">
                Business price and quantity discount-based rules
              </h3>
              <p className="mt-2.5 text-[13.5px] text-[#475569] leading-[1.6]">
                Adjust your business price and quantity discounts based on updates to your standard
                price.
              </p>
            </div>
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setB2bModalOpen(true)}
              className="inline-flex items-center justify-center px-7 py-3.5 text-[14px] font-bold text-white bg-[#161E27] hover:bg-[#232F3E] rounded-full transition-colors cursor-pointer"
            >
              Explore B2B &amp; Pricing Rules
            </button>
          </div>
        </div>
      </section>

      {/* 5. Ready to get started? Warm-Stone 5-Step Table Matching Screenshot 6 */}
      <section id="ready-to-start" className="py-8 lg:py-10 bg-white scroll-mt-24">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F7F5F0] rounded-3xl p-7 sm:p-11 lg:p-14">
            <h2
              className="font-display font-extrabold text-[#161E27] tracking-[-0.03em] leading-[1.08]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 2.75rem)', textWrap: 'balance' }}
            >
              Ready to get started?
            </h2>

            <div className="mt-9 space-y-8">
              {/* Step 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-start">
                <div className="sm:col-span-3 font-display font-bold text-[17px] text-[#161E27]">
                  Step 1
                </div>
                <div className="sm:col-span-9">
                  <h3 className="font-display font-bold text-[17px] text-[#161E27]">
                    Log in to Seller Central
                  </h3>
                  <p className="mt-1.5 text-[13.5px] sm:text-[14px] text-[#334155] leading-[1.6]">
                    <button
                      type="button"
                      onClick={onLogin}
                      className="underline underline-offset-2 text-[#161E27] hover:text-[#FF6200] font-medium cursor-pointer"
                    >
                      Log in
                    </button>{' '}
                    to your Professional selling account, or{' '}
                    <button
                      type="button"
                      onClick={onStartSelling}
                      className="underline underline-offset-2 text-[#161E27] hover:text-[#FF6200] font-medium cursor-pointer"
                    >
                      sign up
                    </button>{' '}
                    if you don&apos;t already have one. From the Seller Central main menu, select{' '}
                    <strong className="font-bold text-[#161E27]">Pricing</strong>, then{' '}
                    <strong className="font-bold text-[#161E27]">Automate Pricing</strong>.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-start">
                <div className="sm:col-span-3 font-display font-bold text-[17px] text-[#161E27]">
                  Step 2
                </div>
                <div className="sm:col-span-9">
                  <h3 className="font-display font-bold text-[17px] text-[#161E27]">
                    Set rules and parameters
                  </h3>
                  <p className="mt-1.5 text-[13.5px] sm:text-[14px] text-[#334155] leading-[1.6]">
                    Choose from predefined rules, or create custom rules that determine when and
                    how your prices change.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-start">
                <div className="sm:col-span-3 font-display font-bold text-[17px] text-[#161E27]">
                  Step 3
                </div>
                <div className="sm:col-span-9">
                  <h3 className="font-display font-bold text-[17px] text-[#161E27]">
                    Select products and set limits
                  </h3>
                  <p className="mt-1.5 text-[13.5px] sm:text-[14px] text-[#334155] leading-[1.6]">
                    Pick your products and apply your rules to them one{' '}
                    <span className="underline underline-offset-2 font-medium text-[#161E27]">
                      SKU
                    </span>{' '}
                    at a time or in bulk. Manage your margins by setting a minimum price and an
                    optional maximum price.
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-start">
                <div className="sm:col-span-3 font-display font-bold text-[17px] text-[#161E27]">
                  Step 4
                </div>
                <div className="sm:col-span-9">
                  <h3 className="font-display font-bold text-[17px] text-[#161E27]">
                    Start repricing
                  </h3>
                  <p className="mt-1.5 text-[13.5px] sm:text-[14px] text-[#334155] leading-[1.6]">
                    Select <strong className="font-bold text-[#161E27]">Start repricing</strong> and
                    Automate Pricing will begin working on your behalf to dynamically adjust your
                    prices.
                  </p>
                </div>
              </div>

              {/* Step 5 */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-start">
                <div className="sm:col-span-3 font-display font-bold text-[17px] text-[#161E27]">
                  Step 5
                </div>
                <div className="sm:col-span-9">
                  <h3 className="font-display font-bold text-[17px] text-[#161E27]">
                    Measure success
                  </h3>
                  <p className="mt-1.5 text-[13.5px] sm:text-[14px] text-[#334155] leading-[1.6]">
                    Cross-reference Automate Pricing&apos;s detailed 30-day history with your Seller
                    Central business reports to track the impact on your Featured Offer percentage
                    and sales.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Frequently Asked Questions Accordion (9 Questions) Matching Screenshots 7 & 8 */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className="font-display font-extrabold text-[#161E27] tracking-[-0.03em] leading-[1.08] text-center"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 2.85rem)', textWrap: 'balance' }}
          >
            Frequently Asked Questions
          </h2>

          <div className="mt-10 border-t border-slate-200 divide-y divide-slate-200">
            {PRICING_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full py-4.5 sm:py-5 flex items-center justify-between gap-6 text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6200] rounded-sm"
                  >
                    <span className="text-[14.5px] sm:text-[15.5px] font-medium text-[#161E27] group-hover:text-[#FF6200] transition-colors">
                      {faq.question}
                    </span>
                    <span className="text-[#161E27] shrink-0">
                      {isOpen ? (
                        <Minus className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                      ) : (
                        <Plus className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-[14px] text-[#475569] leading-[1.65]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Bottom "Automate your pricing today" Split Banner + Footnote + Breadcrumb Matching Screenshots 9 & 10 */}
      <section className="pt-4 pb-10 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F7F5F0] rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch shadow-[0_8px_28px_rgba(15,23,42,0.04)]">
            {/* Left Copy & Dual CTAs */}
            <div className="md:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
              <h2
                className="font-display font-extrabold text-[#161E27] tracking-[-0.03em] leading-[1.03] max-w-[380px]"
                style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.15rem)', textWrap: 'balance' }}
              >
                Automate your pricing today
              </h2>

              <div className="mt-7 flex flex-wrap items-end gap-4">
                <div>
                  <div className="text-[11px] font-medium text-[#334155] mb-2 pl-2">
                    Already selling globally?
                  </div>
                  <button
                    type="button"
                    onClick={onLogin}
                    className="inline-flex items-center justify-center px-7 py-3 text-[14px] font-bold text-[#161E27] bg-white border border-[#161E27] hover:bg-[#161E27] hover:text-white rounded-full transition-colors whitespace-nowrap cursor-pointer min-h-[44px]"
                  >
                    Get started
                  </button>
                </div>

                <div>
                  <div className="text-[11px] font-medium text-[#334155] mb-2 pl-2">
                    New to IndusBridge?
                  </div>
                  <button
                    type="button"
                    onClick={onStartSelling}
                    className="inline-flex items-center justify-center px-7 py-3 text-[14px] font-bold text-[#161E27] bg-[#FF6200] hover:bg-[#E55800] rounded-full transition-colors whitespace-nowrap cursor-pointer min-h-[44px]"
                  >
                    Sign up*
                  </button>
                </div>
              </div>
            </div>

            {/* Right Sunny Porch Delivery Image */}
            <div className="md:col-span-6 relative min-h-[250px] sm:min-h-[300px] bg-[#EAE6DC]">
              {!porchImgFailed ? (
                <img
                  src={porchPackagesImg}
                  alt="Delivered export boxes beside a sunny yellow front porch door"
                  referrerPolicy="no-referrer"
                  onError={() => setPorchImgFailed(true)}
                  className="w-full h-full object-cover md:absolute md:inset-0"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center">
                  <span className="font-display font-bold text-[#161E27]">
                    Automated Pricing Ready for Launch
                  </span>
                </div>
              )}
            </div>
          </div>

          <p className="mt-6 text-center text-[12px] text-slate-600">
            *Professional global selling plans include cross-border pricing automation and Seller
            Central tools.{' '}
            <button
              type="button"
              onClick={() => setLearnMoreOpen(true)}
              className="underline underline-offset-2 text-[#161E27] hover:text-[#FF6200] font-medium cursor-pointer"
            >
              Learn more
            </button>
          </p>
        </div>
      </section>

      {/* Footer Breadcrumb Strip Matching Screenshot 10 */}
      <div className="bg-navy-950 text-slate-300 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2 text-xs">
          <button
            type="button"
            onClick={onBack}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
          <button
            type="button"
            onClick={onBack}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Tools
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
          <span className="text-white font-semibold">Automate pricing</span>
        </div>
      </div>

      {/* Interactive B2B & Pricing Rule Simulator Modal */}
      {b2bModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#161E27]/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pricing-sim-title"
          onClick={() => setB2bModalOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 bg-[#161E27] text-white">
              <span className="text-xs font-bold uppercase tracking-wider text-[#FF6200]">
                Interactive Rule Simulator &middot; B2C &amp; B2B
              </span>
              <button
                type="button"
                onClick={() => setB2bModalOpen(false)}
                aria-label="Close pricing simulator"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <h4
                  id="pricing-sim-title"
                  className="font-display font-extrabold text-xl text-[#161E27]"
                >
                  Preview Your Consumer &amp; B2B Pricing Rule
                </h4>
                <p className="mt-1 text-sm text-slate-600">
                  Test how minimum/maximum guardrails protect your export margins automatically when
                  US competitors shift prices.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="block text-xs font-bold text-[#161E27]">
                  Min Price Floor ($)
                  <input
                    type="number"
                    min={5}
                    max={simMaxUsd}
                    value={simMinUsd}
                    onChange={(e) => setSimMinUsd(Number(e.target.value) || 0)}
                    className="mt-1.5 w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:border-[#FF6200]"
                  />
                </label>

                <label className="block text-xs font-bold text-[#161E27]">
                  Max Price Ceiling ($)
                  <input
                    type="number"
                    min={simMinUsd}
                    max={500}
                    value={simMaxUsd}
                    onChange={(e) => setSimMaxUsd(Number(e.target.value) || 0)}
                    className="mt-1.5 w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:border-[#FF6200]"
                  />
                </label>

                <label className="block text-xs font-bold text-[#161E27]">
                  Featured Offer ($)
                  <input
                    type="number"
                    min={5}
                    max={500}
                    value={simCompetitorUsd}
                    onChange={(e) => setSimCompetitorUsd(Number(e.target.value) || 0)}
                    className="mt-1.5 w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:border-[#FF6200]"
                  />
                </label>
              </div>

              <div className="bg-[#F7F5F0] rounded-xl p-5 grid grid-cols-2 gap-4 border border-slate-200/80">
                <div>
                  <div className="text-xs text-slate-600">Automated B2C Offer</div>
                  <div className="mt-1 font-mono tabular-nums text-2xl font-extrabold text-[#161E27]">
                    ${simulatedConsumerPrice.toFixed(2)}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Matches beat threshold within floor/ceiling
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-600">Auto-Synced B2B Price (-8%)</div>
                  <div className="mt-1 font-mono tabular-nums text-2xl font-extrabold text-[#FF6200]">
                    ${simulatedB2BPrice.toFixed(2)}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Updated instantly for US business buyers
                  </div>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setB2bModalOpen(false)}
                  className="text-xs font-semibold text-slate-600 hover:text-[#161E27]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setB2bModalOpen(false);
                    onStartSelling();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-[#161E27] bg-[#FF6200] hover:bg-[#E55800] rounded-full transition-colors"
                >
                  <span>Create Seller Account</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Account Plan Learn More Modal */}
      {learnMoreOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#161E27]/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ap-learn-more-title"
          onClick={() => setLearnMoreOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 bg-[#161E27] text-white">
              <span className="text-xs font-bold uppercase tracking-wider text-[#FF6200]">
                Automate Pricing &middot; Seller Access
              </span>
              <button
                type="button"
                onClick={() => setLearnMoreOpen(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <h4
                id="ap-learn-more-title"
                className="font-display font-extrabold text-xl text-[#161E27]"
              >
                Professional Selling &amp; Repricing Access
              </h4>
              <ul className="mt-4 space-y-3">
                {[
                  'Create unlimited competitive, Featured Offer, and sales-velocity pricing rules.',
                  'Enforce strict minimum USD margin floors accounting for export shipping and FBA fees.',
                  'Automatically sync B2B quantity tiers whenever standard consumer prices adjust.',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-[#161E27]">
                    <CheckCircle2 className="w-4 h-4 text-[#FF6200] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-4 border-t border-slate-200 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setLearnMoreOpen(false);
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
    </div>
  );
};
