import { Link } from "wouter";
import type { Widget } from "@workspace/api-client-react";
import { cn } from "@/lib/utils";
import { WidgetPreview } from "./WidgetPreview";

interface WidgetCardProps {
  widget: Widget;
  className?: string;
}

const DIFFICULTY_COLORS = {
  beginner: "text-emerald-400 bg-emerald-400/10",
  intermediate: "text-amber-400 bg-amber-400/10",
  advanced: "text-rose-400 bg-rose-400/10",
};

export function WidgetCard({ widget, className }: WidgetCardProps) {
  return (
    <Link href={`/widgets/${widget.id}`}>
      <div
        className={cn(
          "group relative border border-border rounded-lg overflow-hidden bg-card hover:border-primary/50 transition-all duration-200 cursor-pointer hover:shadow-lg hover:shadow-primary/5",
          className
        )}
      >
        <WidgetPreview widget={widget} />

        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
              {widget.title}
            </h3>
            {widget.isFeatured && (
              <span className="shrink-0 text-xs px-1.5 py-0.5 rounded bg-primary/20 text-primary font-medium">
                Featured
              </span>
            )}
          </div>

          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {widget.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-3">
            {widget.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                </svg>
                {widget.likeCount}
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                {widget.viewCount}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {widget.difficulty && (
                <span
                  className={cn(
                    "px-2 py-0.5 rounded-full text-xs font-medium",
                    DIFFICULTY_COLORS[widget.difficulty as keyof typeof DIFFICULTY_COLORS] || "text-muted-foreground bg-muted"
                  )}
                >
                  {widget.difficulty}
                </span>
              )}
              <span className="text-muted-foreground/70">by {widget.authorUsername}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
