import { useEffect, useState, type ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { LoaderCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { setAccountStorageScope } from "@/lib/accountScope";

export const RequireAuth = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(true);
  const [isSignedIn, setIsSignedIn] = useState(false);

  useEffect(() => {
    let active = true;
    let refreshTimer: number | undefined;

    const verifyUser = async () => {
      const { data: { user }, error } = await supabase.auth.getUser();
      if (!active) return;
      setAccountStorageScope(!error && user ? user.id : null);
      setIsSignedIn(!error && Boolean(user));
      setIsLoading(false);
    };

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT" || event === "SIGNED_IN" || event === "TOKEN_REFRESHED") {
        refreshTimer = window.setTimeout(() => void verifyUser(), 0);
      }
    });
    void verifyUser();

    return () => {
      active = false;
      if (refreshTimer !== undefined) window.clearTimeout(refreshTimer);
      subscription.unsubscribe();
    };
  }, []);

  if (isLoading) {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center bg-background text-muted-foreground" role="status">
        <LoaderCircle className="mr-3 h-5 w-5 animate-spin text-primary" aria-hidden="true" />
        Checking your account…
      </div>
    );
  }

  if (!isSignedIn) {
    const returnPath = `${location.pathname}${location.search}${location.hash}`;
    const query = new URLSearchParams({ next: returnPath });
    return <Navigate to={`/login?${query.toString()}`} replace />;
  }

  return children;
};