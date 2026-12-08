import React from 'react';
import {
  Globe,
  Award,
  BarChart3,
  Boxes,
  Megaphone,
  Compass,
} from 'lucide-react';
import { SELLER_BENEFITS, SellerBenefit } from '../data/globalSellingData';

const getBenefitIcon = (id: string) => {
  switch (id) {
    case 'intl-access':
      return <Globe className="w-5 h-5 text-orange-600" />;
    case 'brand-building':
      return <Award className="w-5 h-5 text-orange-600" />;
    case 'business-analytics':
      return <BarChart3 className="w-5 h-5 text-orange-600" />;
    case 'inventory-mgmt':
      return <Boxes className="w-5 h-5 text-orange-600" />;
    case 'advertising':
      return <Megaphone className="w-5 h-5 text-orange-600" />;
    default:
      return <Compass className="w-5 h-5 text-orange-600" />;
  }
};

export const BenefitsSection: React.FC = () => {
  return (
    <section
      id="benefits"
      className="py-16 lg:py-24 bg-[#F7F5F0] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-orange-600 tracking-wide">
            Seller Benefits
          </p>
          <h2
            className="mt-2 font-display font-bold text-navy-900 tracking-tight"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
          >
            Operational Capabilities Built for Cross-Border Scale
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Modern international marketplaces equip Indian exporters with analytics, brand
            safeguards, and demand-generation tools managed from a unified dashboard.
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SELLER_BENEFITS.map((benefit: SellerBenefit) => (
            <article
              key={benefit.id}
              className={`rounded-xl border p-6 sm:p-7 flex flex-col justify-between transition-colors ${
                benefit.featured
                  ? 'lg:col-span-2 bg-navy-900 text-white border-navy-900'
                  : 'lg:col-span-1 bg-white text-navy-900 border-slate-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      benefit.featured ? 'bg-white/10' : 'bg-slate-100'
                    }`}
                  >
                    {getBenefitIcon(benefit.id)}
                  </div>
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums ${
                      benefit.featured ? 'text-orange-400' : 'text-slate-400'
                    }`}
                  >
                    {benefit.number}
                  </span>
                </div>

                <h3
                  className={`font-display text-xl font-bold ${
                    benefit.featured ? 'text-white' : 'text-navy-900'
                  }`}
                >
                  {benefit.title}
                </h3>

                <p
                  className={`mt-2.5 text-sm leading-relaxed max-w-xl ${
                    benefit.featured ? 'text-slate-300 tracking-wide' : 'text-slate-600'
                  }`}
                >
                  {benefit.description}
                </p>
              </div>

              <div
                className={`mt-6 pt-4 border-t text-xs font-medium ${
                  benefit.featured
                    ? 'border-white/15 text-orange-300'
                    : 'border-slate-100 text-slate-500'
                }`}
              >
                {benefit.detail}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
