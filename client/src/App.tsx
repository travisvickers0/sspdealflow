import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import SignIn from "@/pages/SignIn";
import SignUp from "@/pages/SignUp";
import Properties from "@/pages/Properties";
import PropertyDetail from "@/pages/PropertyDetail";
import Invest from "@/pages/Invest";
import Admin from "@/pages/Admin";
import Qualify from "@/pages/Qualify";
import ThankYou from "@/pages/ThankYou";
import TrackRecord from "@/pages/TrackRecord";
import ClosedDealDetail from "@/pages/ClosedDealDetail";
import Contact from "@/pages/Contact";
import About from "@/pages/About";
import Development from "@/pages/Development";
import SubmitDeal from "@/pages/SubmitDeal";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";
import { useAuth } from "@/hooks/useAuth";

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Redirect to="/signup" />;
  }

  return <Component />;
}

function AdminRoute() {
  const { isAdmin, isLoading } = useAuth();
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }
  
  if (!isAdmin) {
    return <Redirect to="/" />;
  }
  
  return <Admin />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      {/* Fund page hidden for now. To bring it back, restore: <Route path="/fund" component={Fund} /> and its menu links in Layout.tsx. */}
      <Route path="/fund">{() => <Redirect to="/" />}</Route>
      <Route path="/signin" component={SignIn} />
      <Route path="/signup" component={SignUp} />
      <Route path="/properties" component={Properties} />
      <Route path="/how-it-works">{() => <Redirect to="/" />}</Route>
      <Route path="/investor-intro">{() => <Redirect to="/" />}</Route>
      <Route path="/investors">{() => <Redirect to="/" />}</Route>
      <Route path="/qualify" component={Qualify} />
      <Route path="/thank-you" component={ThankYou} />
      <Route path="/track-record" component={TrackRecord} />
      <Route path="/about" component={About} />
      <Route path="/development" component={Development} />
      <Route path="/submit-a-deal" component={SubmitDeal} />
      <Route path="/contact" component={Contact} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/terms" component={Terms} />
      <Route path="/track-record/:slug" component={ClosedDealDetail} />
      <Route path="/properties/:slug" component={PropertyDetail} />
      <Route path="/property/:slug">{(params) => <Redirect to={`/properties/${params.slug}`} />}</Route>
      <Route path="/invest/:propertyId" component={Invest} />
      <Route path="/admin" component={AdminRoute} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
