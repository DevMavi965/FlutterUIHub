import { useRoute } from "wouter";
import {
  useGetUserProfile,
  getGetUserProfileQueryKey,
  useGetUserWidgets,
  getGetUserWidgetsQueryKey,
  useGetUserBookmarks,
  getGetUserBookmarksQueryKey,
} from "@workspace/api-client-react";
import { useCurrentUser } from "@/lib/user-context";
import { WidgetCard } from "@/components/widgets/WidgetCard";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const [, params] = useRoute("/profile/:username");
  const username = params?.username ?? "";
  const { currentUser } = useCurrentUser();
  const [tab, setTab] = useState<"widgets" | "bookmarks">("widgets");

  const { data: profile, isLoading } = useGetUserProfile(username, {
    query: { enabled: !!username, queryKey: getGetUserProfileQueryKey(username) },
  });

  const { data: widgets } = useGetUserWidgets(username, {
    query: { enabled: !!username, queryKey: getGetUserWidgetsQueryKey(username) },
  });

  const isOwnProfile = currentUser?.username === username;

  const { data: bookmarks } = useGetUserBookmarks(username, {
    query: {
      enabled: isOwnProfile && tab === "bookmarks",
      queryKey: getGetUserBookmarksQueryKey(username),
    },
  });

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="animate-pulse space-y-6">
          <div className="flex gap-4 items-center">
            <div className="w-16 h-16 bg-muted rounded-full" />
            <div className="space-y-2">
              <div className="h-5 bg-muted rounded w-32" />
              <div className="h-4 bg-muted rounded w-48" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20 text-center text-muted-foreground">
        <p>User not found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {/* Profile header */}
      <div className="flex flex-col sm:flex-row gap-6 items-start mb-8 pb-8 border-b border-border">
        <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center text-2xl font-bold text-primary shrink-0">
          {profile.username[0].toUpperCase()}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-foreground">{profile.username}</h1>
            <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground capitalize">{profile.role}</span>
          </div>
          {profile.bio && (
            <p className="text-muted-foreground mb-4 max-w-lg">{profile.bio}</p>
          )}
          <div className="flex gap-6 text-sm">
            <div>
              <span className="font-semibold text-foreground">{profile.widgetCount}</span>
              <span className="text-muted-foreground ml-1">widgets</span>
            </div>
            <div>
              <span className="font-semibold text-foreground">{profile.totalLikes}</span>
              <span className="text-muted-foreground ml-1">total likes</span>
            </div>
            <div>
              <span className="text-muted-foreground">Member since {new Date(profile.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 border-b border-border">
        <button
          onClick={() => setTab("widgets")}
          className={cn(
            "px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px",
            tab === "widgets"
              ? "text-primary border-primary"
              : "text-muted-foreground border-transparent hover:text-foreground"
          )}
        >
          Widgets ({widgets?.length ?? 0})
        </button>
        {isOwnProfile && (
          <button
            onClick={() => setTab("bookmarks")}
            className={cn(
              "px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px",
              tab === "bookmarks"
                ? "text-primary border-primary"
                : "text-muted-foreground border-transparent hover:text-foreground"
            )}
          >
            Saved
          </button>
        )}
      </div>

      {/* Content */}
      {tab === "widgets" && (
        <>
          {!widgets || widgets.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground text-sm">
              No widgets published yet.
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {widgets.map((w) => (
                <WidgetCard key={w.id} widget={w} />
              ))}
            </div>
          )}
        </>
      )}

      {tab === "bookmarks" && (
        <>
          {!bookmarks || bookmarks.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground text-sm">
              No saved widgets yet.
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {bookmarks.map((w) => (
                <WidgetCard key={w.id} widget={w} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
