interface TagFilterProps {
  tags: string[];
  selectedTag: string;
  onChange: (tag: string) => void;
}

export function TagFilter({ tags, selectedTag, onChange }: TagFilterProps) {
  return (
    <section className="tag-card" id="topics">
      <span>Темы</span>
      <div className="tags">
        {tags.map((tag) => (
          <button className={selectedTag === tag ? "active" : ""} key={tag} onClick={() => onChange(tag)}>
            {tag === "all" ? "Все" : tag}
          </button>
        ))}
      </div>
    </section>
  );
}
