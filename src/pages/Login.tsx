import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Globe, LoaderCircle, Mail } from "lucide-react";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { AuthShell } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";
import { authCallbackUrl, safeReturnPath } from "@/lib/authNavigation";

type FormMode = "signin" | "signup" | "forgot";
type PendingAction = "email" | "google" | "lovable" | null;
type Feedback = { type: "success" | "error"; message: string } | null;

const errorMessage = (error: unknown) =>
  error instanceof Error ? error.message : "Something went wrong. Please try again.";

const Login = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const returnPath = useMemo(
    () => safeReturnPath(new URLSearchParams(location.search).get("next")),
    [location.search],
  );
  const callbackUrl = useMemo(
    () => authCallbackUrl(window.location.origin, returnPath),
    [returnPath],
  );

  const [mode, setMode] = useState<FormMode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [pendingAction, setPendingAction] = useState<PendingAction>(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [feedback, setFeedback] = useState<Feedback>(null);

  useEffect(() => {
    let active = true;
    let redirectTimer: number | undefined;

    const verifySignedInUser = async () => {
      const { data: { user }, error } = await supabase.auth.getUser();
      if (!active) return;
      if (!error && user) {
        navigate(returnPath, { replace: true });
      } else {
        setCheckingSession(false);
      }
    };

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" && session?.user) {
        redirectTimer = window.setTimeout(() => {
          void verifySignedInUser();
        }, 0);
      }
    });

    void verifySignedInUser();
    return () => {
      active = false;
      if (redirectTimer !== undefined) window.clearTimeout(redirectTimer);
      subscription.unsubscribe();
    };
  }, [navigate, returnPath]);

  const setFormMode = (nextMode: FormMode) => {
    setMode(nextMode);
    setFeedback(null);
    setPassword("");
    setConfirmPassword("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback(null);
    setPendingAction("email");

    try {
      if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        setFeedback({
          type: "success",
          message: "If an account exists for this address, a reset link is on its way.",
        });
        return;
      }

      if (mode === "signup") {
        if (password !== confirmPassword) {
          setFeedback({ type: "error", message: "The passwords do not match." });
          return;
        }

        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (error) throw error;

        if (!data.session) {
          setFeedback({
            type: "success",
            message: "Account created. Check your email to confirm your address before signing in.",
          });
          setMode("signin");
          setPassword("");
          setConfirmPassword("");
          return;
        }

        navigate(returnPath, { replace: true });
        return;
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) throw error;
      if (data.user) navigate(returnPath, { replace: true });
    } catch (error) {
      setFeedback({ type: "error", message: errorMessage(error) });
    } finally {
      setPendingAction(null);
    }
  };

  const handleProviderSignIn = async (provider: "google" | "lovable") => {
    setFeedback(null);
    setPendingAction(provider);

    try {
      if (provider === "google") {
        const { error } = await supabase.auth.signInWithOAuth({
          provider: "google",
          options: { redirectTo: callbackUrl },
        });
        if (error) throw error;
        return;
      }

      const result = await lovable.auth.signInWithOAuth("lovable", {
        redirect_uri: callbackUrl,
      });
      if (result.error) throw result.error;
      if (!result.redirected) await supabase.auth.getUser();
    } catch (error) {
      setFeedback({ type: "error", message: errorMessage(error) });
    } finally {
      setPendingAction(null);
    }
  };

  const title = mode === "signup"
    ? "Create your account"
    : mode === "forgot"
      ? "Reset your password"
      : "Welcome back";
  const description = mode === "signup"
    ? "Use your email to get started with OmniAgent."
    : mode === "forgot"
      ? "We’ll send a secure link to the email address on your account."
      : "Sign in to continue to your OmniAgent workspace.";
  const isBusy = pendingAction !== null;

  return (
    <AuthShell title={title} description={description}>
      {checkingSession ? (
        <div className="flex min-h-56 flex-col items-center justify-center gap-3 text-sm text-muted-foreground" role="status">
          <LoaderCircle className="h-5 w-5 animate-spin text-primary" aria-hidden="true" />
          Checking your account…
        </div>
      ) : (
        <>
          {mode === "forgot" ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="mb-5 -ml-2 text-muted-foreground"
              onClick={() => setFormMode("signin")}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to sign in
            </Button>
          ) : (
            <div className="mb-5 grid grid-cols-2 gap-1 rounded-md border border-border/70 bg-secondary/60 p-1" role="tablist" aria-label="Account access">
              <Button
                type="button"
                role="tab"
                aria-selected={mode === "signin"}
                variant={mode === "signin" ? "secondary" : "ghost"}
                className="w-full"
                onClick={() => setFormMode("signin")}
              >
                Sign in
              </Button>
              <Button
                type="button"
                role="tab"
                aria-selected={mode === "signup"}
                variant={mode === "signup" ? "secondary" : "ghost"}
                className="w-full"
                onClick={() => setFormMode("signup")}
              >
                Create account
              </Button>
            </div>
          )}

          {mode !== "forgot" && (
            <div className="space-y-3">
              <Button
                type="button"
                variant="outline"
                className="h-11 w-full"
                disabled={isBusy}
                onClick={() => void handleProviderSignIn("google")}
              >
                {pendingAction === "google" ? (
                  <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Globe className="h-4 w-4" aria-hidden="true" />
                )}
                Continue with Google
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-11 w-full"
                disabled={isBusy}
                onClick={() => void handleProviderSignIn("lovable")}
              >
                {pendingAction === "lovable" ? (
                  <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <LovableMark />
                )}
                Continue with Lovable
              </Button>
              <div className="flex items-center gap-3 py-2" aria-hidden="true">
                <span className="h-px flex-1 bg-border" />
                <span className="text-[11px] font-medium uppercase text-muted-foreground">or use email</span>
                <span className="h-px flex-1 bg-border" />
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="h-12 pl-10"
                  required
                />
              </div>
            </div>

            {mode !== "forgot" && (
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <Label htmlFor="password">Password</Label>
                  {mode === "signin" && (
                    <Button
                      type="button"
                      variant="link"
                      className="h-auto p-0 text-xs"
                      onClick={() => setFormMode("forgot")}
                    >
                      Forgot password?
                    </Button>
                  )}
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={passwordVisible ? "text" : "password"}
                    autoComplete={mode === "signup" ? "new-password" : "current-password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="h-12 pr-12"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={passwordVisible ? "Hide password" : "Show password"}
                    className="absolute right-1 top-1 h-10 w-10 text-muted-foreground"
                    onClick={() => setPasswordVisible((visible) => !visible)}
                  >
                    {passwordVisible ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
                  </Button>
                </div>
              </div>
            )}

            {mode === "signup" && (
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm password</Label>
                <Input
                  id="confirm-password"
                  name="confirm-password"
                  type={passwordVisible ? "text" : "password"}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  className="h-12"
                  required
                />
              </div>
            )}

            {feedback && (
              <div
                className={feedback.type === "error"
                  ? "rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-sm text-destructive"
                  : "rounded-md border border-success/30 bg-success/10 px-3 py-2.5 text-sm text-success"}
                role={feedback.type === "error" ? "alert" : "status"}
              >
                {feedback.message}
              </div>
            )}

            <Button type="submit" className="h-12 w-full" disabled={isBusy}>
              {pendingAction === "email" ? (
                <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <>
                  {mode === "forgot" ? "Send reset link" : mode === "signup" ? "Create account" : "Sign in"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </Button>
          </form>

          {mode === "signin" && (
            <p className="mt-5 text-center text-sm text-muted-foreground">
              New to OmniAgent?{" "}
              <Button type="button" variant="link" className="h-auto p-0" onClick={() => setFormMode("signup")}>
                Create an account
              </Button>
            </p>
          )}
          {mode === "signup" && (
            <p className="mt-5 text-center text-xs leading-5 text-muted-foreground">
              You’ll receive an email to confirm your address before your first sign-in.
            </p>
          )}
          {mode === "forgot" && (
            <p className="mt-5 text-center text-xs leading-5 text-muted-foreground">
              Remembered it?{" "}
              <Link to="/login" className="font-medium text-primary hover:underline" onClick={() => setFormMode("signin")}>
                Sign in instead
              </Link>
            </p>
          )}
        </>
      )}
    </AuthShell>
  );
};

export default Login;