export interface Product {
  id: string;
  code: string;
  name: string;
  description: string;
  price: number;
  priceWithVat: number;
  volume: string;
  image: string;
  category: 'regular' | 'sugar-free';
  color: string;
  featured?: boolean;
  outOfStock?: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    code: 'ST01',
    name: 'Strawberry Syrup',
    description: 'A sweet and fruity syrup perfect for desserts, cocktails, and mocktails. Add a splash to your drinks for a burst of strawberry flavor.',
    price: 750,
    priceWithVat: 870,
    volume: '750ml',
    image: '/products/strawberry.png',
    category: 'regular',
    color: 'bg-nextarix-strawberry',
    featured: true
  },
  {
    id: '2',
    code: 'BC01',
    name: 'Blue Curaçao Syrup',
    description: 'Vibrant blue syrup with citrus notes. Perfect for exotic cocktails and eye-catching mocktails.',
    price: 750,
    priceWithVat: 870,
    volume: '750ml',
    image: '/products/blue%20caracao.png',
    category: 'regular',
    color: 'bg-nextarix-blueberry',
    featured: true
  },
  {
    id: '3',
    code: 'CH01',
    name: 'Chocolate Syrup',
    description: 'Rich and decadent chocolate flavor for coffee drinks, milkshakes, and dessert cocktails.',
    price: 750,
    priceWithVat: 870,
    volume: '750ml',
    image: '/products/chocolate.png',
    category: 'regular',
    color: 'bg-nextarix-chocolate'
  },
  {
    id: '4',
    code: 'VN01',
    name: 'Vanilla Syrup',
    description: 'Smooth and aromatic vanilla syrup for coffee, cocktails, and dessert drinks.',
    price: 750,
    priceWithVat: 870,
    volume: '750ml',
    image: '/products/vanilla.png',
    category: 'regular',
    color: 'bg-nextarix-vanilla',
    featured: true
  },
  {
    id: '5',
    code: 'PC01',
    name: 'Golden Peach Syrup',
    description: 'Sweet, juicy peach flavor ideal for summer drinks and fruity cocktails.',
    price: 850,
    priceWithVat: 986,
    volume: '750ml',
    image: '/products/Golden%20Peach.png',
    category: 'regular',
    color: 'bg-nextarix-peach'
  },
  {
    id: '6',
    code: 'PM01',
    name: 'Peppermint Syrup',
    description: 'Cool and refreshing peppermint flavor for holiday drinks and chocolate-based cocktails.',
    price: 750,
    priceWithVat: 870,
    volume: '750ml',
    image: '/products/Peppermint.png',
    category: 'regular',
    color: 'bg-nextarix-mint'
  },
  {
    id: '7',
    code: 'CA01',
    name: 'Caramel Syrup',
    description: 'Rich, buttery caramel flavor for coffee drinks, dessert cocktails, and sweet treats.',
    price: 750,
    priceWithVat: 870,
    volume: '750ml',
    image: '/products/caramel.png',
    category: 'regular',
    color: 'bg-nextarix-caramel'
  },
  {
    id: '8',
    code: 'GR01',
    name: 'Grenadine Syrup',
    description: 'Sweet pomegranate syrup with vibrant color, essential for classic cocktails like the Tequila Sunrise.',
    price: 750,
    priceWithVat: 870,
    volume: '750ml',
    image: '/placeholder.svg',
    category: 'regular',
    color: 'bg-nextarix-grenadine'
  },
  {
    id: '9',
    code: 'HN01',
    name: 'Hazelnut Syrup',
    description: 'Nutty and rich hazelnut flavor for coffee drinks and specialty cocktails.',
    price: 750,
    priceWithVat: 870,
    volume: '750ml',
    image: '/products/hazelnut.png',
    category: 'regular',
    color: 'bg-nextarix-hazelnut'
  },
  {
    id: '10',
    code: 'LM01',
    name: 'Lime Syrup',
    description: 'Tart and zesty lime flavor for cocktails, mocktails, and refreshing summer drinks.',
    price: 750,
    priceWithVat: 870,
    volume: '750ml',
    image: '/placeholder.svg',
    category: 'regular',
    color: 'bg-nextarix-lime',
    outOfStock: true
  },
  {
    id: '11',
    code: 'CO01',
    name: 'Coconut Syrup',
    description: 'Tropical coconut flavor for piña coladas, tropical cocktails, and exotic drinks.',
    price: 750,
    priceWithVat: 870,
    volume: '750ml',
    image: '/products/coconut.png',
    category: 'regular',
    color: 'bg-nextarix-coconut'
  },
  {
    id: '12',
    code: 'SS01',
    name: 'Simple Syrup',
    description: 'Classic sweetener for cocktails and mixed drinks, perfect base for any drink.',
    price: 480,
    priceWithVat: 556.80,
    volume: '750ml',
    image: '/placeholder.svg',
    category: 'regular',
    color: 'bg-nextarix-simple'
  },
  {
    id: '13',
    code: 'LV01',
    name: 'Lavender Syrup',
    description: 'Floral lavender flavor for craft cocktails, lemonades, and specialty coffee drinks.',
    price: 750,
    priceWithVat: 870,
    volume: '750ml',
    image: '/placeholder.svg',
    category: 'regular',
    color: 'bg-nextarix-lavender',
    outOfStock: true
  },
  {
    id: '14',
    code: 'MT01',
    name: 'Mojito Syrup',
    description: 'Mint and lime flavor combination for quick and easy mojitos without muddling.',
    price: 750,
    priceWithVat: 870,
    volume: '750ml',
    image: '/products/mojito.png',
    category: 'regular',
    color: 'bg-nextarix-mojito'
  },
  {
    id: '15',
    code: 'PN01',
    name: 'Piña Colada Syrup',
    description: 'Coconut and pineapple blend for tropical cocktails and frozen drinks.',
    price: 750,
    priceWithVat: 870,
    volume: '750ml',
    image: '/placeholder.svg',
    category: 'regular',
    color: 'bg-nextarix-pinacolada',
    outOfStock: true
  },
  {
    id: '16',
    code: 'NT01',
    name: 'Nectaberry Syrup',
    description: 'Unique Nectarix signature mixed berry blend for exclusive cocktails and specialty drinks.',
    price: 850,
    priceWithVat: 986,
    volume: '750ml',
    image: '/placeholder.svg',
    category: 'regular',
    color: 'bg-nextarix-nectaberry',
    featured: true
  },
  // Sugar Free Products
  {
    id: '17',
    code: 'SF-ST01',
    name: 'Sugar-Free Strawberry Syrup',
    description: 'All the strawberry flavor without the sugar. Perfect for low-calorie drinks and diabetic-friendly options.',
    price: 750,
    priceWithVat: 870,
    volume: '750ml',
    image: '/products/strawberry.png',
    category: 'sugar-free',
    color: 'bg-nextarix-strawberry'
  },
  {
    id: '18',
    code: 'SF-BC01',
    name: 'Sugar-Free Blue Curaçao Syrup',
    description: 'Vibrant blue syrup with citrus notes, without the added sugar.',
    price: 750,
    priceWithVat: 870,
    volume: '750ml',
    image: '/products/blue%20caracao.png',
    category: 'sugar-free',
    color: 'bg-nextarix-blueberry'
  },
  {
    id: '19',
    code: 'SF-VN01',
    name: 'Sugar-Free Vanilla Syrup',
    description: 'Smooth and aromatic vanilla syrup without the sugar, perfect for diet-conscious consumers.',
    price: 750,
    priceWithVat: 870,
    volume: '750ml',
    image: '/products/vanilla.png',
    category: 'sugar-free',
    color: 'bg-nextarix-vanilla'
  },
  {
    id: '20',
    code: 'SF-CA01',
    name: 'Sugar-Free Caramel Syrup',
    description: 'Rich, buttery caramel flavor without the added sugar, great for low-carb diets.',
    price: 750,
    priceWithVat: 870,
    volume: '750ml',
    image: '/products/caramel.png',
    category: 'sugar-free',
    color: 'bg-nextarix-caramel'
  }
];

export const getFeaturedProducts = () => products.filter(product => product.featured);
export const getRegularProducts = () => products.filter(product => product.category === 'regular');
export const getSugarFreeProducts = () => products.filter(product => product.category === 'sugar-free');
