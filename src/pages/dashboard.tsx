import { useState } from "react";
import { Link } from "wouter";
import { useCurrentUser } from "@/lib/user-context";
import {
  useGetUserWidgets,
  getGetUserWidgetsQueryKey,
  useDeleteWidget,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const { currentUser } = useCurrentUser();
  const queryClient = useQueryClient();
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const { data: widgets, isLoading } = useGetUserWidgets(
    currentUser?.username ?? "",
    {
      query: {
        enabled: !!currentUser,
        queryKey: getGetUserWidgetsQueryKey(currentUser?.username ?? ""),
      },
    }
  );

  const deleteWidget = useDeleteWidget({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: getGetUserWidgetsQueryKey(currentUser?.username ?? ""),
        });
        setDeletingId(null);
      },
    },
  });

  if (!currentUser) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-4xl mb-4 font-mono text-primary/30">{"{ }"}</div>
        <h2 className="text-xl font-bold text-foreground mb-2">Sign in to view your dashboard</h2>
      </div>
    );
  }

  const totalLikes = widgets?.reduce((sum, w) => sum + w.likeCount, 0) ?? 0;
  const totalViews = widgets?.reduce((sum, w) => sum + w.viewCount, 0) ?? 0;
  const totalComments = widgets?.reduce((sum, w) => sum + w.commentCount, 0) ?? 0;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-1">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {currentUser.username}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Widgets", value: widgets?.length ?? 0 },
          { label: "Total Likes", value: totalLikes },
          { label: "Total Views", value: totalViews },
          { label: "Total Comments", value: totalComments },
        ].map(({ label, value }) => (
          <div key={label} className="p-4 rounded-lg border border-border bg-card">
            <div className="text-2xl font-bold text-foreground">{value.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Widgets list */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground">Your Widgets</h2>
        <Link
          href="/submit"
          className="px-4 py-2 bg-primary text-primary-foreground text-sm rounded-md font-medium hover:opacity-90 transition-opacity"
        >
          + Submit New
        </Link>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-20 rounded-lg bg-muted animate-pulse" />
          ))}
        </div>
      ) : !widgets || widgets.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-border rounded-lg">
          <div className="text-3xl mb-3 font-mono text-primary/20">{"{ }"}</div>
          <p className="text-muted-foreground mb-4">No widgets yet.</p>
          <Link href="/submit" className="px-4 py-2 bg-primary text-primary-foreground text-sm rounded-md font-medium hover:opacity-90">
            Submit your first widget
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {widgets.map((widget) => (
            <div
              key={widget.id}
              className="flex items-center gap-4 p-4 rounded-lg border border-border bg-card hover:border-primary/30 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <Link href={`/widgets/${widget.id}`} className="font-medium text-foreground hover:text-primary transition-colors truncate">
                    {widget.title}
                  </Link>
                  {widget.isFeatured && (
                    <span className="text-xs px-1.5 py-0.5 rounded bg-primary/20 text-primary shrink-0">Featured</span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground truncate mt-0.5">{widget.description}</p>
              </div>

              <div className="hidden sm:flex items-center gap-4 text-sm text-muted-foreground shrink-0">
                <div className="text-center">
                  <div className="font-medium text-foreground">{widget.likeCount}</div>
                  <div className="text-xs">likes</div>
                </div>
                <div className="text-center">
                  <div className="font-medium text-foreground">{widget.viewCount}</div>
                  <div className="text-xs">views</div>
                </div>
                <div className="text-center">
                  <div className="font-medium text-foreground">{widget.commentCount}</div>
                  <div className="text-xs">comments</div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {deletingId === widget.id ? (
                  <>
                    <span className="text-xs text-muted-foreground">Are you sure?</span>
                    <button
                      onClick={() => deleteWidget.mutate({ id: widget.id })}
                      className="text-xs px-2.5 py-1.5 bg-destructive text-destructive-foreground rounded hover:opacity-90"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => setDeletingId(null)}
                      className="text-xs px-2.5 py-1.5 border border-border rounded hover:bg-muted"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href={`/widgets/${widget.id}`}
                      className="text-xs px-2.5 py-1.5 border border-border rounded hover:bg-muted transition-colors"
                    >
                      View
                    </Link>
                    <button
                      onClick={() => setDeletingId(widget.id)}
                      className="text-xs px-2.5 py-1.5 border border-border rounded hover:border-destructive hover:text-destructive transition-colors"
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
