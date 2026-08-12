import { PropertyListing, ShortStayListing, Agent, BlogPost, Testimonial, Curation, CurrencyConfig } from '../types';

export const currencies: CurrencyConfig[] = [
  { code: 'NGN', symbol: '₦', rate: 1, label: '₦ NGN' },
  { code: 'USD', symbol: '$', rate: 0.00067, label: '$ USD' }, // ~1500 NGN per USD
  { code: 'GBP', symbol: '£', rate: 0.00052, label: '£ GBP' }, // ~1900 NGN per GBP
];

export const subBrands = [
  { name: 'Amorah Realty', logo: 'AMORAH' },
  { name: 'Amorah Commercial', logo: 'AMORAH C' },
  { name: 'Amorah Development Marketing', logo: 'AMORAH DM' },
  { name: 'SquareMeter by Amorah', logo: 'SQM' },
  { name: 'Short Stays by Amorah', logo: 'SHORT STAYS' },
];

export const properties: PropertyListing[] = [
  {
    id: 'PROP-001',
    title: 'The Obsidian Aso View Mansion',
    description: 'An architectural masterpiece featuring smart-home automation, an infinity pool overlooking Aso Rock, private cinema, and high diplomatic security.',
    priceNGN: 2450000000,
    type: 'Mansion',
    status: 'For Sale',
    bedrooms: 6,
    bathrooms: 7,
    location: 'Asokoro',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80'
    ],
    isFeatured: true
  },
  {
    id: 'PROP-002',
    title: 'Aura Heights Glass Penthouse',
    description: 'Sophisticated multi-level penthouse with double-height ceilings, panoramic capital city skyline views, private elevator, and wrap-around sky terrace.',
    priceNGN: 1350000000,
    type: 'Penthouse',
    status: 'For Sale',
    bedrooms: 4,
    bathrooms: 5,
    location: 'Maitama',
    images: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80'
    ],
    isFeatured: true
  },
  {
    id: 'PROP-003',
    title: 'Minimalist Hilltop Monolith Duplex',
    description: 'A striking contemporary duplex in Guzape designed with premium Italian marble, fully integrated Gaggenau kitchen, and floating concrete staircase with city outlooks.',
    priceNGN: 680000000,
    type: 'Duplex',
    status: 'For Sale',
    bedrooms: 5,
    bathrooms: 5,
    location: 'Guzape',
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80'
    ],
    isFeatured: true
  },
  {
    id: 'PROP-004',
    title: 'The Pavilions Executive Apartments',
    description: 'Bespoke residential flats in Wuse II featuring curated wellness amenities, communal rooftop lap pool, and 24/7 concierge security.',
    priceNGN: 450000000,
    type: 'Apartment',
    status: 'For Rent',
    bedrooms: 3,
    bathrooms: 3,
    location: 'Wuse II',
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80'
    ],
    isFeatured: false
  },
  {
    id: 'PROP-005',
    title: 'Elysian Lakefront Terrace',
    description: 'Modern family-centric townhomes at Jabi Lake with landscaped private gardens, soundproof study, and integrated sustainable solar power grids.',
    priceNGN: 320000000,
    type: 'Terrace',
    status: 'For Sale',
    bedrooms: 4,
    bathrooms: 4,
    location: 'Jabi',
    images: [
      'https://images.unsplash.com/photo-1602941525421-8f8b81d3edbb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80'
    ],
    isFeatured: false
  },
  {
    id: 'PROP-006',
    title: 'Azure Skyline Penthouse Suite',
    description: 'Maitama high-rise residency featuring open-plan living, fully automated shutters, private sky deck, and master bathroom spa retreat.',
    priceNGN: 1850000000,
    type: 'Penthouse',
    status: 'For Sale',
    bedrooms: 5,
    bathrooms: 6,
    location: 'Maitama',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80'
    ],
    isFeatured: false
  },
  {
    id: 'PROP-007',
    title: 'The Gilded Arch Commercial Hub',
    description: 'State-of-the-art office tower in Wuse II featuring triple-glazed glass facade, high-speed elevator arrays, and gold-standard thermal insulation.',
    priceNGN: 4800000000,
    type: 'Commercial',
    status: 'For Sale',
    bedrooms: 0,
    bathrooms: 12,
    location: 'Wuse II',
    images: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80'
    ],
    isFeatured: false
  },
  {
    id: 'PROP-008',
    title: 'Diplomatic Sanctuary Acreage',
    description: 'Zoned prime residential land in Katampe Extension with completed asphalt access roads, underground drainage, and verified AGIS FCDA C of O documentation.',
    priceNGN: 950000000,
    type: 'Land',
    status: 'For Sale',
    bedrooms: 0,
    bathrooms: 0,
    location: 'Katampe Extension',
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80'
    ],
    isFeatured: false
  }
];

export const shortStays: ShortStayListing[] = [
  {
    id: 'SHORT-001',
    title: 'The Skyloft Sanctuary Penthouse',
    location: 'Maitama, Abuja',
    bedrooms: 2,
    bathrooms: 2,
    pricePerNightNGN: 280000,
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'SHORT-002',
    title: 'Luminous City View Suite',
    location: 'Wuse II, Abuja',
    bedrooms: 3,
    bathrooms: 3.5,
    pricePerNightNGN: 420000,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'SHORT-003',
    title: 'The Brutalist Lake Oasis Loft',
    location: 'Jabi Lake, Abuja',
    bedrooms: 1,
    bathrooms: 1,
    pricePerNightNGN: 150000,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'SHORT-004',
    title: 'Hilltop Horizon Shortlet',
    location: 'Guzape Hill, Abuja',
    bedrooms: 2,
    bathrooms: 2,
    pricePerNightNGN: 310000,
    image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=80'
  }
];

