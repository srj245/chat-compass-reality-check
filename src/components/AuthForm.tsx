import { Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const submit = async (e: FormEvent) => {
    e.preventDefault(); setError(""); setInfo(""); setBusy(true);
    if (mode === "signup") {
      const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/dashboard` } });
      if (error) setError(error.message);
      else if (data.session) navigate({ to: "/dashboard" });
      else setInfo("Check your email to confirm your account, then log in.");
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setError(error.message); else navigate({ to: "/dashboard" });
    }
    setBusy(false);
  };

  const input = "mt-1 w-full rounded-xl border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring";
  return (
    <main className="mx-auto max-w-md px-4 py-14">
      <div className="rounded-3xl border bg-card p-6 shadow-soft sm:p-8">
        <h1 className="text-3xl font-extrabold">{mode === "login" ? "Welcome back" : "Create an account"}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{mode === "login" ? "Log in to see your saved checks." : "Save your chat checks in one private place."}</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block text-sm font-semibold">Email<input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} /></label>
          <label className="block text-sm font-semibold">Password<input type="password" required minLength={6} autoComplete={mode === "login" ? "current-password" : "new-password"} value={password} onChange={(e) => setPassword(e.target.value)} className={input} /></label>
          {error && <p role="alert" className="rounded-xl bg-danger-soft p-3 text-sm text-danger">{error}</p>}
          {info && <p className="rounded-xl bg-safe-soft p-3 text-sm">{info}</p>}
          <button disabled={busy} className="w-full rounded-full bg-primary py-3 font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-50">{busy ? "Please wait…" : mode === "login" ? "Log in" : "Sign up"}</button>
        </form>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          {mode === "login" ? <>New here? <Link to="/signup" className="font-semibold text-primary underline">Sign up</Link></> : <>Already have an account? <Link to="/login" className="font-semibold text-primary underline">Log in</Link></>}
        </p>
      </div>
      <p className="mt-4 text-center text-xs text-muted-foreground">You can always <Link to="/check" className="underline">try the checker</Link> without an account.</p>
    </main>
  );
}
