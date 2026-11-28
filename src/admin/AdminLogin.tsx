import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { Loader2, Lock } from "lucide-react";
import AdminShell from "./AdminShell";
import { signIn, useAdminSession } from "./useAdminSession";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { school } from "@/data/site";

const AdminLogin = () => {
  const session = useAdminSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (session.status === "signed-in" || session.status === "local") {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await signIn(email.trim(), password);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <AdminShell>
      <div className="flex min-h-screen items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-6 flex flex-col items-center text-center">
            <img src="/logo.jpeg" alt="" className="h-14 w-14 rounded-full object-cover ring-1 ring-border" />
            <h1 className="mt-4 text-2xl font-semibold">Admin sign in</h1>
            <p className="mt-1 text-sm text-muted-foreground">{school.name}</p>
          </div>

          {session.status === "unconfigured" ? (
            <div className="rounded-lg border border-border bg-white p-6 text-sm text-muted-foreground">
              The admin panel is not connected to a database yet. Add
              <code className="mx-1 rounded bg-muted px-1">VITE_SUPABASE_URL</code> and
              <code className="mx-1 rounded bg-muted px-1">VITE_SUPABASE_ANON_KEY</code>
              to the environment and redeploy.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 rounded-lg border border-border bg-white p-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="username"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              {error && (
                <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  {error}
                </p>
              )}
              <Button type="submit" className="h-11 w-full gap-2" disabled={busy || session.status === "loading"}>
                {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Lock className="h-4 w-4" aria-hidden />}
                Sign in
              </Button>
            </form>
          )}

          <p className="mt-6 text-center text-sm">
            <Link to="/" className="text-muted-foreground hover:text-primary">
              ← Back to website
            </Link>
          </p>
        </div>
      </div>
    </AdminShell>
  );
};

export default AdminLogin;
