import React from 'react';
import { Info } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onStartSelling: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartSelling }) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="bg-[#F7F5F0] border-b border-slate-200/80">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 md:pt-8 md:pb-20">
        {/* Centered Dark Slate Notice Bar */}
        <div className="max-w-[820px] mx-auto mb-10 md:mb-14">
          <div className="bg-[#232F3E] text-white rounded-lg shadow-md px-5 py-3 flex items-start sm:items-center gap-3 text-xs sm:text-[13px]">
            <Info className="w-4 h-4 text-white shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            <p className="text-slate-100 leading-snug">
              If you&apos;re based in India and want to export to the US, view our{' '}
              <button
                type="button"
                onClick={() => scrollToSection('requirements')}
                className="underline underline-offset-2 font-medium text-white hover:text-orange-300 transition-colors"
              >
                document checklist
              </button>
              . Compare{' '}
              <button
                type="button"
                onClick={() => scrollToSection('fulfillment')}
                className="underline underline-offset-2 font-medium text-white hover:text-orange-300 transition-colors"
              >
                US fulfillment options
              </button>{' '}
              or read the{' '}
              <button
                type="button"
                onClick={() => scrollToSection('faq')}
                className="underline underline-offset-2 font-medium text-white hover:text-orange-300 transition-colors"
              >
                India-to-US beginner FAQs
              </button>
              .
            </p>
          </div>
        </div>

        {/* Side-by-Side 2-Column Hero Split starting at md (768px+) so image stays beside text */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="md:col-span-6 lg:col-span-6">
            <p className="text-xs sm:text-[13px] font-medium text-[#161E27] mb-3">
              Global Selling
            </p>

            <h1
              className="font-display font-extrabold text-[#161E27] tracking-[-0.03em] leading-[1.03] max-w-[520px]"
              style={{
                fontSize: 'clamp(2.25rem, 4.2vw, 3.85rem)',
                textWrap: 'balance',
              }}
            >
              How to sell from India to the US
            </h1>

            <p className="mt-5 text-[15px] lg:text-[18px] text-[#232F3E] leading-[1.5] max-w-[490px]">
              Learn how to expand your Indian business to international customers in the US. Find
              out how to register your seller account, list products, and choose shipping and
              fulfillment methods.
            </p>

            {/* Dual Pill CTAs with Micro-Captions Above */}
            <div className="mt-8 flex flex-wrap items-end gap-4 sm:gap-5">
              <div>
                <div className="text-[11px] font-medium text-[#334155] mb-2 pl-2">
                  New to global export?
                </div>
                <button
                  type="button"
                  onClick={onStartSelling}
                  className="inline-flex items-center justify-center px-6 lg:px-7 py-3 text-[14px] lg:text-[15px] font-bold text-[#161E27] bg-[#FF6200] hover:bg-[#E55800] rounded-full transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6200] focus-visible:ring-offset-2 min-h-[46px]"
                >
                  Sign up*
                </button>
              </div>

              <div>
                <div className="text-[11px] font-medium text-[#334155] mb-2 pl-2">
                  Already selling in India?
                </div>
                <button
                  type="button"
                  onClick={() => scrollToSection('how-it-works')}
                  className="inline-flex items-center justify-center px-6 lg:px-7 py-3 text-[14px] lg:text-[15px] font-bold text-[#161E27] bg-transparent border border-[#161E27] hover:bg-[#161E27] hover:text-white rounded-full transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#161E27] focus-visible:ring-offset-2 min-h-[46px]"
                >
                  Expand to the US
                </button>
              </div>
            </div>

            <p className="mt-5 text-[11px] text-slate-500">
              *Independent educational export guide by IndusBridge. Not affiliated with or endorsed by Amazon.
            </p>
          </div>

          {/* Right Rounded Portrait Visual Side-by-Side with Text */}
          <div className="md:col-span-6 lg:col-span-6 flex justify-center md:justify-end">
            <div className="w-full max-w-[380px] lg:max-w-[445px]">
              <div className="rounded-2xl overflow-hidden shadow-md bg-[#F7F5F0]">
                <SafeImage
                  src="/assets/aistudio/image_e821d1a0.png"
                  alt="Seller carrying export shipping boxes with a US marketplace product card preview"
                  className="w-full h-auto block object-cover scale-[1.01]"
                  fallbackTitle="India to USA Export Operations"
                  eager
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
