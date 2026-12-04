import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { ChatChecker, SafetyTips } from "@/components/ChatChecker";
import { useSession } from "@/hooks/use-session";
import { supabase } from "@/integrations/supabase/client";
import type { Result } from "@/lib/analyze";

export const Route = createFileRoute("/check")({
  head: () => ({
    meta: [
      { title: "Check a chat — AI Companion Reality Check" },
      { name: "description", content: "Paste a chat with an AI chatbot and get a Green, Watch or Red rating with plain-language reasons." },
      { property: "og:title", content: "Check an AI chatbot chat" },
      { property: "og:description", content: "Spot guilt-tripping, secrecy and upsell pressure in seconds." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CheckPage,
});

function CheckPage() {
  const { session } = useSession();

  const save = async (text: string, r: Result) => {
    if (!session) return;
    const { error } = await supabase.from("chat_checks").insert({
      user_id: session.user.id, chat_text: text, rating: r.rating, flag_count: r.flags.length, self_harm: r.selfHarm,
    });
    if (error) toast.error("Couldn't save this check");
    else toast.success("Saved to My checks");
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Check a chat</h1>
      <p className="mt-3 text-muted-foreground">
        {session ? "Your checks are saved to your dashboard." : <>Try it free — no account needed. <Link to="/signup" className="font-semibold text-primary underline">Sign up</Link> to save your checks.</>}
      </p>
      <ChatChecker onResult={save} saveNote={session ? "Checks are saved privately to your account." : undefined} />
      <SafetyTips />
    </main>
  );
}
