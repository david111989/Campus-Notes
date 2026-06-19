import type { Article } from "../model/types";

interface ArticleReaderProps {
  article?: Article;
  onLike: (id: string) => void;
}

export function ArticleReader({ article, onLike }: ArticleReaderProps) {
  if (!article) {
    return (
      <article className="reader empty-reader" id="reader">
        Выберите статью или создайте новый материал.
      </article>
    );
  }

  const paragraphs = article.content
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <article className="reader" id="reader">
      <div className="reader-meta">
        <span className="avatar">
          {article.authorAvatarUrl ? <img alt="" src={article.authorAvatarUrl} /> : article.author.slice(0, 1).toUpperCase()}
        </span>
        <span>{article.author}</span>
        <span>{new Date(article.createdAt).toLocaleDateString("ru-RU")}</span>
        <span>{article.readingTime} мин чтения</span>
      </div>

      <h2>{article.title}</h2>
      {article.summary && <p className="summary">{article.summary}</p>}
      {article.coverUrl && <img alt="" className="cover" src={article.coverUrl} />}

      <div className="reader-actions">
        <button type="button" onClick={() => onLike(article.id)}>
          {article.likedByMe ? "Убрать из лучшего" : "В лучшее"}
        </button>
        <span>{article.likes} оценок</span>
      </div>

      <div className="article-body">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className="reader-tags">
        {article.tags.map((tag) => (
          <small key={tag}>{tag}</small>
        ))}
      </div>
    </article>
  );
}
