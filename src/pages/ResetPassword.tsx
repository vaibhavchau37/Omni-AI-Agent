import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { AuthShell } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";

type RecoveryStatus = "checking" | "ready" | "invalid";

const ResetPassword = () => {
  const [status, setStatus] = useState<RecoveryStatus>("checking");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "error" | "success"; text: string } | null>(null);

  useEffect(() => {
    let active = true;
    const recoveryLink = new URLSearchParams(window.location.hash.replace(/^#/, "")).get("type") === "recovery";

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (active && event === "PASSWORD_RECOVERY" && session?.user) setStatus("ready");
    });

    if (!recoveryLink) {
      setStatus("invalid");
    } else {
      void supabase.auth.getUser().then(({ data: { user }, error }) => {
        if (active) setStatus(!error && user ? "ready" : "invalid");
      });
    }

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);
    if (password !== confirmPassword) {
      setMessage({ type: "error", text: "The passwords do not match." });
      return;
    }

    setIsSaving(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setPassword("");
      setConfirmPassword("");
      setMessage({ type: "success", text: "Your password has been updated." });
    } catch (error) {
      setMessage({
        type: "error",
        text: error instanceof Error ? error.message : "We couldn’t update your password. Please try again.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <AuthShell
      title="Choose a new password"
      description="Set a new password to get back into your OmniAgent workspace."
    >
      {status === "checking" ? (
        <div className="flex min-h-56 flex-col items-center justify-center gap-3 text-sm text-muted-foreground" role="status">
          <LoaderCircle className="h-5 w-5 animate-spin text-primary" aria-hidden="true" />
          Checking your reset link…
        </div>
      ) : status === "invalid" ? (
        <div className="space-y-4">
          <p className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-sm text-destructive" role="alert">
            This reset link is invalid or has expired. Request a new one to continue.
          </p>
          <Button asChild className="h-12 w-full">
            <Link to="/login">Return to sign in <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="new-password">New password</Label>
            <Input
              id="new-password"
              name="new-password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="h-12"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirm-password">Confirm new password</Label>
            <Input
              id="confirm-password"
              name="confirm-password"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              className="h-12"
              required
            />
          </div>
          {message && (
            <p
              className={message.type === "error"
                ? "rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-sm text-destructive"
                : "rounded-md border border-success/30 bg-success/10 px-3 py-2.5 text-sm text-success"}
              role={message.type === "error" ? "alert" : "status"}
            >
              {message.text}
            </p>
          )}
          <Button type="submit" className="h-12 w-full" disabled={isSaving}>
            {isSaving ? <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> : "Update password"}
          </Button>
        </form>
      )}
    </AuthShell>
  );
};

export default ResetPassword;