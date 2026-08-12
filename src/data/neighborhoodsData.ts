import { NeighborhoodData } from '../types';

export const neighborhoodsData: Record<string, NeighborhoodData> = {
  'maitama': {
    slug: 'maitama',
    name: 'Maitama',
    heroImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80',
    description: 'The premier luxury address in Abuja, Maitama is home to top government officials, foreign diplomats, ambassadors, and high-net-worth individuals. It offers tree-lined avenues, top security, and grand architectural estates.',
    subNeighborhoods: ['Maitama Main', 'Maitama Extension', 'Aso Drive', 'Ministerial Hill', 'IBB Way'],
    lifestyleTabs: {
      schools: {
        description: 'Maitama is surrounded by Abuja\'s most elite educational institutions offering top-tier international and national curricula with state-of-the-art learning facilities.',
        places: ['British Nigerian Academy', 'Maitama Model School', 'Capital Science Academy (Annex)'],
        image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1120&q=80'
      },
      hospitals: {
        description: 'Residents enjoy access to world-class healthcare centers, specialized surgical clinics, and 24/7 medical emergency dispatch services.',
        places: ['Nisa Premier Hospital', 'Maitama District Hospital', 'Wellington Neurosurgery Centre'],
        image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1120&q=80'
      },
      landmarks: {
        description: 'Hosting world-class 5-star hotels, national parks, and diplomatic embassies, Maitama is the core of capital luxury and serenity.',
        places: ['Transcorp Hilton Abuja', 'Millennium Park', 'Aso Drive Scenic Overlook'],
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
  'asokoro': {
    slug: 'asokoro',
    name: 'Asokoro',
    heroImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80',
    description: 'An ultra-secure, high-brow district located directly at the foot of Aso Rock. Famous for its presidential proximity, palatial villas, and maximum diplomatic security.',
    subNeighborhoods: ['Asokoro Main', 'Asokoro Extension', 'Yakubu Gowon Way', 'Guzape Border', 'Diplomatic Enclave'],
    lifestyleTabs: {
      schools: {
        description: 'Elite international academies and private preparatory schools cater to diplomatic and executive families in Asokoro.',
        places: ['The Regent School', 'Whiteplain British School', 'Total Child School Asokoro'],
        image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1120&q=80'
      },
      hospitals: {
        description: 'Top-ranking specialized medical facilities equipped with modern diagnostic suites and private executive wings.',
        places: ['Asokoro District Hospital', 'Cedarcrest Hospitals', 'Turkish International Hospital'],
        image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1120&q=80'
      },
      landmarks: {
        description: 'Home to the State House, ECOWAS Secretariat, and national monuments, Asokoro stands as Abuja\'s political power seat.',
        places: ['Aso Rock Presidential Villa', 'ECOWAS Headquarters', 'National Children\'s Park & Zoo'],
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
  'guzape': {
    slug: 'guzape',
    name: 'Guzape',
    heroImage: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=1600&q=80',
    description: 'Referred to as the Beverly Hills of Abuja, Guzape offers hilltop architectural wonders with sweeping, panoramic views of the entire capital city skyline.',
    subNeighborhoods: ['Guzape Hill', 'Diplomatic Ridge', 'Asokoro Heights', 'Kukwaba District'],
    lifestyleTabs: {
      schools: {
        description: 'Sought-after private schools and academies offering British and American curricula with modern campuses.',
        places: ['American International School Abuja (nearby)', 'The Regent College', 'Premier International School'],
        image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1120&q=80'
      },
      hospitals: {
        description: 'Modern healthcare facilities and wellness centers integrated within the high-altitude residential estate.',
        places: ['Guzape Medical Centre', 'Nizamiye Hospital', 'Primus Super Speciality Hospital'],
        image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1120&q=80'
      },
      landmarks: {
        description: 'Guzape is famous for its serene mountain air, exclusive lounges, and vantage points overlooking the Abuja metropolis.',
        places: ['Abuja City Gate Overlook', 'Guzape Hilltop Club', 'Royal Golf & Country Layout'],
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
  'wuse-2': {
    slug: 'wuse-2',
    name: 'Wuse II',
    heroImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80',
    description: 'The energetic commercial and lifestyle heart of Abuja. Blending high-street luxury boutiques, fine dining, upscale apartments, and corporate headquarters.',
    subNeighborhoods: ['Aminu Kano Crescent', 'Adetokunbo Ademola Crescent', 'Wuse Zone 2', 'Banex Plaza Area'],
    lifestyleTabs: {
      schools: {
        description: 'Centered close to prestigious primary and secondary educational centers across the central business area.',
        places: ['Starville School', 'Command Day Secondary School', 'Rabby Recreation & School'],
        image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1120&q=80'
      },
      hospitals: {
        description: 'Equipped with multi-specialty private hospitals, cosmetic surgery centers, and round-the-clock emergency clinics.',
        places: ['Wuse District Hospital', 'Limi Hospital Wuse', 'Turkish Hospital Wuse Branch'],
        image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1120&q=80'
      },
      landmarks: {
        description: 'The commercial pulse of Abuja featuring premier luxury shopping malls, international dining strips, and vibrant plazas.',
        places: ['Dunes Center', 'Ceddi Plaza', 'Silverbird Entertainment Centre'],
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
  },
  'jabi': {
    slug: 'jabi',
    name: 'Jabi',
    heroImage: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80',
    description: 'Abuja\'s premier waterfront district centered around the serene Jabi Lake. Features luxury lakefront penthouses, scenic boardwalks, and a relaxed resort lifestyle in the capital.',
    subNeighborhoods: ['Jabi Lakefront', 'Ebitu Ukiwe Street', 'Jabi District', 'Utako Border'],
    lifestyleTabs: {
      schools: {
        description: 'Home to renowned international schools with extensive sporting grounds and holistic educational frameworks.',
        places: ['Lead British International School', 'Canadian International School', 'Pace Setters Academy'],
        image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1120&q=80'
      },
      hospitals: {
        description: 'Comprehensive health centers and wellness clinics serving the lakeside community.',
        places: ['Bafuto Medical Center', 'Federal Medical Centre Annex', 'Lily Hospitals Jabi'],
        image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1120&q=80'
      },
      landmarks: {
        description: 'A recreational haven offering water sports, upscale lakeside dining, and Abuja\'s largest modern shopping mall.',
        places: ['Jabi Lake Mall', 'Jabi Boat Club', 'Jabi Lake Park'],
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
  'katampe-extension': {
    slug: 'katampe-extension',
    name: 'Katampe Extension',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
    description: 'Abuja\'s fast-growing diplomatic hill and high-altitude luxury residential district, featuring secure gated estate developments, contemporary duplexes, and prime capital views.',
    subNeighborhoods: ['Diplomatic Zone', 'Katampe Main', 'Maitama North', 'Kubwa Expressway Corridor'],
    lifestyleTabs: {
      schools: {
        description: 'Surrounded by modern private secondary schools and university preparatory colleges.',
        places: ['Noble Hall Leadership Academy', 'Baze University Prep', 'Royal Girls Academy'],
        image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1120&q=80'
      },
      hospitals: {
        description: 'Well-equipped community medical centers and specialist clinics within minutes of major estates.',
        places: ['Katampe Medical Center', 'Federal Staff Hospital', 'Maitama District Hospital (nearby)'],
        image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1120&q=80'
      },
      landmarks: {
        description: 'Featuring high elevation points, mountain hiking trails, and modern infrastructure layouts.',
        places: ['Katampe Hill Outlook', 'Diplomatic Hill Estate', 'Abuja Horizon Viewpoint'],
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

