export interface WhySellItem {
  id: string;
  title: string;
  description: string;
  highlight: string;
  illustrationKey: 'customers' | 'growth' | 'brand';
}

export interface StatItem {
  id: string;
  label: string;
  value: number;
  prefix?: string;
  suffix: string;
  decimals?: number;
  caption: string;
}

export interface LaunchStep {
  stepNumber: string;
  id: string;
  title: string;
  shortDesc: string;
  iconName: 'package-search' | 'user-check' | 'shield-check' | 'list-plus' | 'plane' | 'trending-up';
  estimatedTime: string;
  overview: string;
  actionChecklist: string[];
  keyTip: string;
}

export interface DocumentRequirement {
  id: string;
  title: string;
  summary: string;
  indianContext: string;
}

export interface FulfillmentOption {
  id: 'fba' | 'fbm';
  code: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  features: string[];
  bestFor: string;
}

export interface ComparisonRow {
  dimension: string;
  fba: string;
  fbm: string;
}

export interface SellerBenefit {
  id: string;
  number: string;
  title: string;
  description: string;
  detail: string;
  featured?: boolean;
}

export interface SuccessStory {
  id: string;
  name: string;
  role: string;
  company: string;
  city: string;
  destination: string;
  category: string;
  portrait: string;
  quote: string;
  outcomeMetric: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_india_usa_export_1796622413319.jpg';

export const WHY_SELL_ITEMS: WhySellItem[] = [
  {
    id: 'reach-customers',
    title: 'Reach Global Customers',
    description:
      'Connect your Indian manufacturing and artisan catalog directly with millions of active online shoppers across all 50 US states without building overseas retail stores.',
    highlight: 'Direct India-to-USA storefront presence',
    illustrationKey: 'customers',
  },
  {
    id: 'grow-business',
    title: 'Grow Your Business Internationally',
    description:
      'Diversify beyond domestic seasonality by tapping into year-round US shopping peaks, dollar-denominated payouts, and high-margin export product categories.',
    highlight: 'USD revenue diversification & scale',
    illustrationKey: 'growth',
  },
  {
    id: 'expand-brand',
    title: 'Expand Your Brand Worldwide',
    description:
      'Build lasting international brand equity with localized product listings, verified trademark protection tools, and consistent packaging standards trusted by US buyers.',
    highlight: 'Long-term international brand equity',
    illustrationKey: 'brand',
  },
];

export const ILLUSTRATIVE_STATS: StatItem[] = [
  {
    id: 'market-opps',
    label: 'Global Market Opportunities',
    value: 1.1,
    prefix: '$',
    suffix: 'T+',
    decimals: 1,
    caption: 'Illustrative annual US online retail volume across consumer categories',
  },
  {
    id: 'intl-customers',
    label: 'International Customers',
    value: 240,
    suffix: 'M+',
    decimals: 0,
    caption: 'Illustrative active US digital buyers reachable via marketplace storefronts',
  },
  {
    id: 'product-categories',
    label: 'Worldwide Product Categories',
    value: 30,
    suffix: '+',
    decimals: 0,
    caption: 'Illustrative major categories open to compliant Indian export goods',
  },
  {
    id: 'growth-potential',
    label: 'Business Growth Opportunities',
    value: 3.2,
    suffix: 'x',
    decimals: 1,
    caption: 'Illustrative multi-region revenue expansion benchmark for export-ready catalogs',
  },
];

export const LAUNCH_STEPS: LaunchStep[] = [
  {
    stepNumber: '01',
    id: 'choose-products',
    title: 'Choose Your Products',
    shortDesc: 'Identify export-ready Indian SKUs with strong US buyer demand, healthy unit margins, and clear compliance eligibility.',
    iconName: 'package-search',
    estimatedTime: 'Weeks 1–2',
    overview:
      'Successful cross-border selling starts with disciplined product selection. Focus on lightweight, durable, high-value Indian specialties—such as home textiles, brassware, kitchen essentials, organic wellness, or leather accessories—while verifying US import regulations.',
    actionChecklist: [
      'Evaluate US category demand, competitive pricing, and landed margin after air/sea freight',
      'Check HS codes and US FDA, CPSC, or FCC product compliance requirements before shipping',
      'Start with 5 to 15 high-conviction hero SKUs rather than an oversized catalog',
    ],
    keyTip: 'Prioritize compact, non-fragile products with strong story and differentiation over commodity items.',
  },
  {
    stepNumber: '02',
    id: 'create-account',
    title: 'Create Your Seller Account',
    shortDesc: 'Register your North America seller profile with verified Indian business documents, identity proof, and payout credentials.',
    iconName: 'user-check',
    estimatedTime: 'Days 3–7',
    overview:
      'Set up a dedicated North America marketplace seller account using your Indian entity details. Ensure every name, address, and tax number matches your official government and banking records to pass identity verification smoothly.',
    actionChecklist: [
      'Prepare PAN card, passport or Aadhaar, and GST/business registration certificate',
      'Link an international payment receiving solution capable of USD-to-INR settlement',
      'Complete video or document identity verification with clear, unedited scans',
    ],
    keyTip: 'Exact spelling consistency across your PAN, bank statement, and registration profile prevents verification delays.',
  },
  {
    stepNumber: '03',
    id: 'register-brand',
    title: 'Register Your Brand',
    shortDesc: 'Protect your brand name and unlock enhanced storefront layouts, rich imagery, and intellectual property safeguards.',
    iconName: 'shield-check',
    estimatedTime: 'Weeks 2–6',
    overview:
      'If you manufacture or sell private-label goods, filing a US trademark (USPTO) or working with an accredited IP attorney unlocks brand protection tools, A+ rich product descriptions, and dedicated storefront pages.',
    actionChecklist: [
      'Verify brand name availability in the US trademark database before printing packaging',
      'Apply for trademark registration to access enhanced brand content and listing protection',
      'Prepare high-resolution brand logo, packaging inserts, and GS1-registered UPC/EAN barcodes',
    ],
    keyTip: 'Pending trademark applications can often initiate brand enrollment earlier than full registration.',
  },
  {
    stepNumber: '04',
    id: 'list-products',
    title: 'List Your Products',
    shortDesc: 'Build conversion-focused US product pages with localized American English copy, clear sizing, and studio photography.',
    iconName: 'list-plus',
    estimatedTime: 'Days 4–10',
    overview:
      'US shoppers expect clear, benefit-driven product listings tailored to American sizing, imperial measurements (inches, ounces), and lifestyle photography. Accurate categorization ensures buyers find your catalog effortlessly.',
    actionChecklist: [
      'Create clean white-background main photos plus 5–6 lifestyle and dimension callout images',
      'Write natural American English titles and bullet points highlighting materials and care',
      'Convert metric dimensions and weights into inches and pounds for US buyer clarity',
    ],
    keyTip: 'Localized US measurements and clear care instructions significantly reduce cross-border return rates.',
  },
  {
    stepNumber: '05',
    id: 'ship-inventory',
    title: 'Ship Your Inventory',
    shortDesc: 'Select between third-party US warehouse fulfillment (FBA) or direct merchant dispatch (FBM) with customs clearance.',
    iconName: 'plane',
    estimatedTime: 'Weeks 2–4',
    overview:
      'Coordinate international air express or ocean LCL freight from India to the United States with proper commercial invoices, packing lists, and Importer of Record (IOR) arrangements so stock arrives ready for sale.',
    actionChecklist: [
      'Obtain your Importer Exporter Code (IEC) and AD Code registration at your Indian export port',
      'Partner with a cross-border freight forwarder experienced in DDP (Delivered Duty Paid) shipping',
      'Apply scannable FNSKU or courier labels matching marketplace carton specifications',
    ],
    keyTip: 'Use air freight for initial test batches to validate demand quickly before scaling with ocean cargo.',
  },
  {
    stepNumber: '06',
    id: 'manage-grow',
    title: 'Manage and Grow Your Business',
    shortDesc: 'Track unit profitability, replenish stock ahead of US seasonal peaks, and refine visibility with targeted campaigns.',
    iconName: 'trending-up',
    estimatedTime: 'Ongoing',
    overview:
      'Once live in the US market, monitor conversion rates, buyer feedback, and inventory velocity weekly. Plan replenishment 6–8 weeks ahead of major US events like Prime-season sales, Back-to-School, and Q4 holidays.',
    actionChecklist: [
      'Monitor landed unit economics including marketplace fees, duties, and ad spend',
      'Set reorder triggers so fast-moving US warehouse stock never runs out',
      'Analyze search term reports and customer reviews to improve product variations',
    ],
    keyTip: 'Maintaining steady inventory availability protects search visibility and organic ranking momentum.',
  },
];

export const DOCUMENT_REQUIREMENTS: DocumentRequirement[] = [
  {
    id: 'pan-id',
    title: 'PAN Card / Government ID',
    summary: 'Valid Indian PAN Card along with a Passport or National ID for primary beneficial owner verification.',
    indianContext: 'Must match the authorized signatory name on business records.',
  },
  {
    id: 'business-info',
    title: 'Business Information',
    summary: 'Legal entity name, registered Indian office address, and incorporation, LLP, or proprietorship proof.',
    indianContext: 'GST certificate, MSME Udyam, or Shop & Establishment license accepted.',
  },
  {
    id: 'email-address',
    title: 'Email Address',
    summary: 'Dedicated corporate email account for seller dashboard credentials, buyer messages, and compliance alerts.',
    indianContext: 'Use a monitored domain email rather than personal shared inboxes.',
  },
  {
    id: 'mobile-number',
    title: 'Mobile Number',
    summary: 'Active Indian mobile number (+91) capable of receiving SMS or authenticator two-step verification codes.',
    indianContext: 'Required for primary account security and verification OTPs.',
  },
  {
    id: 'bank-account',
    title: 'Bank Account Details',
    summary: 'Current account statement or cancelled cheque from an Indian commercial bank for business verification.',
    indianContext: 'Statement should clearly display entity name, address, and IFSC code.',
  },
  {
    id: 'intl-payment',
    title: 'International Payment Method',
    summary: 'Globally enabled credit/debit card for marketplace fees plus a USD-receiving payout account or PSP.',
    indianContext: 'Supports compliant e-FIRA / BRC export remittance documentation in India.',
  },
  {
    id: 'tax-info',
    title: 'Tax Information',
    summary: 'Indian GSTIN, Importer Exporter Code (IEC), and completed US W-8BEN / W-8BEN-E non-US tax declaration.',
    indianContext: 'W-8BEN establishes foreign seller status so US withholding is handled properly.',
  },
  {
    id: 'product-details',
    title: 'Product Details',
    summary: 'SKU catalog list, HS export codes, GS1 UPC/EAN barcodes, and category safety or testing certificates.',
    indianContext: 'Essential for smooth Indian export customs and US CBP entry clearance.',
  },
];

export const FULFILLMENT_OPTIONS: FulfillmentOption[] = [
  {
    id: 'fba',
    code: 'Option 01',
    title: 'Fulfillment by Amazon (FBA)',
    subtitle:
      'Send bulk export inventory from India to US fulfillment centers. The marketplace network handles storage, last-mile US delivery, and buyer support.',
    image: '/src/assets/images/fulfillment_fba_warehouse_1796622414254.jpg',
    imageAlt: 'Modern US warehouse fulfillment aisles with stacked export pallets and dispatch bays',
    features: [
      'Inventory storage across regional US fulfillment centers',
      'Order packing with standardized protective materials',
      'Fast domestic US shipping management & Prime eligibility',
      '24/7 local buyer customer service and returns handling',
    ],
    bestFor: 'Ideal for high-velocity products targeting fast 1–2 day US delivery conversion.',
  },
  {
    id: 'fbm',
    code: 'Option 02',
    title: 'Fulfilled by Merchant (FBM)',
    subtitle:
      'Store inventory in your Indian facility or a third-party logistics partner, packing and dispatching international orders directly as US buyers purchase.',
    image: '/src/assets/images/fulfillment_fbm_atelier_1796622415040.jpg',
    imageAlt: 'Indian export specialist packing ceramic and textile orders at a clean shipping workstation',
    features: [
      'Seller-managed inventory with zero long-term US storage fees',
      'Seller-managed custom packaging and branded unboxing',
      'Flexible international courier shipping arrangements (DHL, FedEx, UPS)',
      'Direct order management for made-to-order or oversized items',
    ],
    bestFor: 'Ideal for custom-made items, slow-moving catalogs, or testing initial US demand.',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimension: 'Storage Location',
    fba: 'Stored inside US regional fulfillment warehouses',
    fbm: 'Stored at your Indian warehouse or chosen 3PL',
  },
  {
    dimension: 'US Delivery Speed',
    fba: '1–2 business days across most US zip codes',
    fbm: '4–10 business days via international air express',
  },
  {
    dimension: 'Upfront Logistics',
    fba: 'Bulk air or ocean freight + US customs clearance first',
    fbm: 'Ship individual parcels per confirmed customer order',
  },
  {
    dimension: 'Returns & Support',
    fba: 'Handled locally in the US by marketplace support teams',
    fbm: 'Managed directly by seller with international return policy',
  },
  {
    dimension: 'Fee Structure',
    fba: 'Per-unit pick/pack fee + monthly US storage fee',
    fbm: 'Courier freight per parcel + zero warehouse storage fee',
  },
];

export const SELLER_BENEFITS: SellerBenefit[] = [
  {
    id: 'intl-access',
    number: '01',
    title: 'International Market Access',
    description:
      'Launch into the world’s largest consumer e-commerce economy from your Indian office without incorporating a physical US subsidiary on day one.',
    detail: 'Reach all 50 US states with localized USD storefront checkout',
    featured: true,
  },
  {
    id: 'brand-building',
    number: '02',
    title: 'Brand Building',
    description:
      'Showcase Indian craftsmanship and modern manufacturing with rich A+ comparison charts, custom storefront pages, and brand story modules.',
    detail: 'Protect brand IP and elevate perceived product value',
  },
  {
    id: 'business-analytics',
    number: '03',
    title: 'Business Analytics',
    description:
      'Make inventory and pricing decisions backed by unit-session conversion rates, search keyword demand trends, and regional sales breakdowns.',
    detail: 'Clear visibility into traffic, conversion, and landed margins',
  },
  {
    id: 'inventory-mgmt',
    number: '04',
    title: 'Inventory Management',
    description:
      'Monitor sell-through rates, restock alerts, and warehouse aging metrics so your India-to-USA supply chain stays lean and well-stocked.',
    detail: 'Forecast replenishment timelines across air and ocean lanes',
  },
  {
    id: 'advertising',
    number: '05',
    title: 'Advertising Opportunities',
    description:
      'Accelerate early product discovery among high-intent US shoppers using targeted sponsored product placements and brand header campaigns.',
    detail: 'Pay-per-click visibility matched to US buyer search queries',
  },
  {
    id: 'global-expansion',
    number: '06',
    title: 'Global Business Expansion',
    description:
      'Use your proven US catalog, customer reviews, and operational playbook as a springboard into Canada, the UK, and European marketplaces.',
    detail: 'Scalable cross-border operations built from a single base',
    featured: true,
  },
];

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: 'story-arjun',
    name: 'Arjun Mehta',
    role: 'Founder & Managing Director',
    company: 'Surya Loom Home Exports',
    city: 'Jaipur, India',
    destination: 'Exporting to USA',
    category: 'Handloom Cushion Covers & Table Linens',
    portrait: '/src/assets/images/seller_portrait_arjun_1796622415265.jpg',
    quote:
      '“Standardizing our carton labeling and shifting our top 12 block-printed cushion SKUs to US warehouse fulfillment cut delivery times from nine days to two, lifting repeat seasonal orders across Texas and California.”',
    outcomeMetric: 'Illustrative Case: Expanded from 12 to 48 US SKUs in 14 months',
  },
  {
    id: 'story-meera',
    name: 'Meera Nair',
    role: 'Co-Founder',
    company: 'Malabar Botanical Craft',
    city: 'Kochi, India',
    destination: 'Exporting to USA',
    category: 'Single-Origin Spices & Herbal Infusions',
    portrait: '/src/assets/images/seller_portrait_meera_1796622416040.jpg',
    quote:
      '“Once we completed US FDA prior-notice compliance and localized our packaging into ounces with clear brewing guides, American specialty tea buyers became our fastest-growing revenue channel.”',
    outcomeMetric: 'Illustrative Case: 62% of annual revenue now generated in USD',
  },
  {
    id: 'story-vikram',
    name: 'Vikram Kulkarni',
    role: 'Director of Operations',
    company: 'Deccan Precision Kitchenware',
    city: 'Pune, India',
    destination: 'Exporting to USA',
    category: 'Tri-Ply Stainless Steel Cookware',
    portrait: '/src/assets/images/seller_portrait_vikram_1796622417487.jpg',
    quote:
      '“Combining ocean freight replenishment for heavy cookware sets with FBM air dispatch for spare lids gave us full margin control while keeping our bestseller stock uninterrupted through Q4.”',
    outcomeMetric: 'Illustrative Case: Zero Q4 stockouts across 4 US fulfillment regions',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How can I sell products from India to the USA?',
    answer:
      'You can sell from India to the USA by selecting export-compliant products, registering a North America marketplace seller account using your Indian business credentials, securing an Importer Exporter Code (IEC), listing your products in US dollars with localized imagery, and shipping stock either to US fulfillment centers (FBA) or directly to buyers via international couriers (FBM).',
  },
  {
    id: 'faq-2',
    question: 'What documents are required?',
    answer:
      'Typically you need a valid Indian PAN card, Passport or Aadhaar for identity verification, business registration proof (such as GST certificate or Partnership/Incorporation deed), an Importer Exporter Code (IEC) for customs clearance, a recent Indian bank account statement, an internationally enabled credit card, and a completed US W-8BEN tax form.',
  },
  {
    id: 'faq-3',
    question: 'Do I need a US bank account?',
    answer:
      'No, you do not need to open a physical US bank account to get started. Indian exporters commonly receive USD marketplace payouts through RBI-compliant cross-border payment service providers (PSPs) or currency converter services that deposit INR directly into your Indian business bank account and issue e-FIRA documentation.',
  },
  {
    id: 'faq-4',
    question: 'How does international shipping work?',
    answer:
      'You have two primary pathways: ship individual customer orders directly from India using express air couriers like DHL, FedEx, or Aramex (FBM), or consolidate bulk inventory via air freight or ocean LCL/FCL cargo to US fulfillment warehouses (FBA) using a freight forwarder on Delivered Duty Paid (DDP) terms.',
  },
  {
    id: 'faq-5',
    question: 'What is FBA?',
    answer:
      'FBA stands for Fulfillment by Amazon, a service where sellers send bulk inventory to third-party marketplace warehouses in the United States. The fulfillment network then stores the goods, picks and packs orders, delivers them rapidly to US customers, and manages local buyer inquiries and returns on the seller’s behalf.',
  },
  {
    id: 'faq-6',
    question: 'What are the selling fees?',
    answer:
      'Typical marketplace selling costs include a monthly professional seller subscription fee, a category-based referral commission (commonly 8% to 15% depending on the product category), and—if using FBA—per-unit fulfillment and monthly storage charges. Indian exporters should also budget for freight, US customs duties, and currency conversion spreads.',
  },
  {
    id: 'faq-7',
    question: 'Can beginners start global selling?',
    answer:
      'Yes. Many first-time Indian exporters start small by validating 3 to 5 compact products using FBM or a small air-shipped FBA batch. With accurate documentation, clear product compliance checks, and conservative initial inventory sizing, beginners can learn cross-border operations without excessive upfront capital risk.',
  },
  {
    id: 'faq-8',
    question: 'How do I register my seller account?',
    answer:
      'Begin by gathering your PAN, Passport/ID, GST/IEC details, bank statement, and international credit card. Click "Start Selling" on this portal to walk through our readiness checklist and submit your onboarding inquiry, or sign up directly on the North America marketplace seller portal ensuring all names and addresses match your Indian documents.',
  },
];
