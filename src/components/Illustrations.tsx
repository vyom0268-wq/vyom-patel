import React from 'react';

interface IllustrationProps {
  type: 'customers' | 'growth' | 'brand';
}

export const WhySellIllustration: React.FC<IllustrationProps> = ({ type }) => {
  if (type === 'customers') {
    return (
      <svg
        viewBox="0 0 360 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        <rect width="360" height="210" fill="#F8FAFC" />
        {/* Subtle coordinate grid */}
        <path d="M0 52.5H360M0 105H360M0 157.5H360" stroke="#E2E8F0" strokeWidth="1" />
        <path d="M90 0V210M180 0V210M270 0V210" stroke="#E2E8F0" strokeWidth="1" />

        {/* India Origin Node */}
        <circle cx="88" cy="138" r="24" fill="#FFFFFF" stroke="#0B192C" strokeWidth="1.5" />
        <circle cx="88" cy="138" r="6" fill="#EA580C" />
        <rect x="54" y="170" width="68" height="22" rx="4" fill="#0B192C" />
        <text x="88" y="185" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          INDIA HUB
        </text>

        {/* USA Destination Node */}
        <circle cx="272" cy="76" r="28" fill="#FFFFFF" stroke="#0B192C" strokeWidth="1.5" />
        <rect x="256" y="62" width="32" height="28" rx="3" fill="#F1F5F9" stroke="#0B192C" strokeWidth="1.5" />
        <path d="M256 71H288M272 62V90" stroke="#EA580C" strokeWidth="1.5" />
        <rect x="234" y="112" width="76" height="22" rx="4" fill="#0B192C" />
        <text x="272" y="127" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          USA BUYERS
        </text>

        {/* Trade Route Arc */}
        <path
          d="M110 124C152 62 204 52 242 68"
          stroke="#EA580C"
          strokeWidth="2.5"
          strokeDasharray="5 4"
          strokeLinecap="round"
        />
        <polygon points="244,69 235,62 238,72" fill="#EA580C" />

        {/* Orbiting buyer rings */}
        <circle cx="272" cy="76" r="40" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 3" />
      </svg>
    );
  }

  if (type === 'growth') {
    return (
      <svg
        viewBox="0 0 360 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        <rect width="360" height="210" fill="#F8FAFC" />
        {/* Baseline grid */}
        <path d="M40 165H320" stroke="#CBD5E1" strokeWidth="1.5" />
        <path d="M40 125H320M40 85H320M40 45H320" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 3" />

        {/* Ascending Growth Bars */}
        <rect x="64" y="132" width="34" height="33" rx="3" fill="#CBD5E1" />
        <rect x="114" y="112" width="34" height="53" rx="3" fill="#94A3B8" />
        <rect x="164" y="88" width="34" height="77" rx="3" fill="#1E3A5F" />
        <rect x="214" y="64" width="34" height="101" rx="3" fill="#0B192C" />
        <rect x="264" y="42" width="34" height="123" rx="3" fill="#EA580C" />

        {/* Trend Curve */}
        <path
          d="M81 124L131 103L181 78L231 54L281 30"
          stroke="#0B192C"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="281" cy="30" r="5" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.5" />

        {/* USD Currency Marker */}
        <rect x="52" y="28" width="84" height="28" rx="4" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
        <text x="94" y="46" textAnchor="middle" fill="#0B192C" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          USD SCALE
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      <rect width="360" height="210" fill="#F8FAFC" />
      <circle cx="180" cy="105" r="76" stroke="#E2E8F0" strokeWidth="1.5" />
      <circle cx="180" cy="105" r="54" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="4 4" />

      {/* Central Storefront / Brand Box */}
      <rect x="122" y="64" width="116" height="86" rx="6" fill="#FFFFFF" stroke="#0B192C" strokeWidth="1.75" />
      <rect x="122" y="64" width="116" height="24" rx="5" fill="#0B192C" />
      <circle cx="136" cy="76" r="3" fill="#EA580C" />
      <circle cx="146" cy="76" r="3" fill="#64748B" />
      <circle cx="156" cy="76" r="3" fill="#64748B" />

      {/* Product Tile Inside Storefront */}
      <rect x="136" y="100" width="40" height="36" rx="4" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
      <path d="M148 118L155 124L165 112" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Brand Lines */}
      <rect x="186" y="103" width="38" height="6" rx="2" fill="#0B192C" />
      <rect x="186" y="115" width="30" height="5" rx="2" fill="#94A3B8" />
      <rect x="186" y="126" width="36" height="8" rx="2" fill="#EA580C" />

      {/* Trademark Shield Accent */}
      <path
        d="M254 46L272 53V68C272 79 264 88 254 92C244 88 236 79 236 68V53L254 46Z"
        fill="#FFFFFF"
        stroke="#0B192C"
        strokeWidth="1.75"
      />
      <path d="M248 69L252 73L261 63" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};
