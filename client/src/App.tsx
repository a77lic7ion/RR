import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "./hooks/use-theme";
import MainLayout from "./components/layout/main-layout";
import Dashboard from "./pages/dashboard";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/candidates" component={() => <MainLayout activeView="candidates" />} />
      <Route path="/find-candidates" component={() => <MainLayout activeView="find-candidates" />} />
      <Route path="/jobs" component={() => <MainLayout activeView="jobs" />} />
      <Route path="/interviews" component={() => <MainLayout activeView="interviews" />} />
      <Route path="/reports" component={() => <MainLayout activeView="reports" />} />
      <Route path="/settings" component={() => <MainLayout activeView="settings" />} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
