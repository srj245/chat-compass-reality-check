import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useSession } from "@/hooks/use-session";

const linkCls = "rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition hover:text-foreground";
const active = { className: "rounded-full px-3 py-2 text-sm font-semibold text-foreground bg-secondary" };

export function Navbar() {
  const { session } = useSession();
  const [open, setOpen] = useState(false);
  const qc = useQueryClient();
  const navigate = useNavigate();

  const logout = async () => {
    await qc.cancelQueries(); qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/login", replace: true });
  };

  const links = (
    <>
      <Link to="/" className={linkCls} activeProps={active} activeOptions={{ exact: true }} onClick={() => setOpen(false)}>Home</Link>
      <Link to="/how-it-works" className={linkCls} activeProps={active} onClick={() => setOpen(false)}>How it works</Link>
      <Link to="/check" className={linkCls} activeProps={active} onClick={() => setOpen(false)}>Check a chat</Link>
      {session && <Link to="/dashboard" className={linkCls} activeProps={active} onClick={() => setOpen(false)}>My checks</Link>}
      {session ? (
        <button onClick={logout} className="rounded-full border px-4 py-2 text-sm font-semibold">Log out</button>
      ) : (
        <Link to="/login" onClick={() => setOpen(false)} className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Log in</Link>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-20 border-b bg-background/85 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link to="/" className="font-display text-lg font-extrabold">Reality<span className="text-primary">Check</span></Link>
        <div className="hidden items-center gap-1 md:flex">{links}</div>
        <button className="rounded-full border px-3 py-1.5 text-sm md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      </nav>
      {open && <div className="flex flex-col items-start gap-1 border-t px-4 pb-4 pt-2 md:hidden">{links}</div>}
    </header>
  );
}
