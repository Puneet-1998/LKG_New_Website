export const COMPANY = {
  name: "LKG Infosolutions Private Limited",
  shortName: "LKG Infosolutions",
  abbreviation: "LKG",
  domain: "lkginfopl.in",
  tagline: "Smart Payment & Billing Solutions for Modern India",
  heroSubtitle: "FASTag, Digital Payments, QR Codes, Bill Payments — All on One Powerful Platform",
  cin: "U72900RJ2020PTC070675",
  founded: "2020",
  email: "Admin@lkginfopl.in",
  phone: "+91 9829063598",
  phoneRaw: "9829063598",
  headquarters: {
    city: "Sri Ganganagar",
    state: "Rajasthan",
    country: "India",
    full: "47 D Block, Sri Ganganagar, Rajasthan 335001",
  },
  secondaryOffice: {
    city: "Jaipur",
    state: "Rajasthan",
    country: "India",
    full: "Jaipur, Rajasthan, India",
  },
  directors: ["Lavish Kumar", "Ajay Garg"],
  socialLinks: {
    linkedin: "#",
    twitter: "#",
    facebook: "#",
    youtube: "#",
  },
} as const;

export const STATS = [
  { value: 18000, suffix: "+", label: "Happy Users" },
  { value: 1000000, suffix: "+", label: "Transactions Processed" },
  { value: 200, suffix: "+", label: "Support Team Members" },
  { value: 20, suffix: "+", label: "States Covered" },
] as const;

export const SERVICES = [
  {
    id: "fastag",
    title: "FASTag Solutions",
    description: "Complete FASTag billing, issuance, and recharge for vehicles across India. Seamless toll payment management for fleets and individuals.",
    shortDescription: "Complete FASTag billing, issuance, and recharge for vehicles across India",
    icon: "Highway",
    features: [
      "FASTag issuance and activation",
      "Real-time balance and recharge",
      "Fleet management dashboard",
      "Transaction reconciliation",
      "NHAI-integrated toll processing",
      "Bulk FASTag management",
    ],
  },
  {
    id: "digital-payments",
    title: "Digital Payment Processing",
    description: "Accept payments instantly via UPI, cards, net banking, and wallets. Multi-channel payment acceptance for every business.",
    shortDescription: "Accept payments instantly via UPI, cards, net banking, and wallets",
    icon: "Smartphone",
    features: [
      "UPI payment acceptance",
      "Credit & debit card processing",
      "Net banking integration",
      "Wallet payments",
      "Real-time settlement",
      "Multi-currency support",
    ],
  },
  {
    id: "qr-payments",
    title: "QR Code Payments",
    description: "Generate and manage static and dynamic QR codes for seamless collections. Instant payment tracking and settlement.",
    shortDescription: "Generate and manage static & dynamic QR codes for seamless collections",
    icon: "QrCode",
    features: [
      "Static QR code generation",
      "Dynamic QR with amount",
      "Bharat QR support",
      "Instant notifications",
      "Transaction analytics",
      "Multi-outlet QR management",
    ],
  },
  {
    id: "bill-payments",
    title: "Bill Payment & Recharges",
    description: "BBPS-integrated utility payments, recharges, and bill collections. One platform for all recurring payment needs.",
    shortDescription: "BBPS-integrated utility payments, recharges, and bill collections",
    icon: "Receipt",
    features: [
      "BBPS-certified biller",
      "Utility bill payments",
      "Mobile & DTH recharges",
      "Insurance premium payments",
      "EMI payments",
      "Bill fetch and pay",
    ],
  },
  {
    id: "card-payments",
    title: "Card Payment Solutions",
    description: "POS and mPOS solutions for in-store and on-the-go card payments. Accept all major card networks.",
    shortDescription: "POS and mPOS solutions for in-store and on-the-go card payments",
    icon: "CreditCard",
    features: [
      "POS terminal solutions",
      "mPOS for mobile payments",
      "Contactless payments",
      "All major card networks",
      "EMI on cards",
      "Next-day settlement",
    ],
  },
  {
    id: "payouts",
    title: "Business Payout Solutions",
    description: "Instant payouts to bank accounts, UPI IDs, and wallets. Automate vendor payments, salaries, and refunds.",
    shortDescription: "Instant payouts to bank accounts, UPI IDs, and wallets",
    icon: "ArrowRightLeft",
    features: [
      "Instant bank transfers",
      "UPI payouts",
      "Wallet transfers",
      "Bulk payout processing",
      "Automated salary disbursement",
      "Vendor payment management",
    ],
  },
] as const;

export const FEATURES = [
  {
    title: "Instant Processing",
    description: "Real-time transaction processing with 99.9% uptime guarantee",
    icon: "Zap",
  },
  {
    title: "Pan-India Coverage",
    description: "Operations spanning 20+ states across India",
    icon: "MapPin",
  },
  {
    title: "Secure & Compliant",
    description: "Bank-grade encryption with industry compliance standards",
    icon: "Shield",
  },
  {
    title: "24/7 Support",
    description: "200+ member support team available round the clock",
    icon: "Headphones",
  },
  {
    title: "Easy Integration",
    description: "Simple API integration for businesses of all sizes",
    icon: "Code",
  },
  {
    title: "Transparent Pricing",
    description: "No hidden charges. Clear, competitive pricing",
    icon: "BadgeIndianRupee",
  },
] as const;

export const SECURITY_FEATURES = [
  {
    title: "256-bit Encryption",
    description: "All data encrypted in transit and at rest using industry-standard protocols",
    icon: "Lock",
  },
  {
    title: "Compliance Standards",
    description: "Adhering to global payment security and data protection standards",
    icon: "ShieldCheck",
  },
  {
    title: "24/7 Monitoring",
    description: "Real-time fraud detection and continuous threat monitoring",
    icon: "Radar",
  },
  {
    title: "Data Protection",
    description: "Your data is never shared and always protected with strict access controls",
    icon: "ServerCog",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote: "LKG Infosolutions transformed our FASTag billing operations. What used to take hours now happens in minutes. Their platform is reliable and their support team is exceptional.",
    name: "Rajesh Sharma",
    company: "Sharma Transport Services",
    location: "Jaipur, Rajasthan",
    rating: 5,
  },
  {
    quote: "The QR code payment solution from LKG has made collections seamless for our retail chain. We now accept digital payments across all our outlets with real-time tracking.",
    name: "Priya Agarwal",
    company: "Agarwal Retail Group",
    location: "Sri Ganganagar, Rajasthan",
    rating: 5,
  },
  {
    quote: "We switched to LKG for our bill payment services and the BBPS integration has been flawless. Our customers love the convenience and we love the reliability.",
    name: "Mohit Verma",
    company: "Verma Digital Services",
    location: "Bikaner, Rajasthan",
    rating: 5,
  },
] as const;

export const PARTNERS = [
  "NPCI",
  "Bharat BillPay",
  "FASTag",
  "UPI",
  "RuPay",
  "NHAI",
  "VISA",
  "Mastercard",
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "FASTag", href: "/services/fastag" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_LINKS = {
  services: [
    { label: "FASTag Solutions", href: "/services/fastag" },
    { label: "Digital Payments", href: "/services#digital-payments" },
    { label: "QR Code Payments", href: "/services#qr-payments" },
    { label: "Bill Payments", href: "/services#bill-payments" },
    { label: "Card Payments", href: "/services#card-payments" },
    { label: "Business Payouts", href: "/services#payouts" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "/contact" },
    { label: "Partners", href: "/about#partners" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Refund Policy", href: "/refund" },
    { label: "Grievance Redressal", href: "/contact" },
  ],
} as const;
