import React from 'react';
import { Linkedin, Globe, Mail, Share2 } from 'lucide-react';

interface FooterProps {
  onOpenLegal: (type: 'about' | 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-navy-950 text-slate-300 pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('hero');
              }}
              className="inline-flex flex-col items-start text-white tracking-tight"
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
                  stroke="#FF6200"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M82 2L88.5 3L85 8.5"
                  stroke="#FF6200"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            <p className="mt-4 text-xs text-slate-400 leading-relaxed max-w-sm">
              Independent cross-border trade education and onboarding portal helping Indian
              entrepreneurs prepare for international e-commerce expansion to the United States.
            </p>
            <p className="mt-3 text-[11px] text-slate-500 leading-relaxed max-w-sm">
              Notice: IndusBridge is an independent advisory resource and is not affiliated with,
              sponsored by, or officially endorsed by Amazon.com, Inc.
            </p>

            {/* Social Media Icons */}
            <div className="mt-5 flex items-center gap-3">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('contact');
                }}
                aria-label="Connect via LinkedIn inquiry"
                className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-slate-300 hover:text-white hover:border-orange-500 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#why-sell"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('why-sell');
                }}
                aria-label="Global Marketplace Resources"
                className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-slate-300 hover:text-white hover:border-orange-500 transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="mailto:advisory@indusbridge-export.example"
                aria-label="Email IndusBridge Advisory"
                className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-slate-300 hover:text-white hover:border-orange-500 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => scrollTo('stories')}
                aria-label="Seller Community Stories"
                className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-slate-300 hover:text-white hover:border-orange-500 transition-colors"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* About Us */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-white tracking-wide mb-4">
              About Us
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('about')}
                  className="hover:text-white transition-colors text-left"
                >
                  About IndusBridge
                </button>
              </li>
              <li>
                <a
                  href="#stories"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('stories');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Success Stories
                </a>
              </li>
              <li>
                <a
                  href="#stats"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('stats');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Market Benchmarks
                </a>
              </li>
            </ul>
          </div>

          {/* Global Selling */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-white tracking-wide mb-4">
              Global Selling
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a
                  href="#why-sell"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('why-sell');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Why Sell Globally?
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('how-it-works');
                  }}
                  className="hover:text-white transition-colors"
                >
                  How It Works
                </a>
              </li>
              <li>
                <a
                  href="#fulfillment"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('fulfillment');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Shipping & Fulfillment
                </a>
              </li>
              <li>
                <a
                  href="#benefits"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('benefits');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Seller Benefits
                </a>
              </li>
            </ul>
          </div>

          {/* Seller Resources */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-white tracking-wide mb-4">
              Seller Resources
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a
                  href="#requirements"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('requirements');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Required Documents
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('faq');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Seller FAQ
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="hover:text-white transition-colors text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="hover:text-white transition-colors text-left"
                >
                  Terms & Conditions
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-white tracking-wide mb-4">
              Contact Information
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>Bandra Kurla Complex, Mumbai 400051, India</li>
              <li className="font-mono tabular-nums text-slate-300">+91 22 4000 8200</li>
              <li>
                <a
                  href="mailto:advisory@indusbridge-export.example"
                  className="hover:text-white transition-colors break-all"
                >
                  advisory@indusbridge-export.example
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('contact');
                  }}
                  className="text-orange-400 hover:text-orange-300 font-medium transition-colors"
                >
                  Send an Inquiry
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} IndusBridge Global Export Advisory. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-slate-300 transition-colors"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-slate-300 transition-colors"
            >
              Terms & Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
