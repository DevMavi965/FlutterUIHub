import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useCurrentUser } from "@/lib/user-context";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [, navigate] = useLocation();
  const { currentUser, login, logout } = useCurrentUser();
  const [usernameInput, setUsernameInput] = useState("");
  const [showLoginForm, setShowLoginForm] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (usernameInput.trim()) {
      login(usernameInput.trim());
      setUsernameInput("");
      setShowLoginForm(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-primary-foreground">
              <path d="M14.314 0L2.3 12 6 15.7 21.684.013h-7.37zm.159 11.26L7.735 17.998l.01.01-.01.011 2.448 2.449 7.735-7.998-3.445-3.21z" />
            </svg>
          </div>
          <span className="font-bold text-foreground tracking-tight">Flutter Widget Hub</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {[
            { href: "/widgets", label: "Browse" },
            { href: "/categories", label: "Categories" },
            { href: "/leaderboard", label: "Leaderboard" },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground rounded-md hover:bg-muted transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {currentUser ? (
            <>
              <Link
                href="/submit"
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-sm bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity font-medium"
              >
                <span>+</span> Submit Widget
              </Link>
              <Link
                href="/dashboard"
                className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground rounded-md hover:bg-muted transition-colors"
              >
                Dashboard
              </Link>
              <div className="flex items-center gap-2">
                <Link href={`/profile/${currentUser.username}`} className="flex items-center gap-1.5">
                  <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                    {currentUser.username[0].toUpperCase()}
                  </div>
                </Link>
                <button
                  onClick={logout}
                  className="text-xs text-muted-foreground hover:text-foreground"
                >
                  Sign out
                </button>
              </div>
            </>
          ) : showLoginForm ? (
            <form onSubmit={handleLogin} className="flex items-center gap-2">
              <input
                autoFocus
                type="text"
                placeholder="Enter username..."
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                className="px-3 py-1.5 text-sm bg-muted border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-primary w-40"
              />
              <button
                type="submit"
                className="px-3 py-1.5 text-sm bg-primary text-primary-foreground rounded-md font-medium hover:opacity-90"
              >
                Join
              </button>
              <button
                type="button"
                onClick={() => setShowLoginForm(false)}
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Cancel
              </button>
            </form>
          ) : (
            <button
              onClick={() => setShowLoginForm(true)}
              className="px-3 py-1.5 text-sm bg-primary text-primary-foreground rounded-md font-medium hover:opacity-90 transition-opacity"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
