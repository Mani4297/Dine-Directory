import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import AdminOverview from "@/pages/admin/Overview";
import AdminLeads from "@/pages/admin/Leads";
import AdminLoyalty from "@/pages/admin/Loyalty";
import AdminGreetings from "@/pages/admin/Greetings";
import AdminPreorders from "@/pages/admin/Preorders";
import AdminSpecial from "@/pages/admin/Special";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useLocation } from "wouter";

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false, refetchOnWindowFocus: false } },
});

function Layout() {
  const [location] = useLocation();
  const isAdmin = location.startsWith("/admin");
  return (
    <>
      {!isAdmin && <Navbar />}
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/admin" component={AdminOverview} />
        <Route path="/admin/leads" component={AdminLeads} />
        <Route path="/admin/loyalty" component={AdminLoyalty} />
        <Route path="/admin/greetings" component={AdminGreetings} />
        <Route path="/admin/preorders" component={AdminPreorders} />
        <Route path="/admin/special" component={AdminSpecial} />
        <Route component={NotFound} />
      </Switch>
      {!isAdmin && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Layout />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
