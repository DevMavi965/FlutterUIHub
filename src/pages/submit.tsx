import { useState } from "react";
import { useLocation } from "wouter";
import { useCreateWidget, useListCategories } from "@workspace/api-client-react";
import { useCurrentUser } from "@/lib/user-context";
import { cn } from "@/lib/utils";

export default function SubmitPage() {
  const [, navigate] = useLocation();
  const { currentUser } = useCurrentUser();
  const { data: categories } = useListCategories();
  const createWidget = useCreateWidget({
    mutation: {
      onSuccess: (widget) => {
        navigate(`/widgets/${widget.id}`);
      },
    },
  });

  const [form, setForm] = useState({
    title: "",
    description: "",
    code: "",
    dependencies: "dependencies:\n  flutter:\n    sdk: flutter",
    imageUrl: "",
    tags: "",
    categoryId: "",
    difficulty: "",
  });

  const handleChange = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    createWidget.mutate({
      title: form.title,
      description: form.description,
      code: form.code,
      dependencies: form.dependencies,
      imageUrl: form.imageUrl || null,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      categoryId: parseInt(form.categoryId, 10),
      difficulty: form.difficulty || null,
      authorId: currentUser.id,
    });
  };

  if (!currentUser) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-4xl mb-4 font-mono text-primary/30">{"{ }"}</div>
        <h2 className="text-xl font-bold text-foreground mb-2">Sign in to submit a widget</h2>
        <p className="text-muted-foreground text-sm">Use the sign in button in the navigation bar to get started.</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Submit a Widget</h1>
        <p className="text-muted-foreground">Share your Flutter component with the community.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-foreground mb-1.5">Widget Title *</label>
            <input
              required
              type="text"
              value={form.title}
              onChange={handleChange("title")}
              placeholder="e.g., Glassmorphism Card"
              className="w-full px-3 py-2 bg-muted border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-foreground mb-1.5">Description *</label>
            <textarea
              required
              value={form.description}
              onChange={handleChange("description")}
              rows={3}
              placeholder="Describe what this widget does and why it's useful..."
              className="w-full px-3 py-2 bg-muted border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-primary resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Category *</label>
            <select
              required
              value={form.categoryId}
              onChange={handleChange("categoryId")}
              className="w-full px-3 py-2 bg-muted border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="">Select a category</option>
              {categories?.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Difficulty</label>
            <select
              value={form.difficulty}
              onChange={handleChange("difficulty")}
              className="w-full px-3 py-2 bg-muted border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="">Select difficulty</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-foreground mb-1.5">Tags</label>
            <input
              type="text"
              value={form.tags}
              onChange={handleChange("tags")}
              placeholder="animation, card, ui (comma-separated)"
              className="w-full px-3 py-2 bg-muted border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-foreground mb-1.5">Preview Image URL</label>
            <input
              type="url"
              value={form.imageUrl}
              onChange={handleChange("imageUrl")}
              placeholder="https://..."
              className="w-full px-3 py-2 bg-muted border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Dart Code *</label>
          <div className="relative rounded-lg border border-border overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-2 border-b border-border bg-muted/50">
              <span className="text-xs text-muted-foreground font-mono">Dart</span>
            </div>
            <textarea
              required
              value={form.code}
              onChange={handleChange("code")}
              rows={16}
              placeholder="class MyWidget extends StatelessWidget {&#10;  @override&#10;  Widget build(BuildContext context) {&#10;    return Container();&#10;  }&#10;}"
              spellCheck={false}
              className="w-full px-4 py-3 bg-muted/30 text-sm font-mono focus:outline-none focus:ring-0 resize-none border-0"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Dependencies (pubspec.yaml format)</label>
          <div className="relative rounded-lg border border-border overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-2 border-b border-border bg-muted/50">
              <span className="text-xs text-muted-foreground font-mono">YAML</span>
            </div>
            <textarea
              value={form.dependencies}
              onChange={handleChange("dependencies")}
              rows={6}
              spellCheck={false}
              className="w-full px-4 py-3 bg-muted/30 text-sm font-mono focus:outline-none focus:ring-0 resize-none border-0"
            />
          </div>
        </div>

        {createWidget.isError && (
          <div className="text-sm text-destructive p-3 rounded-md bg-destructive/10 border border-destructive/20">
            Failed to submit widget. Please try again.
          </div>
        )}

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={createWidget.isPending}
            className="px-6 py-2.5 bg-primary text-primary-foreground rounded-md font-semibold hover:opacity-90 disabled:opacity-40 transition-opacity"
          >
            {createWidget.isPending ? "Submitting..." : "Submit Widget"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/widgets")}
            className="px-6 py-2.5 border border-border text-foreground rounded-md hover:bg-muted transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
