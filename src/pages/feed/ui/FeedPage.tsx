import { ArticleList } from "../../../entities/article/ui/ArticleList";
import { ArticleReader } from "../../../entities/article/ui/ArticleReader";
import { ArticleStats } from "../../../entities/article/ui/ArticleStats";
import { ArticleForm } from "../../../features/article/create/ui/ArticleForm";
import { BlogHeader } from "../../../widgets/header/ui/BlogHeader";
import { TagFilter } from "../../../widgets/topics/ui/TagFilter";
import { useCampusNotes } from "../model/useCampusNotes";

interface FeedPageProps {
  model: ReturnType<typeof useCampusNotes>;
}

export function FeedPage({ model }: FeedPageProps) {
  return (
    <>
      <BlogHeader isSignedIn={Boolean(model.session)} />
      <main>
        <section className="workspace">
          <section className="content-panel">
            <div className="toolbar">
              <nav aria-label="Разделы ленты">
                {model.feedTabs.map((tab) => (
                  <button
                    className={model.activeTab === tab.id ? "tab active" : "tab"}
                    key={tab.id}
                    onClick={() => model.setActiveTab(tab.id)}
                    type="button"
                  >
                    {tab.label}
                  </button>
                ))}
              </nav>
              <input
                aria-label="Поиск по статьям"
                value={model.query}
                onChange={(event) => model.setQuery(event.target.value)}
                placeholder="Поиск"
              />
            </div>

            <ArticleList articles={model.visibleArticles} selectedId={model.selectedId} onSelect={model.setSelectedId} />
            <ArticleReader article={model.selectedArticle} onLike={model.toggleLike} />
          </section>

          <aside className="side-panel">
            <TagFilter tags={model.tags} selectedTag={model.selectedTag} onChange={model.setSelectedTag} />
            <ArticleStats articles={model.visibleArticles} />
            <ArticleForm
              draft={model.draft}
              error={model.error}
              profile={model.profile}
              onChange={model.setDraft}
              onSubmit={model.addArticle}
            />
          </aside>
        </section>
      </main>
    </>
  );
}
