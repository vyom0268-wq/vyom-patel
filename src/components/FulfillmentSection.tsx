import React from 'react';
import { Check, Scale, ArrowRight } from 'lucide-react';
import { FULFILLMENT_OPTIONS } from '../data/globalSellingData';
import { SafeImage } from './SafeImage';

interface FulfillmentSectionProps {
  onCompareOptions: () => void;
  onStartSelling: () => void;
}

export const FulfillmentSection: React.FC<FulfillmentSectionProps> = ({
  onCompareOptions,
  onStartSelling,
}) => {
  return (
    <section
      id="fulfillment"
      className="py-16 lg:py-24 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-orange-600 tracking-wide">
              Shipping & Fulfillment
            </p>
            <h2
              className="mt-2 font-display font-bold text-navy-900 tracking-tight"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              Choose How Orders Reach US Customers
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Export sellers can store inventory inside US fulfillment centers or dispatch
              individual orders directly from India—or combine both strategies by SKU.
            </p>
          </div>

          <button
            type="button"
            onClick={onCompareOptions}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-[#161E27] bg-white hover:bg-[#161E27] hover:text-white border border-[#161E27] rounded-full transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto min-h-[44px]"
          >
            <Scale className="w-4 h-4 text-[#FF6200]" />
            <span>Compare Options</span>
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {FULFILLMENT_OPTIONS.map((option) => (
            <article
              key={option.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] max-h-64 w-full bg-slate-100 border-b border-slate-200 overflow-hidden">
                <SafeImage
                  src={option.image}
                  alt={option.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackTitle={option.title}
                />
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col">
                <div className="text-xs font-mono font-medium text-slate-500">
                  {option.code}
                </div>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-navy-900">
                  {option.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {option.subtitle}
                </p>

                <ul className="mt-6 space-y-3 flex-1">
                  {option.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-slate-800"
                    >
                      <Check
                        className="w-4 h-4 text-orange-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
                    {option.bestFor}
                  </p>
                  <button
                    type="button"
                    onClick={onStartSelling}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-700 hover:text-orange-800 whitespace-nowrap shrink-0 py-1.5"
                  >
                    <span>Plan This Model</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
