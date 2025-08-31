import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import Diagnostic from "@/pages/diagnostic";
import Roadmap from "@/pages/roadmap";
import Tutor from "@/pages/tutor";
import CodePractice from "@/pages/code-practice";
import Navigation from "@/components/navigation";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/diagnostic" component={Diagnostic} />
      <Route path="/roadmap" component={Roadmap} />
      <Route path="/tutor/:topicId/:problemId" component={Tutor} />
      <Route path="/code/:topicId/:problemId" component={CodePractice} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <div className="min-h-screen bg-background">
          <Navigation />
          <Router />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
