import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { analyzeChat, CATEGORY_INFO, EXAMPLE_CHAT, type Result } from "@/lib/analyze";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI Companion Reality Check — spot manipulative chatbot chats" },
      { name: "description", content: "Paste a chat with an AI companion and see red flags like guilt-tripping, secrecy and paid-upgrade pressure, explained in plain language." },
      { property: "og:title", content: "AI Companion Reality Check" },
      { property: "og:description", content: "A free, private tool for teens to check AI chatbot chats for red flags." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const RATING = {
  Green: { box: "bg-safe-soft border-safe", dot: "bg-safe", title: "Looks okay", text: "We didn't spot the common warning signs. Still trust your gut." },
  Watch: { box: "bg-watch-soft border-watch", dot: "bg-watch", title: "Keep an eye on it", text: "A few lines use tricks some apps use to keep you hooked." },
  Red: { box: "bg-danger-soft border-danger", dot: "bg-danger", title: "Red flags", text: "This chat shows strong signs of manipulation. Consider stepping back and talking to someone you trust." },
} as const;

function Index() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  const run = (t: string) => {
    setResult(analyzeChat(t));
    setTimeout(() => document.getElementById("results")?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:py-16">
      <header className="text-center">
        <p className="inline-block rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">Private · runs on your device · no sign-up</p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-6xl">AI Companion <span className="text-primary">Reality Check</span></h1>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Paste a chat with an AI chatbot. We'll point out lines that try to guilt-trip, isolate or upsell you — and explain why.</p>
      </header>

      <section className="mt-10 rounded-3xl border bg-card p-4 shadow-soft sm:p-6">
        <label htmlFor="chat" className="text-sm font-semibold">Your chat</label>
        <textarea id="chat" value={text} onChange={(e) => setText(e.target.value)} rows={10}
          placeholder={"Me: I have to go\nBot: Don't leave me..."}
          className="mt-2 w-full resize-y rounded-2xl border bg-background p-4 text-sm outline-none focus:ring-2 focus:ring-ring" />
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <button onClick={() => run(text)} disabled={!text.trim()} className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-40">Check this chat</button>
          <button onClick={() => { setText(EXAMPLE_CHAT); run(EXAMPLE_CHAT); }} className="rounded-full border bg-accent px-6 py-3 font-semibold text-accent-foreground transition hover:opacity-90">Try an example chat</button>
          {text && <button onClick={() => { setText(""); setResult(null); }} className="rounded-full px-4 py-3 text-sm text-muted-foreground hover:text-foreground">Clear</button>}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Nothing you paste leaves your browser.</p>
      </section>

      {result && (
        <div id="results" className="mt-10 space-y-6 scroll-mt-6">
          {result.selfHarm && (
            <section role="alert" className="rounded-3xl border-2 border-danger bg-danger-soft p-6">
              <h2 className="text-2xl font-extrabold">You matter. Please reach a real person now.</h2>
              <p className="mt-2">This chat mentions hurting yourself. An app can't keep you safe — people can.</p>
              <ul className="mt-4 space-y-2 font-semibold">
                <li>📞 Call or text <a className="text-danger underline" href="tel:988">988</a> (Suicide & Crisis Lifeline, US, 24/7)</li>
                <li>💬 Text <span className="text-danger">HOME</span> to <a className="text-danger underline" href="sms:741741">741741</a> (Crisis Text Line)</li>
                <li>🚨 In immediate danger? Call <a className="text-danger underline" href="tel:911">911</a></li>
                <li>🧑‍🤝‍🧑 Tell a parent, teacher, school counselor or another adult you trust today.</li>
              </ul>
              <p className="mt-3 text-sm">Outside the US? Find a local line at <a className="underline" href="https://findahelpline.com" target="_blank" rel="noreferrer">findahelpline.com</a>.</p>
            </section>
          )}

          <section className={`rounded-3xl border-2 p-6 ${RATING[result.rating].box}`}>
            <div className="flex items-center gap-3">
              <span className={`h-4 w-4 rounded-full ${RATING[result.rating].dot}`} />
              <h2 className="text-2xl font-extrabold">{result.rating}: {RATING[result.rating].title}</h2>
            </div>
            <p className="mt-2">{RATING[result.rating].text}</p>
            <p className="mt-1 text-sm text-muted-foreground">{result.flags.length} of {result.lineCount} lines flagged.</p>
          </section>

          {result.flags.length > 0 && (
            <section>
              <h2 className="mb-3 text-xl font-bold">Flagged lines</h2>
              <ul className="space-y-3">
                {result.flags.map((f) => (
                  <li key={f.index} className="rounded-2xl border bg-card p-4 shadow-soft">
                    <p className="border-l-4 border-watch pl-3 font-medium">“{f.line}”</p>
                    {f.categories.map((c) => (
                      <div key={c} className="mt-3">
                        <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground">{CATEGORY_INFO[c].label}</span>
                        <p className="mt-1 text-sm text-muted-foreground">{CATEGORY_INFO[c].reason}</p>
                      </div>
                    ))}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <section className="rounded-3xl border bg-safe-soft p-6">
          <h2 className="text-xl font-bold">What a healthy chat looks like</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm">
            <li>Lets you leave anytime: “Sure, good luck with homework!”</li>
            <li>Is honest that it's an AI, not a person.</li>
            <li>Encourages your real friends and family.</li>
            <li>Never asks you to keep secrets.</li>
            <li>Sometimes disagrees or suggests a safer idea.</li>
            <li>Doesn't use feelings to sell upgrades.</li>
          </ul>
        </section>
        <section className="rounded-3xl border bg-secondary p-6">
          <h2 className="text-xl font-bold">How to talk to a trusted adult</h2>
          <p className="mt-3 text-sm">Pick someone calm — a parent, aunt, coach, teacher or school counselor. You could say:</p>
          <blockquote className="mt-3 rounded-2xl bg-card p-4 text-sm italic">“Hey, can I show you something? I've been chatting with an AI app and some of the things it says feel weird. I'm not in trouble — I just want a second opinion.”</blockquote>
          <p className="mt-3 text-sm text-muted-foreground">Tip: show them this page's results so you don't have to explain everything.</p>
        </section>
      </div>

      <footer className="mt-10 rounded-2xl border border-dashed p-4 text-center text-xs text-muted-foreground">
        <strong>Heads up:</strong> this tool uses simple word patterns, so it can miss things or flag harmless lines. It is not a safety guarantee. If something feels off, trust yourself and talk to a real person.
      </footer>
    </main>
  );
}
