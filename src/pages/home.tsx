import { Link } from "wouter";
import { useGetFeaturedWidgets, useGetTrendingWidgets, useGetSiteSummary, useListCategories } from "@workspace/api-client-react";
import { WidgetCard } from "@/components/widgets/WidgetCard";

export default function HomePage() {
  const { data: featured, isLoading: featuredLoading } = useGetFeaturedWidgets();
  const { data: trending, isLoading: trendingLoading } = useGetTrendingWidgets({ limit: 8 });
  const { data: summary } = useGetSiteSummary();
  const { data: categories } = useListCategories();

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            The Flutter component ecosystem
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-6 tracking-tight">
            Discover & share
            <br />
            <span className="text-primary">Flutter widgets</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            A community-driven library of production-ready Flutter UI components.
            Copy, customize, and ship faster.
          </p>
          <div className="flex items-center justify-center gap-3">
            <Link href="/widgets" className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity">
              Browse Widgets
            </Link>
            <Link href="/submit" className="px-6 py-3 border border-border text-foreground rounded-lg font-semibold hover:bg-muted transition-colors">
              Submit Widget
            </Link>
          </div>
          {summary && (
            <div className="flex items-center justify-center gap-8 mt-12 text-center">
              {[
                { label: "Widgets", value: summary.totalWidgets },
                { label: "Contributors", value: summary.totalUsers },
                { label: "Likes", value: summary.totalLikes },
                { label: "Categories", value: summary.totalCategories },
              ].map(({ label, value }) => (
                <div key={label}>
                  <div className="text-2xl font-bold text-foreground">{value.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">{label}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Categories */}
      {categories && categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-foreground">Browse by Category</h2>
            <Link href="/categories" className="text-sm text-primary hover:underline">View all</Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {categories.slice(0, 8).map((cat) => (
              <Link
                key={cat.id}
                href={`/widgets?category=${cat.slug}`}
                className="flex items-center justify-between p-4 rounded-lg border border-border bg-card hover:border-primary/50 hover:bg-primary/5 transition-all group"
              >
                <span className="font-medium text-foreground group-hover:text-primary transition-colors">{cat.name}</span>
                <span className="text-sm text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{cat.widgetCount}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured */}
      {(featured && featured.length > 0) && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 border-t border-border">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-foreground">Featured Widgets</h2>
              <p className="text-sm text-muted-foreground mt-0.5">Handpicked by our team</p>
            </div>
          </div>
          {featuredLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-64 rounded-lg bg-muted animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {featured.map((w) => (
                <WidgetCard key={w.id} widget={w} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* Trending */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 border-t border-border">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-foreground">Trending Widgets</h2>
            <p className="text-sm text-muted-foreground mt-0.5">Most viewed this week</p>
          </div>
          <Link href="/widgets?sort=trending" className="text-sm text-primary hover:underline">
            See all trending
          </Link>
        </div>
        {trendingLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-52 rounded-lg bg-muted animate-pulse" />
            ))}
          </div>
        ) : trending && trending.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {trending.map((w) => (
              <WidgetCard key={w.id} widget={w} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-muted-foreground">
            <div className="text-4xl mb-4 font-mono text-primary/30">{"{ }"}</div>
            <p>No widgets yet. Be the first to submit one!</p>
            <Link href="/submit" className="text-primary hover:underline text-sm mt-2 inline-block">
              Submit a widget
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
