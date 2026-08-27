export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: {
    name: string;
    role: string;
    avatarUrl: string;
  };
  publishedAt: string;
  readTimeMinutes: number;
  tags: string[];
  featured?: boolean;
  contentMarkdown: string;
}
