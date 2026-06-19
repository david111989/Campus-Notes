import type { Profile, UserSession } from "../../profile/model/types";
import { restRequest } from "../../../shared/api/supabaseClient";
import type { Article, ArticleDraft } from "../model/types";

const getReadingTime = (content: string) => {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
};

const fromRow = (row: Record<string, unknown>, likedArticleIds: Set<string>): Article => {
  const id = String(row.id);

  return {
    id,
    userId: String(row.user_id ?? ""),
    title: String(row.title),
    author: String(row.author),
    authorAvatarUrl: String(row.author_avatar_url ?? ""),
    summary: String(row.summary ?? ""),
    content: String(row.content ?? ""),
    coverUrl: String(row.cover_url ?? ""),
    tags: Array.isArray(row.tags) ? row.tags.map(String) : [],
    published: Boolean(row.published),
    featured: Boolean(row.featured),
    likes: Number(row.likes ?? 0),
    likedByMe: likedArticleIds.has(id),
    readingTime: Number(row.reading_time ?? 1),
    createdAt: String(row.created_at),
  };
};

const toRow = (article: Article) => ({
  id: article.id,
  user_id: article.userId,
  title: article.title,
  author: article.author,
  author_avatar_url: article.authorAvatarUrl,
  summary: article.summary,
  content: article.content,
  cover_url: article.coverUrl,
  tags: article.tags,
  published: article.published,
  featured: article.featured,
  likes: article.likes,
  reading_time: article.readingTime,
  created_at: article.createdAt,
});

const getLikedArticleIds = async (session?: UserSession | null) => {
  if (!session) return new Set<string>();

  const likes = await restRequest<Array<{ article_id: string }>>(
    `article_likes?select=article_id&user_id=eq.${session.user.id}`,
    {},
    session.accessToken,
  );

  return new Set(likes.map((like) => like.article_id));
};

export const articleRepository = {
  async list(session?: UserSession | null) {
    const rows = await restRequest<Record<string, unknown>[]>("articles?select=*&order=created_at.desc");
    const likedArticleIds = await getLikedArticleIds(session);
    return rows.map((row) => fromRow(row, likedArticleIds));
  },

  async create(draft: ArticleDraft, session: UserSession, profile: Profile) {
    const article: Article = {
      id: crypto.randomUUID(),
      userId: session.user.id,
      title: draft.title.trim(),
      author: profile.displayName.trim() || session.user.email.split("@")[0],
      authorAvatarUrl: profile.avatarUrl.trim(),
      summary: draft.summary.trim(),
      content: draft.content.trim(),
      coverUrl: draft.coverUrl.trim(),
      tags: draft.tags
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      published: draft.published,
      featured: draft.featured,
      likes: 0,
      likedByMe: false,
      readingTime: getReadingTime(draft.content),
      createdAt: new Date().toISOString(),
    };

    const rows = await restRequest<Record<string, unknown>[]>(
      "articles",
      {
        method: "POST",
        body: JSON.stringify(toRow(article)),
      },
      session.accessToken,
    );

    return fromRow(rows[0], new Set());
  },

  async toggleLike(article: Article, session: UserSession) {
    const nextLiked = !article.likedByMe;
    const nextLikes = Math.max(0, article.likes + (nextLiked ? 1 : -1));

    if (nextLiked) {
      await restRequest(
        "article_likes",
        {
          method: "POST",
          body: JSON.stringify({
            article_id: article.id,
            user_id: session.user.id,
          }),
        },
        session.accessToken,
      );
    } else {
      await restRequest(
        `article_likes?article_id=eq.${article.id}&user_id=eq.${session.user.id}`,
        { method: "DELETE" },
        session.accessToken,
      );
    }

    await restRequest(
      `articles?id=eq.${article.id}`,
      {
        method: "PATCH",
        body: JSON.stringify({ likes: nextLikes }),
      },
      session.accessToken,
    );

    return { ...article, likes: nextLikes, likedByMe: nextLiked };
  },
};
