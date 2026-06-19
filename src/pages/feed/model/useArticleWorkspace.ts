import { FormEvent, useEffect, useMemo, useState } from "react";
import { articleRepository } from "../../../entities/article/api/articleRepository";
import { emptyArticleDraft } from "../../../entities/article/model/constants";
import type { Article, ArticleDraft } from "../../../entities/article/model/types";
import type { Profile, UserSession } from "../../../entities/profile/model/types";

type FeedTab = "all" | "liked" | string;

const includesTopic = (article: Article, topic: string) => {
  const normalizedTopic = topic.toLowerCase();
  const content = [article.title, article.summary, article.content, article.author, article.tags.join(" ")]
    .join(" ")
    .toLowerCase();

  return content.includes(normalizedTopic);
};

interface ArticleWorkspaceOptions {
  authError: string;
  profile: Profile | null;
  session: UserSession | null;
}

export function useArticleWorkspace({ authError, profile, session }: ArticleWorkspaceOptions) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [selectedTag, setSelectedTag] = useState("all");
  const [activeTab, setActiveTab] = useState<FeedTab>("all");
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState<ArticleDraft>(emptyArticleDraft);
  const [error, setError] = useState("");

  useEffect(() => {
    articleRepository
      .list(session)
      .then((items) => {
        setArticles(items);
        setSelectedId((current) => current || items[0]?.id || "");
      })
      .catch((requestError: Error) => setError(requestError.message));
  }, [session]);

  const tags = useMemo(
    () => ["all", ...Array.from(new Set(articles.flatMap((article) => article.tags)))],
    [articles],
  );

  const feedTabs = useMemo(
    () => [
      { id: "all", label: "Для вас" },
      { id: "liked", label: "Лучшее" },
      ...(profile?.favoriteTopics ?? []).map((topic) => ({ id: topic, label: topic })),
    ],
    [profile?.favoriteTopics],
  );

  const visibleArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return articles.filter((article) => {
      const fitsStatus = article.published;
      const fitsTag = selectedTag === "all" || article.tags.includes(selectedTag);
      const fitsTab =
        activeTab === "all" ||
        (activeTab === "liked" && article.likedByMe) ||
        (activeTab !== "liked" && includesTopic(article, activeTab));
      const fitsQuery =
        !normalizedQuery ||
        [article.title, article.summary, article.author, article.content].some((value) =>
          value.toLowerCase().includes(normalizedQuery),
        );

      return fitsStatus && fitsTag && fitsTab && fitsQuery;
    });
  }, [activeTab, articles, query, selectedTag]);

  const featuredArticle = visibleArticles.find((article) => article.likedByMe) ?? visibleArticles[0];
  const selectedArticle = visibleArticles.find((article) => article.id === selectedId) ?? featuredArticle;

  const addArticle = async (event: FormEvent) => {
    event.preventDefault();
    setError("");

    if (!session) {
      setError("Войдите в аккаунт, чтобы публиковать статьи.");
      return;
    }

    if (!profile) {
      setError(authError || "Профиль не загружен. Проверьте схему Supabase.");
      return;
    }

    if (!draft.title.trim() || !draft.content.trim()) {
      setError("Заполните название и текст материала.");
      return;
    }

    try {
      const created = await articleRepository.create(draft, session, profile);
      setArticles((current) => [created, ...current]);
      setSelectedId(created.id);
      setDraft(emptyArticleDraft);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Не удалось сохранить статью.");
    }
  };

  const toggleLike = async (id: string) => {
    if (!session) {
      setError("Войдите в аккаунт, чтобы отмечать материалы.");
      return;
    }

    const article = articles.find((item) => item.id === id);
    if (!article) return;

    const optimisticArticle = {
      ...article,
      likedByMe: !article.likedByMe,
      likes: Math.max(0, article.likes + (article.likedByMe ? -1 : 1)),
    };

    setArticles((current) => current.map((item) => (item.id === id ? optimisticArticle : item)));

    try {
      const updated = await articleRepository.toggleLike(article, session);
      setArticles((current) => current.map((item) => (item.id === id ? updated : item)));
    } catch (requestError) {
      setArticles((current) => current.map((item) => (item.id === id ? article : item)));
      setError(requestError instanceof Error ? requestError.message : "Не удалось обновить оценку.");
    }
  };

  return {
    activeTab,
    draft,
    error,
    feedTabs,
    query,
    selectedArticle,
    selectedId: selectedArticle?.id ?? "",
    selectedTag,
    tags,
    visibleArticles,
    addArticle,
    setActiveTab,
    setDraft,
    setQuery,
    setSelectedId,
    setSelectedTag,
    toggleLike,
  };
}
