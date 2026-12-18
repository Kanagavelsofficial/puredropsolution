export const phone = '919047582957'
export const couponCode = 'PUREDROP10'
export const couponPercent = 10
export const couponFactor = 1 - couponPercent / 100

export const generalMessage = 'Hi, I want to know about RO water purifiers.'
export const generalWhatsApp = `https://wa.me/${phone}?text=${encodeURIComponent(generalMessage)}`

export const products = [
  {
    name: 'Mars Purifier',
    tag: 'Reverse Osmosis (RO) system',
    image: '/images/img-black.jpg',
    price: 7000,
    details: [
      'Reverse Osmosis (RO) system',
      '100% pure water',
      'Alkaline purification',
      'Advance technology',
      'Large transparent water tank',
      'Power and tank indicator lights',
      'Wall-mount design',
    ],
    colors: [
      { name: 'Black', hex: '#16161A', image: '/images/img-black.jpg' },
      { name: 'Brown', hex: '#5A1F1B', image: '/images/mars-purifier-brown.jpg' },
      { name: 'Gray', hex: '#7A7D84', image: '/images/mars-purifier-gray.jpg' },
      { name: 'White', hex: '#F4F6F8', image: '/images/mars-purifier-white.jpg' },
    ],
  },
  {
    name: 'i-PEARS',
    tag: 'Multi-stage RO purifier',
    image: '/images/img-ip-blue.jpg',
    price: 7000,
    details: [
      'Reverse Osmosis (RO) purification',
      'High quality multi-stage purification',
      'Pure & safe water',
      'Transparent tank with blue-tap dispenser',
      'Power and purifying indicator lights',
      'Sediment pre-filter installed',
      'Wall-mount stand',
    ],
    colors: [
      { name: 'STD Blue', hex: '#1E5FD0', image: '/images/img-ip-blue.jpg' },
      { name: 'STD Green', hex: '#1FA9B8', image: '/images/i-pears-std-green.jpg' },
      { name: 'Metallic Black', hex: '#1A1A1F', image: '/images/i-pears-metallic-black.jpg' },
      { name: 'Metallic Cherry', hex: '#8A1426', image: '/images/i-pears-metallic-cherry.jpg' },
      { name: 'Metallic Gray', hex: '#8B9098', image: '/images/i-pears-metallic-gray.jpg' },
    ],
  },
  {
    name: 'Waterlily RO',
    tag: 'Wave-design RO purifier',
    image: '/images/img-wl-blue.jpg',
    price: 7000,
    details: [
      'Reverse Osmosis (RO) purification',
      '100% pure water',
      'Stylish wave-design transparent tank',
      'Power and purifying indicator lights',
      'Wall-mount design',
    ],
    colors: [
      { name: 'STD Blue', hex: '#2F6BC2', image: '/images/img-wl-blue.jpg' },
      { name: 'STD Green', hex: '#1FA9B8', image: '/images/waterlily-ro-std-green.jpg' },
      { name: 'Metallic Black', hex: '#1A1A1F', image: '/images/waterlily-ro-metallic-black.jpg' },
      { name: 'Metallic Cherry', hex: '#8A1426', image: '/images/waterlily-ro-metallic-cherry.jpg' },
      { name: 'Metallic Grey', hex: '#8B9098', image: '/images/waterlily-ro-metallic-grey.jpg' },
    ],
  },
  {
    name: 'Hi-Flo',
    tag: 'RO + Mineral purifier, 9 litres',
    image: '/images/hi-flo-main.jpg',
    price: 7000,
    details: [
      'Reverse Osmosis (RO) + Mineral purification',
      '9 litres storage tank',
      '6 stages of purification',
      'Stand + cover + installation included',
      'Medium TDS filter + motor (1 year warranty)',
      'High TDS filter + LED + motor (2 years warranty)',
      'Large transparent tank with LED indicators',
    ],
    colors: [
      { name: 'Blue', hex: '#2F7FA0', image: '/images/hi-flo-blue.jpg' },
      { name: 'Cherry', hex: '#8A1426', image: '/images/hi-flo-cherry.jpg' },
      { name: 'Black', hex: '#1A1A1F', image: '/images/hi-flo-black.jpg' },
    ],
  },
  {
    name: 'Aqua Innovica',
    tag: 'Zinc + Copper + Alkaline water purifier',
    image: '/images/aqua-innovica-main.jpg',
    price: 7000,
    details: [
      'Zinc + Copper + Alkaline mineral purification',
      'Quality filter with added minerals',
      'Dust-proof design',
      'LED indicators: power, tank full, purifying',
      'Compact table-top / wall design',
      'Brand: Nile',
    ],
    colors: [
      { name: 'Black', hex: '#1F1F22', image: '/images/aqua-innovica-black.jpg' },
      {
        name: 'Candy White (Aqua Green)',
        hex: '#2FB9B2',
        image: '/images/aqua-innovica-candy-white-aqua-green.jpg',
      },
      {
        name: 'Metallic Steel Grey',
        hex: '#8B9098',
        image: '/images/aqua-innovica-metallic-steel-grey.jpg',
      },
      {
        name: 'Metallic Energy Blue',
        hex: '#7F95C8',
        image: '/images/aqua-innovica-metallic-energy-blue.jpg',
      },
      { name: 'Pink', hex: '#F2B8C6', image: '/images/aqua-innovica-pink.jpg' },
    ],
  },
  {
    name: 'Aqua 2090',
    tag: 'RO + Copper with Alkaline purifier',
    image: '/images/aqua-2090-main.jpg',
    price: 7000,
    details: [
      'Advance technology: RO + Copper with Alkaline',
      'Unique & elegant design',
      'Transparent side water tank',
      'LED indicator lights',
      'Compact wall-mount / table-top design',
    ],
    colors: [
      { name: 'White', hex: '#F2F4F7', image: '/images/aqua-2090-white.jpg' },
      { name: 'Black', hex: '#2A2A30', image: '/images/aqua-2090-black.jpg' },
      { name: 'Sky Blue', hex: '#A9D3E0', image: '/images/aqua-2090-sky-blue.jpg' },
      { name: 'Pink', hex: '#E9B1B8', image: '/images/aqua-2090-pink.jpg' },
      { name: 'Beige', hex: '#CFC59A', image: '/images/aqua-2090-beige.jpg' },
      { name: 'Grey', hex: '#9A9DA2', image: '/images/aqua-2090-grey.jpg' },
      { name: 'Green', hex: '#9CC77F', image: '/images/aqua-2090-green.jpg' },
    ],
  },
]

export const services = [
  { label: 'Installation', image: '/images/service-1.png' },
  { label: 'Service', image: '/images/service-2.png' },
  { label: 'Filter Change', image: '/images/service-3.png' },
  { label: 'AMC', image: '/images/service-4.png' },
]

export const videos = [
  {
    title: 'Water purifier installation',
    description: 'Step-by-step installation guide',
    type: 'INSTALLATION',
    src: '',
  },
  {
    title: 'Unboxing your new purifier',
    description: 'See what is included in the box',
    type: 'UNBOXING',
    src: '',
  },
  {
    title: 'First-time setup & use',
    description: 'A quick guide to getting started',
    type: 'HOW TO',
    src: '',
  },
]