export const curations: Curation[] = [
  {
    id: 'CUR-001',
    title: 'Top Abuja Rentals of the Week',
    description: 'High-performing properties in Maitama and Asokoro optimized for executive living and diplomat stays.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    count: 14
  },
  {
    id: 'CUR-002',
    title: 'Off-Plan Investment Gems',
    description: 'Early-stage projects in Guzape & Katampe Extension offering premium capital growth and bespoke finishes.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    count: 8
  },
  {
    id: 'CUR-003',
    title: 'Commercial HQ & Retail Spaces',
    description: 'Highly strategic, high-footfall business venues in Wuse II commercial core with prime accessibility.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    count: 5
  },
  {
    id: 'CUR-004',
    title: 'Premium Landed Opportunities',
    description: 'Verified raw acreage and layout plots with AGIS documentation ready for luxury residential builds.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    count: 11
  }
];

export const agents: Agent[] = [
  {
    id: 'AGENT-001',
    name: 'Damilola Shonibare',
    role: 'Senior Sales & Acquisitions Partner',
    photo: '/amarps.png',
    phone: '+234 812 345 6789',
    email: 'damilola@amorahrealty.com'
  },
  {
    id: 'AGENT-002',
    name: 'Nnedi Okoye',
    role: 'Maitama & Wuse II Specialist',
    photo: '/amarps.png',
    phone: '+234 809 987 6543',
    email: 'nnedi@amorahrealty.com'
  },
  {
    id: 'AGENT-003',
    name: 'Tunde Bakare',
    role: 'Asokoro & Guzape Portfolio Executive',
    photo: '/amarps.png',
    phone: '+234 815 111 2222',
    email: 'tunde@amorahrealty.com'
  },
  {
    id: 'AGENT-004',
    name: 'Chinyere Alabi',
    role: 'Commercial & Land Advisory Director',
    photo: '/amarps.png',
    phone: '+234 818 333 4444',
    email: 'chinyere@amorahrealty.com'
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: 'BLOG-001',
    title: 'Understanding Land Titles in Abuja: FCDA Allocations, AGIS Verification, and C of O Demystified',
    category: 'Legal Advisory',
    date: 'Jul 12, 2026',
    image: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=600&q=80',
    readTime: '6 min read'
  },
  {
    id: 'BLOG-002',
    title: 'Maitama vs. Asokoro: Evaluating the ROI of Prime Diplomatic Real Estate in Abuja',
    category: 'Market Intelligence',
    date: 'Jun 28, 2026',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80',
    readTime: '5 min read'
  },
  {
    id: 'BLOG-003',
    title: 'Designing for the Federal Capital: How Modern Eco-Architecture is Elevating Abuja Hillside Builds',
    category: 'Design & Build',
    date: 'May 14, 2026',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
    readTime: '4 min read'
  },
  {
    id: 'BLOG-004',
    title: 'The Rise of Executive Shortlet Apartments in Wuse II & Jabi: What Passive Investors Must Know',
    category: 'Investment Strategy',
    date: 'Apr 02, 2026',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80',
    readTime: '8 min read'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 'TEST-001',
    type: 'text',
    rating: 5,
    quote: 'Amorah Realty made the complex task of securing high-yield off-plan properties in Maitama effortless. Their AGIS verification and structural advisory gave us absolute peace of mind.',
    authorName: 'Dr. Kunle Adeleke',
    authorTitle: 'Founder, Adeleke Healthcare Group',
    authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    gridSpan: 'md:col-span-2 md:row-span-1'
  },
  {
    id: 'TEST-002',
    type: 'image',
    imageSrc: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80',
    gridSpan: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 'TEST-003',
    type: 'text',
    rating: 5,
    quote: 'Their short-stay portfolio offers global standards of luxury. From check-in to concierge services, everything was flawless during my diplomatic assignment in Wuse II.',
    authorName: 'Sarah Jenkins',
    authorTitle: 'VP Operations, Global Tech Partners',
    authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    gridSpan: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 'TEST-004',
    type: 'image',
    imageSrc: 'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=600&q=80',
    gridSpan: 'md:col-span-1 md:row-span-2'
  },
  {
    id: 'TEST-005',
    type: 'text',
    rating: 5,
    quote: 'Acquiring our commercial plaza in Wuse II was seamless with Amorah Commercial. Their team navigated FCDA land titles swiftly and closed the deal in record time.',
    authorName: 'Otunba Gbolahan Balogun',
    authorTitle: 'Chairman, G.B. Holdings Ltd',
    authorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80',
    gridSpan: 'md:col-span-2 md:row-span-1'
  }
];

export const neighborhoods = [
  {
    name: 'Maitama',
    description: 'The standard of capital luxury, embassy housing, and diplomat mansions.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80',
    propertiesCount: 42
  },
  {
    name: 'Asokoro',
    description: 'Exclusive presidential enclave nestled at the foot of Aso Rock.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80',
    propertiesCount: 38
  },
  {
    name: 'Guzape',
    description: 'Hilltop architectural mansions with panoramic skyline views of Abuja.',
    image: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=600&q=80',
    propertiesCount: 29
  },
  {
    name: 'Wuse II',
    description: 'The vibrant commercial and lifestyle heart with luxury apartments and plazas.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
    propertiesCount: 54
  }
];

