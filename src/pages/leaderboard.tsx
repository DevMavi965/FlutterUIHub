import { Link } from "wouter";
import { useGetLeaderboard, useGetTrendingWidgets } from "@workspace/api-client-react";
import { WidgetCard } from "@/components/widgets/WidgetCard";

export default function LeaderboardPage() {
  const { data: leaders, isLoading: leadersLoading } = useGetLeaderboard({ limit: 20 });
  const { data: trending, isLoading: trendingLoading } = useGetTrendingWidgets({ limit: 6 });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Leaderboard</h1>
        <p className="text-muted-foreground">Top contributors and trending widgets</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <h2 className="text-lg font-semibold text-foreground mb-4">Top Contributors</h2>
          {leadersLoading ? (
            <div className="space-y-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-16 rounded-lg bg-muted animate-pulse" />
              ))}
            </div>
          ) : !leaders || leaders.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground text-sm">
              No contributors yet.
            </div>
          ) : (
            <div className="space-y-2">
              {leaders.map((entry) => (
                <Link
                  key={entry.userId}
                  href={`/profile/${entry.username}`}
                  className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card hover:border-primary/50 transition-all group"
                >
                  <div className={`text-lg font-bold w-8 text-center ${entry.rank === 1 ? "text-yellow-400" : entry.rank === 2 ? "text-slate-400" : entry.rank === 3 ? "text-amber-600" : "text-muted-foreground"}`}>
                    {entry.rank <= 3 ? ["1st", "2nd", "3rd"][entry.rank - 1] : `#${entry.rank}`}
                  </div>
                  <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold text-primary shrink-0">
                    {entry.username[0].toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-foreground group-hover:text-primary transition-colors truncate">{entry.username}</div>
                    <div className="text-xs text-muted-foreground">{entry.widgetCount} widgets · {entry.totalLikes} likes</div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-2">
          <h2 className="text-lg font-semibold text-foreground mb-4">Trending Widgets</h2>
          {trendingLoading ? (
            <div className="grid sm:grid-cols-2 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-52 rounded-lg bg-muted animate-pulse" />
              ))}
            </div>
          ) : !trending || trending.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground text-sm">
              No trending widgets yet.
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {trending.map((w) => (
                <WidgetCard key={w.id} widget={w} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
