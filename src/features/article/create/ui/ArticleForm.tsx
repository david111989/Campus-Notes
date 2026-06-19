import { FormEvent } from "react";
import type { ArticleDraft } from "../../../../entities/article/model/types";
import type { Profile } from "../../../../entities/profile/model/types";

interface ArticleFormProps {
  draft: ArticleDraft;
  error: string;
  profile?: Profile | null;
  onChange: (draft: ArticleDraft) => void;
  onSubmit: (event: FormEvent) => void;
}

export function ArticleForm({ draft, error, profile, onChange, onSubmit }: ArticleFormProps) {
  const disabled = !profile;

  return (
    <form className="editor-card" id="editor" onSubmit={onSubmit}>
      <div>
        <span>Публикация</span>
        <h2>Новый материал</h2>
      </div>

      <p className="author-note">Автор: {profile?.displayName || "войдите в профиль, чтобы публиковать статьи"}</p>

      <label>
        Название
        <input
          disabled={disabled}
          value={draft.title}
          onChange={(event) => onChange({ ...draft, title: event.target.value })}
          placeholder="Например: как подготовиться к защите практики"
        />
      </label>

      <label>
        Краткое описание
        <textarea
          className="summary-field"
          disabled={disabled}
          value={draft.summary}
          onChange={(event) => onChange({ ...draft, summary: event.target.value })}
          placeholder="Короткий вводный текст для карточки в ленте"
        />
      </label>

      <label>
        Ссылка на обложку
        <input
          disabled={disabled}
          value={draft.coverUrl}
          onChange={(event) => onChange({ ...draft, coverUrl: event.target.value })}
          placeholder="https://..."
        />
      </label>

      <label>
        Теги
        <input
          disabled={disabled}
          value={draft.tags}
          onChange={(event) => onChange({ ...draft, tags: event.target.value })}
          placeholder="практика, колледж, разработка"
        />
      </label>

      <label>
        Текст статьи
        <textarea
          disabled={disabled}
          value={draft.content}
          onChange={(event) => onChange({ ...draft, content: event.target.value })}
          placeholder="Основной текст материала"
        />
      </label>

      <div className="checks">
        <label>
          <input
            checked={draft.published}
            disabled={disabled}
            onChange={(event) => onChange({ ...draft, published: event.target.checked })}
            type="checkbox"
          />
          Опубликовано
        </label>
        <label>
          <input
            checked={draft.featured}
            disabled={disabled}
            onChange={(event) => onChange({ ...draft, featured: event.target.checked })}
            type="checkbox"
          />
          В подборку
        </label>
      </div>

      {error && <p className="form-error">{error}</p>}
      <button disabled={disabled}>{disabled ? "Войдите для публикации" : "Опубликовать"}</button>
    </form>
  );
}
