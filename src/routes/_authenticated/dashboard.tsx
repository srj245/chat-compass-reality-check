import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { RATING } from "@/components/ChatChecker";
import { analyzeChat, CATEGORY_INFO, type Rating } from "@/lib/analyze";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "My checks — AI Companion Reality Check" },
      { name: "description", content: "Your saved AI chat checks." },
      { property: "og:title", content: "My checks" },
      { property: "og:description", content: "Your saved AI chat checks." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const qc = useQueryClient();
  const [openId, setOpenId] = useState<string | null>(null);
  const { data, isLoading, error } = useQuery({
    queryKey: ["chat_checks"],
    queryFn: async () => {
      const { data, error } = await supabase.from("chat_checks").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
  const del = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("chat_checks").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["chat_checks"] }),
  });

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight">My checks</h1>
          <p className="mt-2 text-muted-foreground">Only you can see these.</p>
        </div>
        <Link to="/check" className="rounded-full bg-primary px-5 py-2.5 font-semibold text-primary-foreground">New check</Link>
      </div>

      {isLoading && <p className="mt-8 text-muted-foreground">Loading…</p>}
      {error && <p className="mt-8 text-danger">Couldn't load your checks.</p>}
      {data && data.length === 0 && (
        <div className="mt-8 rounded-3xl border border-dashed p-10 text-center">
          <p className="font-semibold">No checks yet</p>
          <p className="mt-1 text-sm text-muted-foreground">Run a check and it'll show up here.</p>
        </div>
      )}
      <ul className="mt-8 space-y-3">
        {data?.map((c) => {
          const r = RATING[c.rating as Rating] ?? RATING.Watch;
          const open = openId === c.id;
          return (
            <li key={c.id} className="rounded-2xl border bg-card p-4 shadow-soft">
              <div className="flex items-start gap-3">
                <span className={`mt-1.5 h-3 w-3 shrink-0 rounded-full ${r.dot}`} />
                <div className="min-w-0 flex-1">
                  <p className="font-bold">{c.rating} · {c.flag_count} flagged {c.self_harm && <span className="ml-1 rounded-full bg-danger-soft px-2 py-0.5 text-xs text-danger">self-harm mentioned</span>}</p>
                  <p className="text-xs text-muted-foreground">{new Date(c.created_at).toLocaleString()}</p>
                  <p className="mt-2 truncate text-sm text-muted-foreground">{c.chat_text.split("\n")[0]}</p>
                </div>
              </div>
              <div className="mt-3 flex gap-2">
                <button onClick={() => setOpenId(open ? null : c.id)} className="rounded-full border px-3 py-1.5 text-sm font-semibold">{open ? "Hide" : "View"}</button>
                <button onClick={() => del.mutate(c.id)} className="rounded-full px-3 py-1.5 text-sm text-muted-foreground hover:text-danger">Delete</button>
              </div>
              {open && (
                <div className="mt-4 space-y-2 border-t pt-4">
                  {c.self_harm && <p className="rounded-xl bg-danger-soft p-3 text-sm font-semibold">Need to talk? Call or text <a href="tel:988" className="text-danger underline">988</a> anytime.</p>}
                  {analyzeChat(c.chat_text).flags.map((f) => (
                    <div key={f.index} className="text-sm">
                      <p className="border-l-4 border-watch pl-3">“{f.line}”</p>
                      <p className="mt-1 pl-4 text-xs text-muted-foreground">{f.categories.map((k) => CATEGORY_INFO[k].label).join(" · ")}</p>
                    </div>
                  ))}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </main>
  );
}
