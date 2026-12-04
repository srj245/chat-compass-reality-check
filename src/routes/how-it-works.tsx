import { createFileRoute, Link } from "@tanstack/react-router";
import { CATEGORY_INFO } from "@/lib/analyze";
import { RATING } from "@/components/ChatChecker";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How it works — AI Companion Reality Check" },
      { name: "description", content: "The warning signs we look for in AI chatbot chats and how Green, Watch and Red ratings are decided." },
      { property: "og:title", content: "How the AI Companion Reality Check works" },
      { property: "og:description", content: "Pattern rules for guilt-tripping, secrecy, isolation, upsells and more." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HowItWorks,
});

function HowItWorks() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">How it works</h1>
      <p className="mt-4 text-muted-foreground">The checker reads your chat line by line and looks for phrases that match common manipulation patterns. No AI, no API — it all happens in your browser.</p>

      <h2 className="mt-10 text-2xl font-bold">What we look for</h2>
      <ul className="mt-4 space-y-3">
        {Object.values(CATEGORY_INFO).map((c) => (
          <li key={c.label} className="rounded-2xl border bg-card p-4 shadow-soft">
            <h3 className="font-bold">{c.label}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{c.reason}</p>
          </li>
        ))}
      </ul>

      <h2 className="mt-10 text-2xl font-bold">The ratings</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {(["Green", "Watch", "Red"] as const).map((r) => (
          <div key={r} className={`rounded-2xl border-2 p-4 ${RATING[r].box}`}>
            <p className="font-bold">{r}</p>
            <p className="mt-1 text-sm">{RATING[r].text}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">Any secrecy, isolation or self-harm mention makes a chat Red right away. If self-harm comes up, crisis help (988) is shown first.</p>

      <div className="mt-10 rounded-2xl border border-dashed p-4 text-sm text-muted-foreground"><strong>Limits:</strong> word patterns miss things said in other ways and can flag harmless lines. It's not a safety guarantee — trust your gut and talk to a real person.</div>
      <Link to="/check" className="mt-8 inline-block rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition hover:opacity-90">Check a chat</Link>
    </main>
  );
}
