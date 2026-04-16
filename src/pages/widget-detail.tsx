import { useState } from "react";
import { useRoute, Link } from "wouter";
import {
  useGetWidget,
  getGetWidgetQueryKey,
  useGetWidgetComments,
  getGetWidgetCommentsQueryKey,
  useLikeWidget,
  useBookmarkWidget,
  useCreateComment,
} from "@workspace/api-client-react";
import { useCurrentUser } from "@/lib/user-context";
import { useQueryClient } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import { WidgetPreview } from "@/components/widgets/WidgetPreview";

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="relative rounded-lg border border-border overflow-hidden bg-muted/30">
      <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-muted/50">
        <span className="text-xs text-muted-foreground font-mono">Dart</span>
        <button
          onClick={copy}
          className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded hover:bg-muted"
        >
          {copied ? (
            <>
              <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-sm font-mono text-foreground/90 leading-relaxed border-0 rounded-none bg-transparent">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function WidgetDetailPage() {
  const [, params] = useRoute("/widgets/:id");
  const id = parseInt(params?.id ?? "0", 10);
  const { currentUser } = useCurrentUser();
  const queryClient = useQueryClient();
  const [commentText, setCommentText] = useState("");

  const { data: widget, isLoading } = useGetWidget(
    id,
    currentUser?.id ? { userId: currentUser.id } as Record<string, unknown> : {},
    { query: { enabled: !!id, queryKey: getGetWidgetQueryKey(id) } }
  );

  const { data: comments } = useGetWidgetComments(id, {
    query: { enabled: !!id, queryKey: getGetWidgetCommentsQueryKey(id) },
  });

  const likeWidget = useLikeWidget({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetWidgetQueryKey(id) });
      },
    },
  });

  const bookmarkWidget = useBookmarkWidget({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetWidgetQueryKey(id) });
      },
    },
  });

  const createComment = useCreateComment({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetWidgetCommentsQueryKey(id) });
        setCommentText("");
      },
    },
  });

  const handleLike = () => {
    if (!currentUser) return;
    likeWidget.mutate({ id, data: { userId: currentUser.id } });
  };

  const handleBookmark = () => {
    if (!currentUser) return;
    bookmarkWidget.mutate({ id, data: { userId: currentUser.id } });
  };

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !commentText.trim()) return;
    createComment.mutate({ id, data: { authorId: currentUser.id, content: commentText.trim() } });
  };

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-muted rounded w-1/2" />
          <div className="h-4 bg-muted rounded w-3/4" />
          <div className="h-64 bg-muted rounded" />
        </div>
      </div>
    );
  }

  if (!widget) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20 text-center text-muted-foreground">
        <p>Widget not found.</p>
        <Link href="/widgets" className="text-primary hover:underline text-sm mt-2 inline-block">
          Back to browse
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-2">
        <Link href="/widgets" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
          ← Browse widgets
        </Link>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="flex items-start gap-3 mb-3">
              <h1 className="text-2xl font-bold text-foreground flex-1">{widget.title}</h1>
              {widget.isFeatured && (
                <span className="px-2 py-0.5 rounded bg-primary/20 text-primary text-xs font-medium shrink-0">Featured</span>
              )}
            </div>
            <p className="text-muted-foreground">{widget.description}</p>
          </div>

          <div className="rounded-lg overflow-hidden border border-border">
            <WidgetPreview widget={widget} />
          </div>

          <div>
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Code</h2>
            <CodeBlock code={widget.code} />
          </div>

          {widget.dependencies && (
            <div>
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Dependencies</h2>
              <CodeBlock code={widget.dependencies} />
            </div>
          )}

          {/* Comments */}
          <div>
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
              Comments ({comments?.length ?? 0})
            </h2>

            {currentUser ? (
              <form onSubmit={handleComment} className="mb-6">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary shrink-0 mt-1">
                    {currentUser.username[0].toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <textarea
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Share your thoughts..."
                      rows={3}
                      className="w-full px-3 py-2 bg-muted border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                    />
                    <div className="flex justify-end mt-2">
                      <button
                        type="submit"
                        disabled={!commentText.trim() || createComment.isPending}
                        className="px-4 py-1.5 bg-primary text-primary-foreground text-sm rounded-md hover:opacity-90 disabled:opacity-40 transition-opacity"
                      >
                        {createComment.isPending ? "Posting..." : "Post comment"}
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            ) : (
              <div className="mb-4 text-sm text-muted-foreground p-3 rounded-md bg-muted/50 border border-border">
                Sign in to leave a comment.
              </div>
            )}

            <div className="space-y-4">
              {comments?.map((comment) => (
                <div key={comment.id} className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground shrink-0">
                    {comment.authorUsername[0].toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Link href={`/profile/${comment.authorUsername}`} className="text-sm font-medium text-foreground hover:text-primary">
                        {comment.authorUsername}
                      </Link>
                      <span className="text-xs text-muted-foreground">
                        {new Date(comment.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{comment.content}</p>
                  </div>
                </div>
              ))}
              {(!comments || comments.length === 0) && (
                <p className="text-sm text-muted-foreground">No comments yet. Start the conversation!</p>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-5">
          {/* Actions */}
          <div className="p-4 rounded-lg border border-border bg-card space-y-3">
            <button
              onClick={handleLike}
              disabled={!currentUser}
              className={cn(
                "w-full flex items-center justify-center gap-2 py-2.5 rounded-md text-sm font-medium transition-all",
                widget.isLikedByCurrentUser
                  ? "bg-primary text-primary-foreground"
                  : "border border-border text-foreground hover:bg-muted disabled:opacity-40"
              )}
            >
              <svg className="w-4 h-4" fill={widget.isLikedByCurrentUser ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
              </svg>
              {widget.isLikedByCurrentUser ? "Liked" : "Like"} ({widget.likeCount})
            </button>

            <button
              onClick={handleBookmark}
              disabled={!currentUser}
              className={cn(
                "w-full flex items-center justify-center gap-2 py-2.5 rounded-md text-sm font-medium transition-all",
                widget.isBookmarkedByCurrentUser
                  ? "bg-secondary text-secondary-foreground"
                  : "border border-border text-foreground hover:bg-muted disabled:opacity-40"
              )}
            >
              <svg className="w-4 h-4" fill={widget.isBookmarkedByCurrentUser ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
              {widget.isBookmarkedByCurrentUser ? "Saved" : "Save"}
            </button>
          </div>

          {/* Meta */}
          <div className="p-4 rounded-lg border border-border bg-card space-y-3">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Details</div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Category</span>
                <Link href={`/widgets?category=${widget.categoryId}`} className="text-foreground hover:text-primary">{widget.categoryName}</Link>
              </div>
              {widget.difficulty && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Difficulty</span>
                  <span className="capitalize text-foreground">{widget.difficulty}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-muted-foreground">Views</span>
                <span className="text-foreground">{widget.viewCount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Likes</span>
                <span className="text-foreground">{widget.likeCount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Comments</span>
                <span className="text-foreground">{widget.commentCount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Published</span>
                <span className="text-foreground">{new Date(widget.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          {/* Tags */}
          {widget.tags.length > 0 && (
            <div className="p-4 rounded-lg border border-border bg-card">
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Tags</div>
              <div className="flex flex-wrap gap-1.5">
                {widget.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/widgets?tag=${tag}`}
                    className="text-xs px-2.5 py-1 rounded-full bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Author */}
          <div className="p-4 rounded-lg border border-border bg-card">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Author</div>
            <Link href={`/profile/${widget.authorUsername}`} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold text-primary">
                {widget.authorUsername[0].toUpperCase()}
              </div>
              <div>
                <div className="font-medium text-foreground">{widget.authorUsername}</div>
                <div className="text-xs text-muted-foreground">View profile</div>
              </div>
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
