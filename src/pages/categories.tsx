import { Link } from "wouter";
import { useListCategories } from "@workspace/api-client-react";

export default function CategoriesPage() {
  const { data: categories, isLoading } = useListCategories();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Categories</h1>
        <p className="text-muted-foreground">Browse Flutter widgets by category</p>
      </div>

      {isLoading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-24 rounded-lg bg-muted animate-pulse" />
          ))}
        </div>
      ) : !categories || categories.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">No categories yet.</div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/widgets?category=${cat.slug}`}
              className="group p-6 rounded-lg border border-border bg-card hover:border-primary/50 hover:bg-primary/5 transition-all"
            >
              <div className="text-2xl font-mono text-primary/40 mb-3 group-hover:text-primary/60 transition-colors">{"{ }"}</div>
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                {cat.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {cat.widgetCount} widget{cat.widgetCount !== 1 ? "s" : ""}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
