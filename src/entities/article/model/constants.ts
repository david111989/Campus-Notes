import type { ArticleDraft } from "./types";

export const emptyArticleDraft: ArticleDraft = {
  title: "",
  summary: "",
  content: "",
  coverUrl: "",
  tags: "",
  published: true,
  featured: false,
};
