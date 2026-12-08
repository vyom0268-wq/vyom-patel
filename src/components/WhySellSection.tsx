import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { StatsSection } from './StatsSection';
import { HowItWorksSection } from './HowItWorksSection';
import { LAUNCH_STEPS, LaunchStep } from '../data/globalSellingData';

interface WhySellSectionProps {
  onSelectStepModal: (step: LaunchStep) => void;
  onStartSelling: () => void;
  onOpenOpportunityExplorer?: () => void;
  onOpenAutomatePricing?: () => void;
}

export const WhySellSection: React.FC<WhySellSectionProps> = ({
  onSelectStepModal,
  onStartSelling,
  onOpenOpportunityExplorer,
  onOpenAutomatePricing,
}) => {
  const [activeNav, setActiveNav] = useState<'why' | 'ready'>('why');
  const [activeStepId, setActiveStepId] = useState<string>(LAUNCH_STEPS[0].id);
  const manualNavLockUntilRef = useRef<number>(0);

  useEffect(() => {
    const updateActiveSection = () => {
      if (Date.now() < manualNavLockUntilRef.current) return;

      const readyEl = document.getElementById('how-it-works');
      if (!readyEl) return;

      const triggerY = Math.min(window.innerHeight * 0.38, 320);
      const readyRect = readyEl.getBoundingClientRect();

      if (readyRect.top > triggerY) {
        setActiveNav('why');
        return;
      }

      setActiveNav('ready');

      const stepEls = Array.from(
        document.querySelectorAll<HTMLElement>('[data-step-anchor]')
      );
      let currentId = LAUNCH_STEPS[0].id;
      for (const el of stepEls) {
        const id = el.getAttribute('data-step-anchor');
        if (id && el.getBoundingClientRect().top <= triggerY + 80) {
          currentId = id;
        }
      }
      setActiveStepId(currentId);
    };

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActiveSection();
      });
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const scrollTo = (id: string) => {
    if (id === 'top') {
      manualNavLockUntilRef.current = Date.now() + 650;
      setActiveNav('why');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="why-sell" className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Anchor Navigation Column matching collapsed/expanded states */}
          <aside className="md:col-span-3 md:sticky md:top-32" aria-label="Section navigation">
            <nav className="space-y-4">
              <button
                type="button"
                onClick={() => scrollTo('top')}
                className="block text-left text-[12px] font-medium text-[#334155] hover:text-[#FF6200] tracking-[0.04em] transition-colors"
              >
                BACK TO TOP
              </button>

              <button
                type="button"
                onClick={() => {
                  manualNavLockUntilRef.current = Date.now() + 650;
                  setActiveNav('why');
                  scrollTo('why-sell');
                }}
                className={`block text-left text-[15px] leading-snug transition-colors ${
                  activeNav === 'why'
                    ? 'font-extrabold text-[#161E27]'
                    : 'font-normal text-[#334155] hover:text-[#161E27]'
                }`}
              >
                Why sell from India to the US?
              </button>

              <div>
                <button
                  type="button"
                  onClick={() => {
                    manualNavLockUntilRef.current = Date.now() + 700;
                    setActiveNav('ready');
                    setActiveStepId(LAUNCH_STEPS[0].id);
                    scrollTo('how-it-works');
                  }}
                  className={`block text-left text-[15px] leading-snug transition-colors ${
                    activeNav === 'ready'
                      ? 'font-extrabold text-[#161E27]'
                      : 'font-normal text-[#334155] hover:text-[#161E27]'
                  }`}
                >
                  Ready to sell in the US?
                </button>

                {/* Indented Step 1–6 Sub-Navigation Tree shown only when Ready to sell steps are active */}
                {activeNav === 'ready' && (
                  <ul className="mt-3 ml-1 border-l-2 border-slate-200/90 space-y-2.5">
                    {LAUNCH_STEPS.map((step, idx) => {
                      const isStepActive = activeStepId === step.id;
                      return (
                        <li key={step.id} className="relative -ml-[2px]">
                          <button
                            type="button"
                            onClick={() => {
                              manualNavLockUntilRef.current = Date.now() + 700;
                              setActiveStepId(step.id);
                              setActiveNav('ready');
                              scrollTo(step.id);
                            }}
                            className={`block w-full text-left pl-3.5 py-0.5 text-[13px] leading-snug border-l-2 transition-colors ${
                              isStepActive
                                ? 'border-[#0066FF] text-[#161E27] font-semibold'
                                : 'border-transparent text-[#334155] hover:text-[#161E27]'
                            }`}
                          >
                            Step {idx + 1}: {step.title}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <button
                type="button"
                onClick={() => scrollTo('stories')}
                className="block text-left text-[14px] font-normal text-[#334155] hover:text-[#161E27] transition-colors"
              >
                Seller success stories
              </button>
            </nav>
          </aside>

          {/* Right Main Editorial Content Column */}
          <div className="md:col-span-9">
            <h2
              className="font-display font-extrabold text-[#161E27] tracking-[-0.03em] leading-[1.06] max-w-2xl"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 2.85rem)', textWrap: 'balance' }}
            >
              Why sell from India to the US globally?
            </h2>

            {/* 3 Unboxed Columns with Clean Line Icons */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-10">
              <div>
                <div className="mb-5 text-[#161E27]">
                  <svg
                    width="38"
                    height="38"
                    viewBox="0 0 40 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <rect
                      x="4"
                      y="6"
                      width="32"
                      height="22"
                      rx="2.5"
                      stroke="#161E27"
                      strokeWidth="2"
                    />
                    <path
                      d="M14 34H26M20 28V34"
                      stroke="#161E27"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M13 12H15.5L17.2 20H25.2L26.8 14.5H16.2"
                      stroke="#161E27"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="18.2" cy="23" r="1.3" fill="#161E27" />
                    <circle cx="24.2" cy="23" r="1.3" fill="#161E27" />
                  </svg>
                </div>

                <h3 className="font-display text-[19px] font-extrabold text-[#161E27] leading-[1.2] tracking-[-0.02em]">
                  Reach Global Customers
                </h3>

                <p className="mt-3 text-[13.5px] text-[#334155] leading-[1.6]">
                  Connect your Indian catalog directly with millions of US online shoppers across all 50 states. Explore{' '}
                  <button
                    type="button"
                    onClick={() => scrollTo('stats')}
                    className="underline underline-offset-2 text-[#161E27] hover:text-[#FF6200] font-medium transition-colors"
                  >
                    US market opportunities
                  </button>{' '}
                  and learn how digital storefronts build buyer trust from day one.
                </p>
              </div>

              <div>
                <div className="mb-5 text-[#161E27]">
                  <svg
                    width="38"
                    height="38"
                    viewBox="0 0 40 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 8V31H34"
                      stroke="#161E27"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M11 25L17 18L22 22L31 12"
                      stroke="#161E27"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M25.5 12H31V17.5"
                      stroke="#161E27"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <h3 className="font-display text-[19px] font-extrabold text-[#161E27] leading-[1.2] tracking-[-0.02em]">
                  Grow Your Business Internationally
                </h3>

                <p className="mt-3 text-[13.5px] text-[#334155] leading-[1.6]">
                  Reduce the impact of fluctuating domestic sales periods by tapping into year-round US shopping peaks. Review{' '}
                  <button
                    type="button"
                    onClick={() => scrollTo('benefits')}
                    className="underline underline-offset-2 text-[#161E27] hover:text-[#FF6200] font-medium transition-colors"
                  >
                    analytics and demand tools
                  </button>{' '}
                  to price competitively in USD.
                </p>
              </div>

              <div>
                <div className="mb-5 text-[#161E27]">
                  <svg
                    width="38"
                    height="38"
                    viewBox="0 0 40 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <rect
                      x="11"
                      y="10"
                      width="23"
                      height="20"
                      rx="2"
                      stroke="#161E27"
                      strokeWidth="2"
                    />
                    <path
                      d="M20 10V18H25V10"
                      stroke="#161E27"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M5 17H11M4 22H11M6 27H11"
                      stroke="#161E27"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <h3 className="font-display text-[19px] font-extrabold text-[#161E27] leading-[1.2] tracking-[-0.02em]">
                  Expand Your Brand Worldwide
                </h3>

                <p className="mt-3 text-[13.5px] text-[#334155] leading-[1.6]">
                  Build international brand equity from a single Indian operations hub. Streamline logistics with{' '}
                  <button
                    type="button"
                    onClick={() => scrollTo('fulfillment')}
                    className="underline underline-offset-2 text-[#161E27] hover:text-[#FF6200] font-medium transition-colors"
                  >
                    FBA and FBM fulfillment
                  </button>
                  , prepare your{' '}
                  <button
                    type="button"
                    onClick={() => scrollTo('requirements')}
                    className="underline underline-offset-2 text-[#161E27] hover:text-[#FF6200] font-medium transition-colors"
                  >
                    export documents
                  </button>
                  , and scale into global markets.
                </p>
              </div>
            </div>

            {/* Warm Stone Statistics Card inside shared sticky-rail track */}
            <StatsSection />

            {/* Did You Know? Launch Guide Callout Card */}
            <div className="mt-8 relative overflow-hidden bg-[#F7F5F0] rounded-2xl p-7 sm:p-9 pl-8 sm:pl-11">
              <div
                className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#FF6200]"
                aria-hidden="true"
              />

              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#FF6200] text-white text-xs font-extrabold shrink-0">
                  ?
                </span>
                <span className="font-display font-bold text-[15px] text-[#FF6200]">
                  Did you know?
                </span>
              </div>

              <h3 className="mt-2.5 font-display font-extrabold text-[22px] sm:text-[25px] text-[#161E27] tracking-[-0.02em] leading-snug">
                A structured launch guide helps you enter the US faster
              </h3>

              <p className="mt-3 text-[13.5px] sm:text-[14px] text-[#334155] leading-[1.6] max-w-2xl">
                Preparation matters—and for Indian exporters, the first 90 days of cross-border
                selling set the foundation. Aligning product compliance, brand registration,
                fulfillment, and landed pricing early keeps your launch smooth whether you are new
                to e-commerce or expanding an established Indian brand.
              </p>

              <p className="mt-3.5 text-[13.5px] sm:text-[14px] text-[#334155] leading-[1.6] max-w-2xl">
                Reviewing your{' '}
                <strong className="font-bold text-[#161E27]">
                  8 required export &amp; tax documents
                </strong>{' '}
                and comparing FBA vs. FBM shipping upfront helps prevent account verification delays
                and early stockouts.
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => scrollTo('how-it-works')}
                  className="inline-flex items-center gap-2 text-[14px] font-bold text-[#161E27] hover:text-[#FF6200] transition-colors group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6200] rounded-sm"
                >
                  <span>Learn more about the 6-Step Launch Guide</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </button>
              </div>

              <p className="mt-5 text-[11px] italic text-slate-500">
                Independent cross-border readiness guidance by IndusBridge for Indian businesses expanding to US marketplaces.
              </p>
            </div>

            {/* Ready to Sell in the US? (6-Step Editorial Guide inside shared sticky-rail track) */}
            <HowItWorksSection
              onSelectStepModal={onSelectStepModal}
              onStartSelling={onStartSelling}
              onOpenOpportunityExplorer={onOpenOpportunityExplorer}
              onOpenAutomatePricing={onOpenAutomatePricing}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
