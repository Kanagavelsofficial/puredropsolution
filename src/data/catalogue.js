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
    price: 8500,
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
      { name: 'Black', hex: '#16161A', image: '/images/Aqua mars ro/black.png' },
      { name: 'Brown', hex: '#5A1F1B', image: '/images/Aqua mars ro/purple.png' },
      { name: 'Gray', hex: '#7A7D84', image: '/images/Aqua mars ro/gray.png' },
      { name: 'White', hex: '#F4F6F8', image: '/images/Aqua mars ro/white.png' },
    ],
  },
  {
    name: 'i-PEARS',
    tag: 'Multi-stage RO purifier',
    image: '/images/img-ip-blue.jpg',
    price: 9500,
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
    price: 8500,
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
    image: '/images/Hi-flo Ro/blue.png',
    price: 8200,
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
      { name: 'Blue', hex: '#2F7FA0', image: '/images/Hi-flo Ro/blue.png' },
      { name: 'Cherry', hex: '#8A1426', image: '/images/hi-flo-cherry.jpg' },
      { name: 'Black', hex: '#1A1A1F', image: '/images/Hi-flo Ro/black.png' },
      { name: 'Grey', hex: '#8B9098', image: '/images/Hi-flo Ro/gray.png' },
      { name: 'White', hex: '#ffffff', image: '/images/Hi-flo Ro/white.png' },
    ],
  },
  {
    name: 'Aqua Innovica',
    tag: 'Zinc + Copper + Alkaline water purifier',
    image: '/images/aqua-innovica-main.jpg',
    price: 9900,
    details: [
      'Zinc + Copper + Alkaline mineral purification',
      'Quality filter with added minerals',
      'Dust-proof design',
      'LED indicators: power, tank full, purifying',
      'Compact table-top / wall design',
      'Brand: Nile',
    ],
    colors: [
      { name: 'Black', hex: '#1F1F22', image: '/images/INNOVICA RO/black.png' },
      {
        name: 'Candy White (Aqua Green)',
        hex: '#2FB9B2',
        image: '/images/INNOVICA RO/green.png',
      },
      {
        name: 'Metallic Steel Grey',
        hex: '#8B9098',
        image: '/images/INNOVICA RO/grey.png',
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
    image: '/images/Aqua 2090/black.png',
    price: 9500,
    details: [
      'Advance technology: RO + Copper with Alkaline',
      'Unique & elegant design',
      'Transparent side water tank',
      'LED indicator lights',
      'Compact wall-mount / table-top design',
    ],
    colors: [
      { name: 'White', hex: '#F2F4F7', image: '/images/Aqua 2090/white.jpg' },
      { name: 'Black', hex: '#2A2A30', image: '/images/Aqua 2090/black.png' },
      { name: 'Sky Blue', hex: '#A9D3E0', image: '/images/Aqua 2090/sky blue.jpg' },
      { name: 'Pink', hex: '#E9B1B8', image: '/images/aqua-2090-pink.jpg' },
      { name: 'Beige', hex: '#CFC59A', image: '/images/Aqua 2090/pistah.jpg' },
      { name: 'Grey', hex: '#9A9DA2', image: '/images/Aqua 2090/gray.jpg' },
      { name: 'Green', hex: '#9CC77F', image: '/images/Aqua 2090/green.jpg' },
    ],
  },

  {
    name: 'Aqua V5 Ro',
    tag: 'RO + Copper with Alkaline purifier',
    image: '/images/Aqua V5 Ro/gray.jpg',
    price: 9500,
    details: [
      'Advance technology: RO + Copper with Alkaline',
      'Unique & elegant design',
      'Transparent side water tank',
      'LED indicator lights',
      'Compact wall-mount / table-top design',
    ],
    colors: [
     
      { name: 'Black', hex: '#2A2A30', image: '/images/Aqua V5 Ro/black.png' },
      { name: 'Sky Blue', hex: '#A9D3E0', image: '/images/Aqua V5 Ro/skyblue.jpg' },
      { name: 'red', hex: '#a52d10', image: '/images/Aqua V5 Ro/red.png' },
      { name: 'Grey', hex: '#9A9DA2', image: '/images/Aqua V5 Ro/gray.jpg' },
    
    ],
  },

    {
    name: 'LX ONE RO',
    tag: 'RO + Copper with Alkaline purifier',
    image: '/images/Lx one Ro/black.png',
    price: 9500,
    details: [
      'Advance technology: RO + Copper with Alkaline',
      'Unique & elegant design',
      'Transparent side water tank',
      'LED indicator lights',
      'Compact wall-mount / table-top design',
    ],
    colors: [
     
      { name: 'Black', hex: '#2A2A30', image: '/images/Lx one Ro/black.png' },
      { name: 'Grey', hex: '#9A9DA2', image: '/images/Lx one Ro/gray.png' },
      { name: 'red', hex: '#a52d10', image: '/images/Lx one Ro/red.png' },
     
    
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
