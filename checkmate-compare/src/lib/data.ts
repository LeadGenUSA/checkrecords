export type ServiceCategory = "background-check" | "people-search" | "tenant-screening";

export interface Service {
  id: string;
  name: string;
  logo: string;
  category: ServiceCategory[];
  rating: number;
  reviewCount: number;
  ratingSource: "trustpilot" | "g2" | "capterra" | "bbb" | "editorial";
  pricing: {
    type: "subscription" | "per-report" | "both";
    startingPrice: number;
    priceLabel: string;
  };
  features: string[];
  pros: string[];
  cons: string[];
  description: string;
  affiliateUrl: string;
  badge?: "editors-choice" | "best-value" | "most-popular";
  fcraCompliant: boolean;
  turnaroundTime: string;
  dataAccuracy: number;
  customerSupport: "24/7" | "business-hours" | "email-only";
}

export const services: Service[] = [
  {
    id: "truthfinder",
    name: "TruthFinder",
    logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop",
    category: ["background-check", "people-search"],
    rating: 3.2,
    reviewCount: 2329,
    ratingSource: "trustpilot",
    pricing: {
      type: "subscription",
      startingPrice: 28.05,
      priceLabel: "$28.05/month"
    },
    features: [
      "Criminal Records",
      "Contact Information",
      "Social Media Profiles",
      "Address History",
      "Relatives & Associates",
      "Public Records",
      "Court Records",
      "Dark Web Monitoring"
    ],
    pros: [
      "Comprehensive reports with detailed information",
      "User-friendly interface and mobile app",
      "Dark web monitoring included",
      "Unlimited searches with subscription"
    ],
    cons: [
      "No single report option",
      "Results may take a few minutes",
      "Some information may be outdated"
    ],
    description: "TruthFinder is a leading people search and background check service that provides comprehensive reports including criminal records, contact details, social media profiles, and more.",
    affiliateUrl: "https://www.truthfinder.com/",
    badge: "editors-choice",
    fcraCompliant: false,
    turnaroundTime: "Instant - 5 min",
    dataAccuracy: 95,
    customerSupport: "24/7"
  },
  {
    id: "beenverified",
    name: "BeenVerified",
    logo: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=100&h=100&fit=crop",
    category: ["background-check", "people-search"],
    rating: 2.7,
    reviewCount: 2526,
    ratingSource: "trustpilot",
    pricing: {
      type: "subscription",
      startingPrice: 26.89,
      priceLabel: "$26.89/month"
    },
    features: [
      "Criminal Records",
      "Contact Information",
      "Social Media Lookup",
      "Address History",
      "Asset Records",
      "Email Lookup",
      "Phone Lookup",
      "Vehicle Records"
    ],
    pros: [
      "Affordable monthly pricing",
      "7-day trial for $1",
      "Multiple search types included",
      "Easy-to-read reports"
    ],
    cons: [
      "Not FCRA compliant",
      "Some data may be incomplete",
      "Auto-renewal policy"
    ],
    description: "BeenVerified offers comprehensive background checks and people search services with an easy-to-use platform and affordable subscription pricing.",
    affiliateUrl: "https://www.beenverified.com/",
    badge: "best-value",
    fcraCompliant: false,
    turnaroundTime: "Instant - 3 min",
    dataAccuracy: 92,
    customerSupport: "business-hours"
  },
  {
    id: "intelius",
    name: "Intelius",
    logo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop",
    category: ["background-check", "people-search"],
    rating: 3.5,
    reviewCount: 546,
    ratingSource: "trustpilot",
    pricing: {
      type: "both",
      startingPrice: 24.86,
      priceLabel: "$24.86/month or $39.95/report"
    },
    features: [
      "Criminal Records",
      "Contact Information",
      "Education History",
      "Employment History",
      "Address History",
      "Relatives Information",
      "Property Records",
      "Business Records"
    ],
    pros: [
      "Single report option available",
      "Identity protection features",
      "Long-standing reputation",
      "Detailed property records"
    ],
    cons: [
      "Higher per-report pricing",
      "Interface could be modernized",
      "Customer service delays reported"
    ],
    description: "Intelius is one of the oldest and most established people search engines, offering detailed background reports and identity protection services.",
    affiliateUrl: "https://www.intelius.com/",
    fcraCompliant: false,
    turnaroundTime: "Instant - 5 min",
    dataAccuracy: 90,
    customerSupport: "business-hours"
  },
  {
    id: "spokeo",
    name: "Spokeo",
    logo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    category: ["people-search"],
    rating: 2.4,
    reviewCount: 1400,
    ratingSource: "trustpilot",
    pricing: {
      type: "both",
      startingPrice: 19.95,
      priceLabel: "$19.95/month or $0.95/search"
    },
    features: [
      "Contact Information",
      "Social Media Profiles",
      "Email Search",
      "Phone Lookup",
      "Address Lookup",
      "Dating Profiles",
      "Photos",
      "Court Records"
    ],
    pros: [
      "Very affordable pricing",
      "Good for social media searches",
      "Trial search available",
      "Clean interface"
    ],
    cons: [
      "Less comprehensive than competitors",
      "Criminal records limited",
      "Data accuracy varies"
    ],
    description: "Spokeo specializes in aggregating social media and public records to help you find and learn about people online.",
    affiliateUrl: "https://www.spokeo.com/",
    badge: "most-popular",
    fcraCompliant: false,
    turnaroundTime: "Instant",
    dataAccuracy: 85,
    customerSupport: "email-only"
  },
  {
    id: "transunion-smartmove",
    name: "TransUnion SmartMove",
    logo: "https://images.unsplash.com/photo-1560472355-536de3962603?w=100&h=100&fit=crop",
    category: ["tenant-screening"],
    rating: 4.5,
    reviewCount: 850,
    ratingSource: "editorial",
    pricing: {
      type: "per-report",
      startingPrice: 25.00,
      priceLabel: "$25 - $40/report"
    },
    features: [
      "Credit Reports",
      "Criminal Background Check",
      "Eviction History",
      "Income Insights",
      "ResidentScore",
      "FCRA Compliant",
      "Tenant-Paid Options",
      "Landlord Dashboard"
    ],
    pros: [
      "FCRA compliant for housing decisions",
      "Direct from TransUnion",
      "ResidentScore for easy decisions",
      "Tenant can pay for their own report"
    ],
    cons: [
      "Higher pricing for full reports",
      "No subscription option",
      "Limited to tenant screening"
    ],
    description: "TransUnion SmartMove provides FCRA-compliant tenant screening reports including credit checks, criminal background, and eviction history.",
    affiliateUrl: "https://www.mysmartmove.com/",
    badge: "editors-choice",
    fcraCompliant: true,
    turnaroundTime: "Minutes",
    dataAccuracy: 98,
    customerSupport: "business-hours"
  },
  {
    id: "rentprep",
    name: "RentPrep",
    logo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop",
    category: ["tenant-screening"],
    rating: 4.6,
    reviewCount: 320,
    ratingSource: "editorial",
    pricing: {
      type: "per-report",
      startingPrice: 21.00,
      priceLabel: "$21 - $38/report"
    },
    features: [
      "Credit Check",
      "Criminal Background",
      "Eviction Check",
      "SSN Verification",
      "Bankruptcies",
      "FCRA Compliant",
      "No Monthly Fees",
      "Judgment Records"
    ],
    pros: [
      "No monthly subscription required",
      "FCRA compliant",
      "Affordable per-report pricing",
      "Great for small landlords"
    ],
    cons: [
      "Basic interface",
      "No income verification",
      "Manual process for some checks"
    ],
    description: "RentPrep offers affordable, FCRA-compliant tenant screening with no monthly fees - perfect for independent landlords and property managers.",
    affiliateUrl: "https://www.rentprep.com/",
    badge: "best-value",
    fcraCompliant: true,
    turnaroundTime: "Same day",
    dataAccuracy: 94,
    customerSupport: "business-hours"
  },
  {
    id: "checkr",
    name: "Checkr",
    logo: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=100&h=100&fit=crop",
    category: ["background-check"],
    rating: 4.5,
    reviewCount: 380,
    ratingSource: "g2",
    pricing: {
      type: "per-report",
      startingPrice: 29.99,
      priceLabel: "$29.99+/report"
    },
    features: [
      "Criminal Records",
      "SSN Trace",
      "Sex Offender Registry",
      "Global Watchlist",
      "Employment Verification",
      "Education Verification",
      "FCRA Compliant",
      "API Integration"
    ],
    pros: [
      "FCRA compliant for employment",
      "Fast turnaround times",
      "Modern API for businesses",
      "Trusted by major companies"
    ],
    cons: [
      "Business-focused pricing",
      "No consumer access",
      "Minimum volume requirements"
    ],
    description: "Checkr provides modern, FCRA-compliant background checks designed for businesses, with fast turnaround and seamless API integration.",
    affiliateUrl: "https://checkr.com/",
    fcraCompliant: true,
    turnaroundTime: "1-3 days",
    dataAccuracy: 97,
    customerSupport: "business-hours"
  },
  {
    id: "goodhire",
    name: "GoodHire",
    logo: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=100&h=100&fit=crop",
    category: ["background-check"],
    rating: 4.6,
    reviewCount: 290,
    ratingSource: "g2",
    pricing: {
      type: "per-report",
      startingPrice: 29.99,
      priceLabel: "$29.99 - $79.99/report"
    },
    features: [
      "Criminal Records",
      "Employment Verification",
      "Education Verification",
      "Drug Testing",
      "MVR Reports",
      "FCRA Compliant",
      "Candidate Portal",
      "ATS Integration"
    ],
    pros: [
      "FCRA compliant",
      "Candidate-friendly process",
      "Comprehensive packages",
      "Good customer support"
    ],
    cons: [
      "Higher pricing tier",
      "Slower for complex checks",
      "Limited international coverage"
    ],
    description: "GoodHire offers FCRA-compliant employment background checks with a candidate-friendly experience and comprehensive verification options.",
    affiliateUrl: "https://www.goodhire.com/",
    badge: "editors-choice",
    fcraCompliant: true,
    turnaroundTime: "1-5 days",
    dataAccuracy: 96,
    customerSupport: "business-hours"
  },
  {
    id: "instantcheckmate",
    name: "Instant Checkmate",
    logo: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=100&h=100&fit=crop",
    category: ["background-check", "people-search"],
    rating: 1.7,
    reviewCount: 439,
    ratingSource: "trustpilot",
    pricing: {
      type: "subscription",
      startingPrice: 34.78,
      priceLabel: "$34.78/month"
    },
    features: [
      "Criminal Records",
      "Contact Information",
      "Social Media Profiles",
      "Address History",
      "Sex Offender Registry",
      "Court Records",
      "Bankruptcies",
      "Property Records"
    ],
    pros: [
      "Extensive criminal database",
      "User-friendly mobile app",
      "Detailed sex offender information",
      "Fast results"
    ],
    cons: [
      "Higher monthly pricing",
      "No single report option",
      "Difficult cancellation process"
    ],
    description: "Instant Checkmate provides comprehensive background checks with a focus on criminal records and sex offender registry searches.",
    affiliateUrl: "https://www.instantcheckmate.com/",
    fcraCompliant: false,
    turnaroundTime: "Instant - 5 min",
    dataAccuracy: 85,
    customerSupport: "24/7"
  },
  {
    id: "pipl",
    name: "Pipl",
    logo: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=100&h=100&fit=crop",
    category: ["people-search"],
    rating: 4.2,
    reviewCount: 180,
    ratingSource: "g2",
    pricing: {
      type: "per-report",
      startingPrice: 0.10,
      priceLabel: "$0.10 - $3.00/search"
    },
    features: [
      "Contact Information",
      "Social Media Profiles",
      "Email Verification",
      "Phone Validation",
      "Identity Resolution",
      "API Access",
      "Bulk Searches",
      "Global Coverage"
    ],
    pros: [
      "Excellent for B2B use cases",
      "Strong identity matching",
      "Global data coverage",
      "Flexible API pricing"
    ],
    cons: [
      "Business-focused platform",
      "Requires technical integration",
      "No consumer interface"
    ],
    description: "Pipl is a professional identity resolution platform used by businesses for fraud prevention, investigations, and customer verification.",
    affiliateUrl: "https://pipl.com/",
    fcraCompliant: false,
    turnaroundTime: "Instant",
    dataAccuracy: 91,
    customerSupport: "business-hours"
  },
  {
    id: "sterling",
    name: "Sterling",
    logo: "https://images.unsplash.com/photo-1553484771-371a605b060b?w=100&h=100&fit=crop",
    category: ["background-check"],
    rating: 4.4,
    reviewCount: 520,
    ratingSource: "g2",
    pricing: {
      type: "per-report",
      startingPrice: 35.00,
      priceLabel: "$35 - $150/report"
    },
    features: [
      "Criminal Records",
      "Employment Verification",
      "Education Verification",
      "Drug & Health Screening",
      "Global Screening",
      "FCRA Compliant",
      "I-9 Verification",
      "Fingerprinting"
    ],
    pros: [
      "Enterprise-grade solution",
      "Global coverage in 240+ countries",
      "Comprehensive compliance tools",
      "Industry-specific solutions"
    ],
    cons: [
      "Premium pricing",
      "Complex setup process",
      "Better for larger companies"
    ],
    description: "Sterling is an enterprise background screening provider offering comprehensive global checks, compliance tools, and industry-specific solutions.",
    affiliateUrl: "https://www.sterlingcheck.com/",
    badge: "editors-choice",
    fcraCompliant: true,
    turnaroundTime: "2-5 days",
    dataAccuracy: 98,
    customerSupport: "24/7"
  },
  {
    id: "hireright",
    name: "HireRight",
    logo: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=100&h=100&fit=crop",
    category: ["background-check"],
    rating: 4.3,
    reviewCount: 410,
    ratingSource: "g2",
    pricing: {
      type: "per-report",
      startingPrice: 40.00,
      priceLabel: "$40 - $200/report"
    },
    features: [
      "Criminal Records",
      "Employment Verification",
      "Education Verification",
      "Professional License Verification",
      "Global Screening",
      "FCRA Compliant",
      "Drug Testing",
      "Continuous Monitoring"
    ],
    pros: [
      "Excellent for enterprise clients",
      "Strong international coverage",
      "Continuous monitoring options",
      "Dedicated account management"
    ],
    cons: [
      "Higher price point",
      "Slower turnaround for complex checks",
      "Not ideal for small businesses"
    ],
    description: "HireRight is a global leader in employment background checks, offering comprehensive screening solutions for enterprises worldwide.",
    affiliateUrl: "https://www.hireright.com/",
    fcraCompliant: true,
    turnaroundTime: "3-7 days",
    dataAccuracy: 97,
    customerSupport: "business-hours"
  },
  {
    id: "usearch",
    name: "US Search",
    logo: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=100&h=100&fit=crop",
    category: ["people-search", "background-check"],
    rating: 2.8,
    reviewCount: 340,
    ratingSource: "editorial",
    pricing: {
      type: "both",
      startingPrice: 19.95,
      priceLabel: "$19.95/month or $49.95/report"
    },
    features: [
      "Criminal Records",
      "Contact Information",
      "Address History",
      "Phone Lookup",
      "Email Search",
      "Relatives Information",
      "Property Records",
      "Marriage & Divorce Records"
    ],
    pros: [
      "Established since 1994",
      "Single report option available",
      "Good for basic searches",
      "Reasonable pricing"
    ],
    cons: [
      "Interface feels dated",
      "Data not always current",
      "Limited customer support"
    ],
    description: "US Search is one of the original people search engines, offering background checks and public records searches since 1994.",
    affiliateUrl: "https://www.ussearch.com/",
    fcraCompliant: false,
    turnaroundTime: "Instant - 10 min",
    dataAccuracy: 85,
    customerSupport: "email-only"
  },
  {
    id: "peoplelooker",
    name: "PeopleLooker",
    logo: "https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?w=100&h=100&fit=crop",
    category: ["people-search", "background-check"],
    rating: 2.6,
    reviewCount: 222,
    ratingSource: "trustpilot",
    pricing: {
      type: "subscription",
      startingPrice: 22.86,
      priceLabel: "$22.86/month"
    },
    features: [
      "Criminal Records",
      "Contact Information",
      "Social Media Profiles",
      "Address History",
      "Court Records",
      "Sex Offender Registry",
      "Relatives Information",
      "Phone Lookup"
    ],
    pros: [
      "Affordable pricing",
      "Clean, modern interface",
      "Unlimited monthly searches",
      "Quick results"
    ],
    cons: [
      "No single report option",
      "Customer service can be slow",
      "Auto-renewal by default"
    ],
    description: "PeopleLooker offers affordable people search and background check services with unlimited monthly searches and a user-friendly interface.",
    affiliateUrl: "https://www.peoplelooker.com/",
    badge: "best-value",
    fcraCompliant: false,
    turnaroundTime: "Instant - 3 min",
    dataAccuracy: 89,
    customerSupport: "business-hours"
  },
  {
    id: "tenantcloud",
    name: "TenantCloud",
    logo: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=100&h=100&fit=crop",
    category: ["tenant-screening"],
    rating: 4.5,
    reviewCount: 180,
    ratingSource: "capterra",
    pricing: {
      type: "per-report",
      startingPrice: 35.00,
      priceLabel: "$35 - $45/report"
    },
    features: [
      "Credit Check",
      "Criminal Background",
      "Eviction History",
      "Property Management Tools",
      "Online Rent Collection",
      "FCRA Compliant",
      "Tenant Portal",
      "Maintenance Requests"
    ],
    pros: [
      "All-in-one property management",
      "FCRA compliant screening",
      "Free basic plan available",
      "Good for DIY landlords"
    ],
    cons: [
      "Screening costs extra",
      "Learning curve for full platform",
      "Some features require upgrade"
    ],
    description: "TenantCloud combines tenant screening with full property management tools, offering landlords an all-in-one solution for managing rentals.",
    affiliateUrl: "https://www.tenantcloud.com/",
    fcraCompliant: true,
    turnaroundTime: "Minutes - 1 day",
    dataAccuracy: 93,
    customerSupport: "business-hours"
  },
  {
    id: "mysmartmove",
    name: "Experian RentBureau",
    logo: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=100&h=100&fit=crop",
    category: ["tenant-screening"],
    rating: 4.2,
    reviewCount: 240,
    ratingSource: "editorial",
    pricing: {
      type: "per-report",
      startingPrice: 30.00,
      priceLabel: "$30 - $50/report"
    },
    features: [
      "Credit Reports",
      "Rental Payment History",
      "Eviction History",
      "Criminal Background",
      "Income Verification",
      "FCRA Compliant",
      "Rent Payment Reporting",
      "Identity Verification"
    ],
    pros: [
      "Rental payment history included",
      "Direct from Experian",
      "Helps tenants build credit",
      "FCRA compliant"
    ],
    cons: [
      "Limited landlord tools",
      "Higher pricing for full reports",
      "Interface less intuitive"
    ],
    description: "Experian RentBureau provides tenant screening with unique rental payment history data, helping landlords see how tenants have paid rent in the past.",
    affiliateUrl: "https://www.experian.com/rentbureau/",
    fcraCompliant: true,
    turnaroundTime: "Minutes - Same day",
    dataAccuracy: 95,
    customerSupport: "business-hours"
  },
  {
    id: "avail",
    name: "Avail (by Realtor.com)",
    logo: "https://images.unsplash.com/photo-1560520031-3a4dc4e9de0c?w=100&h=100&fit=crop",
    category: ["tenant-screening"],
    rating: 4.9,
    reviewCount: 85,
    ratingSource: "g2",
    pricing: {
      type: "per-report",
      startingPrice: 30.00,
      priceLabel: "$30 - $55/report"
    },
    features: [
      "Credit Check",
      "Criminal Background",
      "Eviction History",
      "Online Applications",
      "Lease Templates",
      "FCRA Compliant",
      "Rent Collection",
      "Maintenance Tracking"
    ],
    pros: [
      "Free landlord account",
      "Tenant-initiated screening",
      "Full property management tools",
      "State-specific lease templates"
    ],
    cons: [
      "Screening reports cost extra",
      "Limited to US properties",
      "Some features behind paywall"
    ],
    description: "Avail, backed by Realtor.com, offers DIY landlords free property management tools with optional FCRA-compliant tenant screening.",
    affiliateUrl: "https://www.avail.co/",
    badge: "most-popular",
    fcraCompliant: true,
    turnaroundTime: "Minutes",
    dataAccuracy: 92,
    customerSupport: "business-hours"
  },
  {
    id: "accuratebackground",
    name: "Accurate Background",
    logo: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=100&h=100&fit=crop",
    category: ["background-check"],
    rating: 4.4,
    reviewCount: 195,
    ratingSource: "g2",
    pricing: {
      type: "per-report",
      startingPrice: 25.00,
      priceLabel: "$25 - $100/report"
    },
    features: [
      "Criminal Records",
      "Employment Verification",
      "Education Verification",
      "Drug Testing",
      "MVR Reports",
      "FCRA Compliant",
      "Healthcare Screening",
      "Volunteer Screening"
    ],
    pros: [
      "Specialized industry solutions",
      "Strong healthcare screening",
      "Volunteer screening available",
      "Good accuracy rates"
    ],
    cons: [
      "Pricing varies widely",
      "Setup can be complex",
      "Best for mid-size companies"
    ],
    description: "Accurate Background offers specialized employment screening solutions with a focus on healthcare, volunteer organizations, and regulated industries.",
    affiliateUrl: "https://www.accurate.com/",
    fcraCompliant: true,
    turnaroundTime: "1-3 days",
    dataAccuracy: 95,
    customerSupport: "business-hours"
  },
  {
    id: "publicrecordsnow",
    name: "PublicRecordsNow",
    logo: "https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=100&h=100&fit=crop",
    category: ["people-search"],
    rating: 2.5,
    reviewCount: 180,
    ratingSource: "editorial",
    pricing: {
      type: "both",
      startingPrice: 14.95,
      priceLabel: "$14.95/month or $29.95/report"
    },
    features: [
      "Contact Information",
      "Address History",
      "Phone Lookup",
      "Email Search",
      "Relatives Information",
      "Marriage Records",
      "Divorce Records",
      "Death Records"
    ],
    pros: [
      "Very affordable pricing",
      "Good for vital records",
      "Single report option",
      "Simple interface"
    ],
    cons: [
      "Limited criminal data",
      "Less comprehensive overall",
      "Data can be outdated"
    ],
    description: "PublicRecordsNow focuses on vital records and contact information searches at budget-friendly prices for casual users.",
    affiliateUrl: "https://www.publicrecordsnow.com/",
    fcraCompliant: false,
    turnaroundTime: "Instant",
    dataAccuracy: 82,
    customerSupport: "email-only"
  },
  {
    id: "socialcatfish",
    name: "Social Catfish",
    logo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&h=100&fit=crop",
    category: ["people-search"],
    rating: 3.8,
    reviewCount: 1250,
    ratingSource: "trustpilot",
    pricing: {
      type: "both",
      startingPrice: 27.48,
      priceLabel: "$27.48/month or $5.99/search"
    },
    features: [
      "Reverse Image Search",
      "Social Media Profiles",
      "Contact Information",
      "Dating Profile Search",
      "Phone Lookup",
      "Email Verification",
      "Username Search",
      "Catfish Detection"
    ],
    pros: [
      "Unique reverse image search",
      "Great for dating verification",
      "Finds hidden social profiles",
      "Scam detection features"
    ],
    cons: [
      "Limited criminal data",
      "Higher pricing for full access",
      "Focused on social/dating"
    ],
    description: "Social Catfish specializes in reverse image searches and social media lookups, helping users verify online identities and detect catfishing.",
    affiliateUrl: "https://socialcatfish.com/",
    fcraCompliant: false,
    turnaroundTime: "Instant - 5 min",
    dataAccuracy: 88,
    customerSupport: "24/7"
  }
];

