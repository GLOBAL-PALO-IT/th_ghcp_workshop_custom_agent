import type { BlogPost, Category, RecentPost, FeatureItem } from '../types/blog';

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: 'Going all-in with millennial design',
    excerpt:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Enim ad minim veniam quis nostrud exercitation ullamco.',
    author: 'Admin',
    category: 'Wood',
    date: '14 Oct 2022',
    coverImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=817&h=500&fit=crop',
  },
  {
    id: 2,
    title: 'Exploring new ways of decorating',
    excerpt:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Enim ad minim veniam quis nostrud exercitation ullamco.',
    author: 'Admin',
    category: 'Handmade',
    date: '14 Oct 2022',
    coverImage: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=817&h=500&fit=crop',
  },
  {
    id: 3,
    title: 'Handmade pieces that took time to make',
    excerpt:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Enim ad minim veniam quis nostrud exercitation ullamco.',
    author: 'Admin',
    category: 'Wood',
    date: '14 Oct 2022',
    coverImage: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=817&h=500&fit=crop',
  },
];

export const CATEGORIES: Category[] = [
  { name: 'Crafts', count: 2 },
  { name: 'Design', count: 8 },
  { name: 'Handmade', count: 7 },
  { name: 'Interior', count: 1 },
  { name: 'Wood', count: 6 },
];

export const RECENT_POSTS: RecentPost[] = [
  {
    id: 1,
    title: 'Going all-in with millennial design',
    date: '03 Aug 2022',
    thumbnail: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=80&h=80&fit=crop',
  },
  {
    id: 2,
    title: 'Exploring new ways of decorating',
    date: '03 Aug 2022',
    thumbnail: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=80&h=80&fit=crop',
  },
  {
    id: 3,
    title: 'Handmade pieces that took time to make',
    date: '03 Aug 2022',
    thumbnail: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=80&h=80&fit=crop',
  },
  {
    id: 4,
    title: 'Modern home in Milan',
    date: '03 Aug 2022',
    thumbnail: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=80&h=80&fit=crop',
  },
  {
    id: 5,
    title: 'Colorful office redesign',
    date: '03 Aug 2022',
    thumbnail: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=80&h=80&fit=crop',
  },
];

export const FEATURES: FeatureItem[] = [
  { icon: '🏆', title: 'High Quality', description: 'crafted from top materials' },
  { icon: '🛡️', title: 'Warranty Protection', description: 'Over 2 years' },
  { icon: '🚚', title: 'Free Shipping', description: 'Order over 150 $' },
  { icon: '📞', title: '24 / 7 Support', description: 'Dedicated support' },
];

export const PAGINATION_PAGES = [1, 2, 3] as const;
