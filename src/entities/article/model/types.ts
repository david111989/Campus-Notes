export interface Article {
  id: string;
  userId: string;
  title: string;
  author: string;
  authorAvatarUrl: string;
  summary: string;
  content: string;
  coverUrl: string;
  tags: string[];
  published: boolean;
  featured: boolean;
  likes: number;
  likedByMe: boolean;
  readingTime: number;
  createdAt: string;
}

export interface ArticleDraft {
  title: string;
  summary: string;
  content: string;
  coverUrl: string;
  tags: string;
  published: boolean;
  featured: boolean;
}