export const categories = [
  {
    id: "background-check",
    name: "Background Checks",
    description: "Comprehensive criminal and personal history reports",
    icon: "Shield"
  },
  {
    id: "people-search",
    name: "People Search",
    description: "Find contact info, social profiles, and public records",
    icon: "Search"
  },
  {
    id: "tenant-screening",
    name: "Tenant Screening",
    description: "Credit, criminal, and eviction reports for landlords",
    icon: "Home"
  }
];

export const faqs = [
  {
    question: "What is a background check?",
    answer: "A background check is a process used to verify a person's identity and review their criminal, financial, and personal history. This can include criminal records, credit history, employment verification, education verification, and more."
  },
  {
    question: "Are these services FCRA compliant?",
    answer: "Some services are FCRA (Fair Credit Reporting Act) compliant and can be used for employment, housing, or credit decisions. Others are for personal use only. We clearly mark which services are FCRA compliant in our reviews."
  },
  {
    question: "How accurate are background check services?",
    answer: "Accuracy varies by service and depends on their data sources. Most reputable services aggregate data from multiple public records databases. We rate each service's accuracy based on user feedback and our own testing."
  },
  {
    question: "Can I use these services for employment screening?",
    answer: "Only FCRA-compliant services can be used for employment decisions. Services like Checkr and GoodHire are designed for this purpose. Consumer services like TruthFinder and BeenVerified are NOT for employment use."
  },
  {
    question: "How long do background checks take?",
    answer: "Consumer people search services typically return results instantly or within minutes. Employment and tenant screening services may take 1-5 business days for comprehensive reports including verifications."
  },
  {
    question: "Are background check services legal?",
    answer: "Yes, background check services are legal when used appropriately. However, using non-FCRA compliant services for employment, housing, or credit decisions is illegal. Always check the service's terms of use."
  }
];
