import type { Article } from "../model/types";

interface ArticleListProps {
  articles: Article[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function ArticleList({ articles, selectedId, onSelect }: ArticleListProps) {
  if (!articles.length) {
    return <div className="article-list empty-list">Материалов пока нет. Создайте первую публикацию.</div>;
  }

  return (
    <div className="article-list" id="feed">
      {articles.map((article) => (
        <button
          className={selectedId === article.id ? "story-card selected" : "story-card"}
          key={article.id}
          onClick={() => onSelect(article.id)}
        >
          <div className="story-main">
            <span className="author-line">
              <span className="avatar">
                {article.authorAvatarUrl ? (
                  <img alt="" src={article.authorAvatarUrl} />
                ) : (
                  article.author.slice(0, 1).toUpperCase()
                )}
              </span>
              {article.author}
            </span>
            <strong>{article.title}</strong>
            <span className="article-preview">{article.summary || "Краткое описание не заполнено"}</span>
            <span className="article-footer">
              {new Date(article.createdAt).toLocaleDateString("ru-RU")} · {article.readingTime} мин чтения ·{" "}
              {article.likes} оценок
            </span>
          </div>
          <div className="thumb">
            {article.coverUrl ? <img alt="" src={article.coverUrl} /> : <span>{article.likedByMe ? "Saved" : "Note"}</span>}
          </div>
        </button>
      ))}
    </div>
  );
}
