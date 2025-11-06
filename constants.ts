import { ContentPost, ContentType } from './types';

export const MODEL_NAME = "Clara";
export const MODEL_USERNAME = "@clara_exclusive";
export const MODEL_BIO = "Welcome to my exclusive space ✨ Your support means the world to me. Subscribe for full access to my daily life, behind-the-scenes, and more!";
export const CRYPTO_WALLET_ADDRESS = "0xAb5801a7D398351b8bE11C439e05C5B3259aeC9B"; // Example Ethereum address
export const SUBSCRIPTION_PRICE = 25; // in USD

export const MOCK_CONTENT: ContentPost[] = [
  {
    id: 1,
    type: ContentType.PHOTO,
    thumbnailUrl: 'https://picsum.photos/seed/picsum1/500/500',
    isFree: true,
    caption: 'A little preview for you all! 😘'
  },
  {
    id: 2,
    type: ContentType.VIDEO,
    thumbnailUrl: 'https://picsum.photos/seed/picsum2/500/500',
    caption: 'My weekend vlog is here! 🌴',
    price: 10
  },
  {
    id: 3,
    type: ContentType.PHOTO,
    thumbnailUrl: 'https://picsum.photos/seed/picsum3/500/500',
    caption: 'Beach day vibes ☀️'
  },
  {
    id: 4,
    type: ContentType.PHOTO,
    thumbnailUrl: 'https://picsum.photos/seed/picsum4/500/500',
    caption: 'Feeling cozy at home.'
  },
  {
    id: 5,
    type: ContentType.VIDEO,
    thumbnailUrl: 'https://picsum.photos/seed/picsum5/500/500',
    caption: 'Unboxing my latest haul! 🛍️',
    price: 15
  },
  {
    id: 6,
    type: ContentType.PHOTO,
    thumbnailUrl: 'https://picsum.photos/seed/picsum6/500/500',
    caption: 'Night out glam ✨'
  },
  {
    id: 7,
    type: ContentType.PHOTO,
    thumbnailUrl: 'https://picsum.photos/seed/picsum7/500/500',
    caption: 'BTS from my last photoshoot.'
  },
  {
    id: 8,
    type: ContentType.VIDEO,
    thumbnailUrl: 'https://picsum.photos/seed/picsum8/500/500',
    caption: 'My morning routine. ☕'
  },
  {
    id: 9,
    type: ContentType.PHOTO,
    thumbnailUrl: 'https://picsum.photos/seed/picsum9/500/500',
    caption: 'A moment of peace.'
  },
  {
    id: 10,
    type: ContentType.PHOTO,
    thumbnailUrl: 'https://picsum.photos/seed/picsum10/500/500',
    caption: 'Throwback to summer adventures.'
  },
  {
    id: 11,
    type: ContentType.VIDEO,
    thumbnailUrl: 'https://picsum.photos/seed/picsum11/500/500',
    caption: 'Q&A session! Answering your questions.',
    price: 20
  },
  {
    id: 12,
    type: ContentType.PHOTO,
    thumbnailUrl: 'https://picsum.photos/seed/picsum12/500/500',
    caption: 'New outfit of the day.'
  },
];