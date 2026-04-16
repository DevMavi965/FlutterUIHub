import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { UserProvider } from "@/lib/user-context";
import { Navbar } from "@/components/layout/Navbar";
import NotFound from "@/pages/not-found";
import HomePage from "@/pages/home";
import WidgetsPage from "@/pages/widgets";
import WidgetDetailPage from "@/pages/widget-detail";
import SubmitPage from "@/pages/submit";
import DashboardPage from "@/pages/dashboard";
import LeaderboardPage from "@/pages/leaderboard";
import ProfilePage from "@/pages/profile";
import CategoriesPage from "@/pages/categories";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 30 * 1000,
    },
  },
});

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/widgets" component={WidgetsPage} />
      <Route path="/widgets/:id" component={WidgetDetailPage} />
      <Route path="/submit" component={SubmitPage} />
      <Route path="/dashboard" component={DashboardPage} />
      <Route path="/leaderboard" component={LeaderboardPage} />
      <Route path="/profile/:username" component={ProfilePage} />
      <Route path="/categories" component={CategoriesPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <UserProvider>
            <div className="dark min-h-screen bg-background text-foreground">
              <Navbar />
              <main>
                <Router />
              </main>
            </div>
          </UserProvider>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
