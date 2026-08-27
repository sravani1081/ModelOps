export interface DocSection {
  id: string;
  title: string;
  level: number;
}

export interface DocArticle {
  slug: string;
  category: string;
  title: string;
  description: string;
  order: number;
  lastUpdated: string;
  contentMarkdown: string;
  sections: DocSection[];
}

export interface DocCategory {
  name: string;
  iconName: string;
  articles: { slug: string; title: string }[];
}
