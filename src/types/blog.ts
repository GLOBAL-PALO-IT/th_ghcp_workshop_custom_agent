export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  author: string;
  category: string;
  date: string;
  coverImage: string;
}

export interface Category {
  name: string;
  count: number;
}

export interface RecentPost {
  id: number;
  title: string;
  date: string;
  thumbnail: string;
}

export interface FeatureItem {
  icon: string;
  title: string;
  description: string;
}
