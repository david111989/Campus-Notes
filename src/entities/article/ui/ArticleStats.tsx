import type { Article } from "../model/types";

interface ArticleStatsProps {
  articles: Article[];
}

export function ArticleStats({ articles }: ArticleStatsProps) {
  const published = articles.filter((article) => article.published).length;
  const featured = articles.filter((article) => article.featured).length;
  const likes = articles.reduce((sum, article) => sum + article.likes, 0);

  return (
    <section className="stats-card">
      <span>Статистика</span>
      <div>
        <strong>{published}</strong>
        <small>опубликовано</small>
      </div>
      <div>
        <strong>{featured}</strong>
        <small>в подборке</small>
      </div>
      <div>
        <strong>{likes}</strong>
        <small>оценок</small>
      </div>
    </section>
  );
}
