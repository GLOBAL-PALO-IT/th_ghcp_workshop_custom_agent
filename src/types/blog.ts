export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  category: string;
  date: string;
  imageUrl: string;
}

export interface BlogCategory {
  name: string;
  count: number;
}

export interface RecentPost {
  id: string;
  title: string;
  date: string;
  thumbnailUrl: string;
}
