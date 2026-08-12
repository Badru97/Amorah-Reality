import { NeighborhoodData } from '../types';

export const neighborhoodsData: Record<string, NeighborhoodData> = {
  'ikoyi': {
    slug: 'ikoyi',
    name: 'Ikoyi',
    heroImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80',
    description: 'The pinnacle of luxury residency in Lagos, Ikoyi offers a fine balance of urban convenience and residential calm. Home to diplomats, expatriates, and high-net-worth individuals, it boasts easy access to Victoria Island and the mainland.',
    subNeighborhoods: ['Old Ikoyi', 'Banana Island', 'Parkview Estate', 'Osborne Foreshore', 'Dolphin Estate'],
    lifestyleTabs: {
      schools: {
        description: 'From nursery to top-tier international institutions, Ikoyi\'s most sought-after addresses are home to some of the country\'s finest schools, offering world-class curricula and holistic development.',
        places: ['St. Saviour\'s School', 'Grange School', 'Brownsville College'],
        image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1120&q=80'
      },
      hospitals: {
        description: 'Residents enjoy access to premier healthcare facilities offering state-of-the-art medical services, specialized treatments, and 24/7 emergency care.',
        places: ['Gold Cross Hospital', 'First Cardiology Consultants', 'Paelon Memorial Hospital'],
        image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1120&q=80'
      },
      landmarks: {
        description: 'Ikoyi is rich in history and lifestyle, hosting exclusive country clubs, high-end shopping strips, and serene green spaces for recreation.',
        places: ['Ikoyi Club 1938', 'Awolowo Road Shops', 'Lagos Polo Club'],
        image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1120&q=80'
      }
    },
    marketIndexImages: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&h=250&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&h=250&q=80',
      'https://images.unsplash.com/photo-1600607687931-ce8a6c25118c?auto=format&fit=crop&w=400&h=250&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&h=250&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18efc2291?auto=format&fit=crop&w=400&h=250&q=80'
    ]
  },
  'victoria-island': {
    slug: 'victoria-island',
    name: 'Victoria Island',
    heroImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80',
    description: 'The energetic commercial epicenter of Lagos, blending waterfront penthouses with corporate headquarters. A vibrant hub of upscale dining, nightlife, and premium real estate.',
    subNeighborhoods: ['Eko Atlantic', 'Oniru', 'Ahmadu Bello Way', 'Adeola Odeku'],
    lifestyleTabs: {
      schools: {
        description: 'While known as a commercial hub, Victoria Island features excellent educational centers catering to the local expatriate and professional community.',
        places: ['American International School (VI Campus)', 'British International School', 'Corona School'],
        image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1120&q=80'
      },
      hospitals: {
        description: 'World-class clinics and specialized medical centers are strategically located throughout Victoria Island for immediate access.',
        places: ['Reddington Hospital', 'Evercare Hospital (nearby)', 'St. Nicholas Hospital clinics'],
        image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1120&q=80'
      },
      landmarks: {
        description: 'Home to some of the most iconic structures, luxury hotels, and premier entertainment destinations in West Africa.',
        places: ['Eko Hotels & Suites', 'Terra Kulture', 'Palms Shopping Mall'],
        image: 'https://images.unsplash.com/photo-1542181961-9590d0c79218?auto=format&fit=crop&w=1120&q=80'
      }
    },
    marketIndexImages: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&h=250&q=80',
      'https://images.unsplash.com/photo-1600607687931-ce8a6c25118c?auto=format&fit=crop&w=400&h=250&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&h=250&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&h=250&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&h=250&q=80'
    ]
  },
  'lekki-phase-1': {
    slug: 'lekki-phase-1',
    name: 'Lekki Phase 1',
    heroImage: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=1600&q=80',
    description: 'A dynamic mix of luxury residential estates and thriving commercial hubs. Lekki Phase 1 offers a modern lifestyle, renowned for its vibrant nightlife, high-end boutiques, and secure gated communities.',
    subNeighborhoods: ['Admiralty Way', 'Freedom Way', 'Bourdillon Court', 'Marwa'],
    lifestyleTabs: {
      schools: {
        description: 'From nursery to top-tier international institutions, Lekki Phase 1\'s most sought-after addresses are home to some of the country\'s finest schools, offering world-class curricula and holistic development.',
        places: ['Meadow Hall School', 'Chrisland School, Lekki', 'The Knightsbridge School'],
        image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1120&q=80'
      },
      hospitals: {
        description: 'The neighborhood features modern healthcare facilities, specialized clinics, and well-equipped hospitals catering to diverse medical needs.',
        places: ['Vedic Lifecare Hospital', 'Lekki Medical Centre', 'Pinnacle Medical Services'],
        image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1120&q=80'
      },
      landmarks: {
        description: 'Lekki Phase 1 is a cultural and lifestyle hotspot, featuring art galleries, renowned restaurants, and scenic spots.',
        places: ['Nike Art Gallery', 'Lekki Leisure Lake', 'The Lennox Mall'],
        image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1120&q=80'
      }
    },
    marketIndexImages: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&h=250&q=80',
      'https://images.unsplash.com/photo-1600607687931-ce8a6c25118c?auto=format&fit=crop&w=400&h=250&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&h=250&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&h=250&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18efc2291?auto=format&fit=crop&w=400&h=250&q=80'
    ]
  },
  'banana-island': {
    slug: 'banana-island',
    name: 'Banana Island',
    heroImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80',
    description: 'Nigeria\'s most exclusive address, known for its billionaire residents, ultra-secure gated environment, and unparalleled luxury amenities.',
    subNeighborhoods: ['Zone 1', 'Zone 2', 'Mixed Use Zone'],
    lifestyleTabs: {
      schools: {
        description: 'Exclusive early-years centers are located on the island, with top-tier international schools just a few minutes away in Ikoyi.',
        places: ['Banana Island International School', 'St. Saviour\'s (Nearby)', 'Grange (Nearby)'],
        image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1120&q=80'
      },
      hospitals: {
        description: 'Premium healthcare access with quick dispatch for residents, backed by on-island clinics and top Ikoyi hospitals.',
        places: ['First Cardiology', 'Gold Cross', 'St Nicholas'],
        image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1120&q=80'
      },
      landmarks: {
        description: 'Serene tree-lined avenues, private parks, and waterfront views create a quiet but profoundly luxurious lifestyle.',
        places: ['Banana Island Park', 'Ocean Parade Towers', 'The Foreshore'],
        image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1120&q=80'
      }
    },
    marketIndexImages: [
      'https://images.unsplash.com/photo-1600566753086-00f18efc2291?auto=format&fit=crop&w=400&h=250&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&h=250&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&h=250&q=80',
      'https://images.unsplash.com/photo-1600607687931-ce8a6c25118c?auto=format&fit=crop&w=400&h=250&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&h=250&q=80'
    ]
  }
};
