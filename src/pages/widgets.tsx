import { useState } from "react";
import { useListWidgets, useListCategories } from "@workspace/api-client-react";
import { WidgetCard } from "@/components/widgets/WidgetCard";
import type { ListWidgetsParams } from "@workspace/api-client-react";
import { cn } from "@/lib/utils";

const DIFFICULTIES = ["beginner", "intermediate", "advanced"] as const;
const SORTS = [
  { value: "recent", label: "Most Recent" },
  { value: "popular", label: "Most Liked" },
  { value: "trending", label: "Trending" },
] as const;

export default function WidgetsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string | undefined>(undefined);
  const [difficulty, setDifficulty] = useState<string | undefined>(undefined);
  const [sort, setSort] = useState<"recent" | "popular" | "trending">("recent");
  const [offset, setOffset] = useState(0);
  const LIMIT = 12;

  const params: ListWidgetsParams = {
    search: search || undefined,
    category,
    difficulty: difficulty as ListWidgetsParams["difficulty"],
    sort,
    limit: LIMIT,
    offset,
  };

  const { data, isLoading } = useListWidgets(params);
  const { data: categories } = useListCategories();

  const total = data?.total ?? 0;
  const widgets = data?.widgets ?? [];
  const totalPages = Math.ceil(total / LIMIT);
  const currentPage = Math.floor(offset / LIMIT) + 1;

  const resetFilters = () => {
    setSearch("");
    setCategory(undefined);
    setDifficulty(undefined);
    setSort("recent");
    setOffset(0);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Browse Widgets</h1>
        <p className="text-muted-foreground">
          {total > 0 ? `${total} widget${total !== 1 ? "s" : ""} available` : "Discover Flutter UI components"}
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 shrink-0 space-y-6">
          <div>
            <input
              type="search"
              placeholder="Search widgets..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setOffset(0); }}
              className="w-full px-3 py-2 bg-muted border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Sort by</div>
            <div className="space-y-1">
              {SORTS.map(({ value, label }) => (
                <button
                  key={value}
                  onClick={() => { setSort(value); setOffset(0); }}
                  className={cn(
                    "w-full text-left px-3 py-2 rounded-md text-sm transition-colors",
                    sort === value
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {categories && (
            <div>
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Category</div>
              <div className="space-y-1">
                <button
                  onClick={() => { setCategory(undefined); setOffset(0); }}
                  className={cn(
                    "w-full text-left px-3 py-2 rounded-md text-sm transition-colors",
                    !category ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground hover:bg-muted"
                  )}
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => { setCategory(cat.slug); setOffset(0); }}
                    className={cn(
                      "w-full text-left px-3 py-2 rounded-md text-sm transition-colors flex items-center justify-between",
                      category === cat.slug
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    {cat.name}
                    <span className="text-xs bg-muted/80 px-1.5 rounded">{cat.widgetCount}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Difficulty</div>
            <div className="space-y-1">
              <button
                onClick={() => { setDifficulty(undefined); setOffset(0); }}
                className={cn(
                  "w-full text-left px-3 py-2 rounded-md text-sm transition-colors",
                  !difficulty ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground hover:bg-muted"
                )}
              >
                All Levels
              </button>
              {DIFFICULTIES.map((d) => (
                <button
                  key={d}
                  onClick={() => { setDifficulty(d); setOffset(0); }}
                  className={cn(
                    "w-full text-left px-3 py-2 rounded-md text-sm transition-colors capitalize",
                    difficulty === d ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground hover:bg-muted"
                  )}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {(search || category || difficulty || sort !== "recent") && (
            <button onClick={resetFilters} className="w-full text-sm text-muted-foreground hover:text-foreground underline text-left">
              Clear all filters
            </button>
          )}
        </aside>

        {/* Widget Grid */}
        <div className="flex-1">
          {isLoading ? (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-64 rounded-lg bg-muted animate-pulse" />
              ))}
            </div>
          ) : widgets.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              <div className="text-4xl mb-4 font-mono text-primary/20">{"{ }"}</div>
              <p className="font-medium">No widgets found</p>
              <p className="text-sm mt-1">Try adjusting your filters</p>
            </div>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {widgets.map((w) => (
                  <WidgetCard key={w.id} widget={w} />
                ))}
              </div>
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8">
                  <button
                    onClick={() => setOffset(Math.max(0, offset - LIMIT))}
                    disabled={offset === 0}
                    className="px-4 py-2 text-sm border border-border rounded-md disabled:opacity-40 hover:bg-muted transition-colors"
                  >
                    Previous
                  </button>
                  <span className="text-sm text-muted-foreground">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    onClick={() => setOffset(offset + LIMIT)}
                    disabled={offset + LIMIT >= total}
                    className="px-4 py-2 text-sm border border-border rounded-md disabled:opacity-40 hover:bg-muted transition-colors"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
