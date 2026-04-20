export interface BlogPost {
  id: string;
  coverImage: string;
  author: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  slug: string;
}

export interface CategoryItem {
  name: string;
  count: number;
}

export interface RecentPost {
  id: string;
  thumbnail: string;
  title: string;
  date: string;
}

export interface FeatureItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}
