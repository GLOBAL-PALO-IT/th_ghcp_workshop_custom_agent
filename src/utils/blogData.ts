import type { BlogPost, CategoryItem, RecentPost, FeatureItem } from '../types/blog';

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    coverImage: 'https://placehold.co/817x500?text=Blog+Post+1',
    author: 'Admin',
    category: 'Wood',
    date: '14 Oct 2023',
    title: 'Going all-in with millennial design',
    excerpt:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    slug: 'going-all-in-with-millennial-design',
  },
  {
    id: '2',
    coverImage: 'https://placehold.co/817x500?text=Blog+Post+2',
    author: 'Admin',
    category: 'Handmade',
    date: '14 Oct 2023',
    title: 'Exploring new ways of decorating',
    excerpt:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    slug: 'exploring-new-ways-of-decorating',
  },
  {
    id: '3',
    coverImage: 'https://placehold.co/817x500?text=Blog+Post+3',
    author: 'Admin',
    category: 'Design',
    date: '14 Oct 2023',
    title: 'Handmade pieces that took time to make',
    excerpt:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    slug: 'handmade-pieces-that-took-time-to-make',
  },
];

export const CATEGORIES: CategoryItem[] = [
  { name: 'Crafts', count: 2 },
  { name: 'Design', count: 8 },
  { name: 'Handmade', count: 7 },
  { name: 'Interior', count: 1 },
  { name: 'Wood', count: 6 },
];

export const RECENT_POSTS: RecentPost[] = [
  {
    id: '1',
    thumbnail: 'https://placehold.co/80x80?text=Post+1',
    title: 'Going all-in with millennial design',
    date: '03 Aug 2022',
  },
  {
    id: '2',
    thumbnail: 'https://placehold.co/80x80?text=Post+2',
    title: 'Exploring new ways of decorating',
    date: '03 Aug 2022',
  },
  {
    id: '3',
    thumbnail: 'https://placehold.co/80x80?text=Post+3',
    title: 'Handmade pieces that took time to make',
    date: '03 Aug 2022',
  },
  {
    id: '4',
    thumbnail: 'https://placehold.co/80x80?text=Post+4',
    title: 'Modern home in Milan',
    date: '03 Aug 2022',
  },
  {
    id: '5',
    thumbnail: 'https://placehold.co/80x80?text=Post+5',
    title: 'Colorful office redesign',
    date: '14 Sep 2022',
  },
];

export const FEATURE_ITEMS: FeatureItem[] = [
  {
    id: '1',
    icon: '🏆',
    title: 'High Quality',
    description: 'Crafted from top materials',
  },
  {
    id: '2',
    icon: '🛡️',
    title: 'Warranty Protection',
    description: 'Over 2 years',
  },
  {
    id: '3',
    icon: '🚚',
    title: 'Free Shipping',
    description: 'Order over $150',
  },
  {
    id: '4',
    icon: '🎧',
    title: '24 / 7 Support',
    description: 'Dedicated support',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];
