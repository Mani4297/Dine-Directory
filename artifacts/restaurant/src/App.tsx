import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar, Footer } from "@/components/layout/SharedLayout";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import AdminOverview from "@/pages/admin/Overview";
import AdminLeads from "@/pages/admin/Leads";
import AdminLoyalty from "@/pages/admin/Loyalty";
import AdminGreetings from "@/pages/admin/Greetings";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

function Router() {
  return (
    <>
      <Navbar />
      <Switch>
        <Route path="/" component={Home} />
        
        {/* Admin Routes */}
        <Route path="/admin" component={AdminOverview} />
        <Route path="/admin/leads" component={AdminLeads} />
        <Route path="/admin/loyalty" component={AdminLoyalty} />
        <Route path="/admin/greetings" component={AdminGreetings} />

        <Route component={NotFound} />
      </Switch>
      <Footer />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
