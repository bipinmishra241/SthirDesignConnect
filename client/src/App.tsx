import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Splash from "@/pages/splash";
import Auth from "@/pages/auth";
import Home from "@/pages/home";
import DesignerProfile from "@/pages/designer-profile";
import Dashboard from "@/pages/dashboard";
import Messages from "@/pages/messages";
import ChatRoom from "@/pages/chat-room";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Splash} />
      <Route path="/auth" component={Auth} />
      <Route path="/home" component={Home} />
      <Route path="/designer/:id" component={DesignerProfile} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/messages" component={Messages} />
      <Route path="/messages/:id" component={ChatRoom} />
      {/* Reuse messages or dashboard for other routes for now to avoid 404 in prototype */}
      <Route path="/profile" component={Auth} /> 
      <Route path="/requests" component={Dashboard} />
      <Route path="/search" component={Home} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
