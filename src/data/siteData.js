export const COMPANY = {
  name: 'SRA Security Services',
  shortName: 'SRA',
  email: 'anbuthulasi9@gmail.com',
  phoneDisplay: '+91 87787 82850',
  phoneHref: 'tel:+918778782850',
  whatsappNumber: '918778782850',
  address: 'Pillaiyar Kovil Street, Thiruvanmiyur, Chennai, Tamil Nadu, India.',
  addressShort: 'Pillaiyar Kovil Street, Thiruvanmiyur, Chennai, Tamil Nadu',
  category: 'Security Services and Facility Management',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Pillaiyar+Kovil+Street+Thiruvanmiyur+Chennai+Tamil+Nadu+India',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Pillaiyar+Kovil+Street+Thiruvanmiyur+Chennai+Tamil+Nadu+India&output=embed',
}

export function buildWhatsAppUrl(message) {
  const text =
    message ||
    'Hello SRA Security Services, I would like to inquire about your security guard and housekeeping services.'
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(text)}`
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#our-work' },
  { label: 'Contact Us', href: '#contact' },
]

export const SERVICES = [
  {
    id: 'security-guard-services',
    value: 'Security Guard Services',
    title: 'Security Guard Services',
    eyebrow: 'Protection & Access Support',
    description:
      'Dependable security personnel deployed to safeguard workplaces, campuses, residential communities, and commercial premises across Chennai.',
    image: '/images/service-security.webp',
    imageAlt:
      'Uniformed security personnel standing beside a modern corporate office entrance lobby',
    icon: 'ShieldCheck',
    items: [
      'Security personnel for corporate offices',
      'IT companies and technology parks',
      'Schools and educational institutions',
      'Commercial buildings',
      'Residential apartments and gated communities',
      'Industrial establishments',
    ],
  },
  {
    id: 'housekeeping-services',
    value: 'Housekeeping Services',
    title: 'Housekeeping Services',
    eyebrow: 'Hygiene & Facility Care',
    description:
      'Professional housekeeping and general facility management support focused on maintaining clean, orderly, and well-kept business and institutional spaces.',
    image: '/images/service-housekeeping.webp',
    imageAlt:
      'Professional housekeeping staff maintaining a spotless modern facility interior',
    icon: 'Sparkles',
    items: [
      'Office cleaning and maintenance',
      'Corporate facility housekeeping',
      'School and institutional housekeeping',
      'Commercial building maintenance',
      'General facility management support',
    ],
  },
]

export const INDUSTRIES = [
  {
    title: 'IT & Technology Companies',
    description: 'Security personnel and housekeeping tailored for technology offices and parks.',
    image: '/images/industry-it-park.webp',
    imageAlt: 'Modern glass IT and technology park building exterior',
    icon: 'Cpu',
  },
  {
    title: 'Corporate Offices',
    description: 'Dependable front-gate security and neat workplace upkeep for corporate teams.',
    image: '/images/industry-corporate.webp',
    imageAlt: 'Contemporary corporate office atrium with polished marble floors',
    icon: 'Building2',
  },
  {
    title: 'Schools & Colleges',
    description: 'Attentive campus security and clean facility support for educational institutions.',
    image: '/images/industry-education.webp',
    imageAlt: 'Clean school and college campus building exterior with landscaped lawn',
    icon: 'GraduationCap',
  },
  {
    title: 'Residential Communities',
    description: 'Gate and premises personnel for apartments and gated residential communities.',
    image: '/images/industry-residential.webp',
    imageAlt: 'Modern residential apartment community building exterior',
    icon: 'Home',
  },
  {
    title: 'Commercial Buildings',
    description: 'Organized security and building maintenance for multi-tenant commercial properties.',
    image: '/images/industry-commercial.webp',
    imageAlt: 'Modern multi-storey commercial business plaza at dusk',
    icon: 'Landmark',
  },
  {
    title: 'Industrial Facilities',
    description: 'Site security personnel and practical facility support for industrial establishments.',
    image: '/images/industry-industrial.webp',
    imageAlt: 'Modern industrial facility entrance road and security gatehouse',
    icon: 'Factory',
  },
]

export const GALLERY_ITEMS = [
  {
    id: 'guard-portrait',
    title: 'Security Guard Uniform Portrait',
    category: 'On-Duty Personnel',
    description:
      'Close-up photograph of SRA Security Services personnel in standard blue uniform with shoulder epaulettes.',
    image: '/images/security-guard-portrait.webp',
    imageAlt: 'Close-up photograph of SRA Security Services guard in blue uniform',
    objectPosition: 'object-top',
    isLogo: false,
  },
  {
    id: 'guard-full',
    title: 'Uniformed Guard at Premises',
    category: 'Field Presence',
    description:
      'Full-body photograph of SRA Security Services personnel stationed at an entrance gate in uniform.',
    image: '/images/security-guard-full.webp',
    imageAlt: 'Full-body photograph of SRA Security Services guard in blue uniform standing at a gate',
    objectPosition: 'object-top',
    isLogo: false,
  },
  {
    id: 'official-logo',
    title: 'Official SRA Brand Emblem',
    category: 'Company Identity',
    description:
      'The official emblem of SRA Security Services, representing our brand identity in Thiruvanmiyur, Chennai.',
    image: '/images/sra-logo.webp',
    imageAlt: 'Official SRA Security Services logo with gold crown and royal blue lettering',
    objectPosition: 'object-center',
    isLogo: true,
  },
]

export const WHY_CHOOSE_US = [
  {
    title: 'Reliable Security Personnel',
    description:
      'Consistent, attentive guard presence focused on helping maintain safe and orderly entry points and premises.',
    icon: 'Shield',
  },
  {
    title: 'Professional Housekeeping Support',
    description:
      'Systematic cleaning and maintenance personnel who keep workspaces, corridors, and common areas presentable.',
    icon: 'Sparkles',
  },
  {
    title: 'Services Across Multiple Industries',
    description:
      'Experience deploying staff for corporate offices, IT parks, schools, residential apartments, commercial buildings, and industrial sites.',
    icon: 'Layers',
  },
  {
    title: 'Dedicated Customer Support',
    description:
      'Direct phone, email, and WhatsApp communication from our Thiruvanmiyur office for responsive service coordination.',
    icon: 'Headphones',
  },
  {
    title: 'Flexible Business Requirements',
    description:
      'Staffing arrangements aligned with the specific operational needs of your office, institution, or commercial facility.',
    icon: 'SlidersHorizontal',
  },
]

export const SERVICE_OPTIONS = [
  'Security Guard Services',
  'Housekeeping Services',
  'Both Security & Housekeeping Services',
  'General Facility Management Inquiry',
]
