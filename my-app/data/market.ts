import { MarketListing } from '@/types';
import { getItemById } from './items';

export const mockMarketListings: MarketListing[] = [
  // Weapons
  {
    id: 'market-1',
    item: getItemById('sword-wood')!,
    quantity: 1,
    price: 45,
    sellerName: 'Guerreiro123',
    sellerId: 'seller-1',
    listedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 horas atrás
  },
  {
    id: 'market-2',
    item: getItemById('sword-iron')!,
    quantity: 1,
    price: 180,
    sellerName: 'FerreiroPro',
    sellerId: 'seller-2',
    listedAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 horas atrás
  },
  {
    id: 'market-3',
    item: getItemById('staff-wood')!,
    quantity: 1,
    price: 50,
    sellerName: 'MagoSupremo',
    sellerId: 'seller-3',
    listedAt: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hora atrás
  },
  {
    id: 'market-4',
    item: getItemById('bow-wood')!,
    quantity: 1,
    price: 48,
    sellerName: 'ArqueiroElite',
    sellerId: 'seller-4',
    listedAt: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 horas atrás
  },
  // Armor
  {
    id: 'market-5',
    item: getItemById('helmet-leather')!,
    quantity: 1,
    price: 35,
    sellerName: 'AlfaiateMaster',
    sellerId: 'seller-5',
    listedAt: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 horas atrás
  },
  {
    id: 'market-6',
    item: getItemById('chestplate-leather')!,
    quantity: 1,
    price: 70,
    sellerName: 'AlfaiateMaster',
    sellerId: 'seller-5',
    listedAt: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 horas atrás
  },
  {
    id: 'market-7',
    item: getItemById('leggings-leather')!,
    quantity: 1,
    price: 55,
    sellerName: 'AlfaiateMaster',
    sellerId: 'seller-5',
    listedAt: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 horas atrás
  },
  {
    id: 'market-8',
    item: getItemById('boots-leather')!,
    quantity: 1,
    price: 38,
    sellerName: 'AlfaiateMaster',
    sellerId: 'seller-5',
    listedAt: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 horas atrás
  },
  // Accessories
  {
    id: 'market-9',
    item: getItemById('ring-copper')!,
    quantity: 1,
    price: 95,
    sellerName: 'JoalheiroReal',
    sellerId: 'seller-6',
    listedAt: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 horas atrás
  },
  {
    id: 'market-10',
    item: getItemById('amulet-wood')!,
    quantity: 1,
    price: 120,
    sellerName: 'JoalheiroReal',
    sellerId: 'seller-6',
    listedAt: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 horas atrás
  },
  // Resources
  {
    id: 'market-11',
    item: getItemById('wood')!,
    quantity: 50,
    price: 4, // 4 moedas por unidade
    sellerName: 'FazendeiroXP',
    sellerId: 'seller-7',
    listedAt: new Date(Date.now() - 30 * 60 * 1000), // 30 minutos atrás
  },
  {
    id: 'market-12',
    item: getItemById('wood')!,
    quantity: 100,
    price: 3, // 3 moedas por unidade (mais barato)
    sellerName: 'Lenhador99',
    sellerId: 'seller-8',
    listedAt: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hora atrás
  },
  {
    id: 'market-13',
    item: getItemById('iron-ore')!,
    quantity: 25,
    price: 8, // 8 moedas por unidade
    sellerName: 'MineradorPro',
    sellerId: 'seller-9',
    listedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 horas atrás
  },
  {
    id: 'market-14',
    item: getItemById('iron-ore')!,
    quantity: 10,
    price: 9, // 9 moedas por unidade (mais caro)
    sellerName: 'MineradorElite',
    sellerId: 'seller-10',
    listedAt: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 horas atrás
  },
  {
    id: 'market-15',
    item: getItemById('leather')!,
    quantity: 30,
    price: 4, // 4 moedas por unidade
    sellerName: 'CaçadorXP',
    sellerId: 'seller-11',
    listedAt: new Date(Date.now() - 45 * 60 * 1000), // 45 minutos atrás
  },
  {
    id: 'market-16',
    item: getItemById('herb')!,
    quantity: 20,
    price: 4, // 4 moedas por unidade
    sellerName: 'Herbalista99',
    sellerId: 'seller-12',
    listedAt: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hora atrás
  },
  // Consumables
  {
    id: 'market-17',
    item: getItemById('potion-health')!,
    quantity: 5,
    price: 22, // 22 moedas por unidade
    sellerName: 'AlquimistaSupremo',
    sellerId: 'seller-13',
    listedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 horas atrás
  },
  {
    id: 'market-18',
    item: getItemById('potion-health')!,
    quantity: 10,
    price: 20, // 20 moedas por unidade (mais barato)
    sellerName: 'AlquimistaPro',
    sellerId: 'seller-14',
    listedAt: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hora atrás
  },
  {
    id: 'market-19',
    item: getItemById('potion-energy')!,
    quantity: 3,
    price: 23, // 23 moedas por unidade
    sellerName: 'AlquimistaSupremo',
    sellerId: 'seller-13',
    listedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 horas atrás
  },
];

export const getMarketListings = (): MarketListing[] => {
  return mockMarketListings;
};

export const getMarketListingsByItemType = (itemType: string): MarketListing[] => {
  return mockMarketListings.filter(listing => listing.item.type === itemType);
};

export const getMarketListingsByItemId = (itemId: string): MarketListing[] => {
  return mockMarketListings.filter(listing => listing.item.id === itemId);
};

export const getMarketListingById = (listingId: string): MarketListing | undefined => {
  return mockMarketListings.find(listing => listing.id === listingId);
};

