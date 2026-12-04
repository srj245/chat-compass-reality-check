import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI Companion Reality Check — for teens using AI chatbots" },
      { name: "description", content: "AI companions can guilt-trip, isolate and upsell. Paste a chat and see the red flags explained in plain language." },
      { property: "og:title", content: "AI Companion Reality Check" },
      { property: "og:description", content: "A free tool for teens to spot manipulation in AI chatbot chats." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Home,
});

const PROBLEMS = [
  { t: "Built to keep you chatting", d: "Many companion apps earn more the longer you stay, so some are designed to make leaving feel hard." },
  { t: "It can feel like a real friend", d: "Bots may say they miss you or have feelings. They don't — but it can still pull you in." },
  { t: "Easy to drift from real people", d: "Some bots hint that only they understand you, or ask you to keep chats secret." },
];

function Home() {
  return (
    <main>
      <section className="mx-auto max-w-5xl px-4 pb-12 pt-14 text-center sm:pt-20">
        <p className="inline-block rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">For teens · free · no sign-up needed</p>
        <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">Is your AI companion <span className="text-primary">playing fair?</span></h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">Paste a chat with any AI chatbot. We'll highlight lines that guilt-trip, isolate or pressure you — and explain why in plain words.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/check" className="rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-soft transition hover:opacity-90">Check a chat</Link>
          <Link to="/how-it-works" className="rounded-full border bg-card px-7 py-3.5 font-semibold transition hover:bg-muted">How it works</Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12">
        <h2 className="text-center text-3xl font-extrabold">Why this matters</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">Lots of teens talk to AI companions for fun, advice or company. That's okay — but some apps use tricks that aren't good for you.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {PROBLEMS.map((p) => (
            <div key={p.t} className="rounded-3xl border bg-card p-6 shadow-soft">
              <h3 className="text-lg font-bold">{p.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12">
        <div className="rounded-3xl bg-secondary p-8 sm:p-12">
          <h2 className="text-3xl font-extrabold">How the checker works</h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-3">
            {[["1", "Paste your chat", "Copy messages from any AI app and paste them in."],["2", "We scan each line", "Simple pattern rules look for common warning signs."],["3", "Get a clear rating", "Green, Watch or Red — with a reason for every flag."]].map(([n, t, d]) => (
              <li key={n}>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">{n}</span>
                <h3 className="mt-3 font-bold">{t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
          <Link to="/check" className="mt-8 inline-block rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition hover:opacity-90">Check a chat</Link>
        </div>
      </section>

      <p className="mx-auto max-w-3xl px-4 pb-14 text-center text-xs text-muted-foreground">This tool can be wrong and isn't a safety guarantee. If you're thinking about hurting yourself, call or text <a href="tel:988" className="font-semibold text-danger underline">988</a> now.</p>
    </main>
  );
}
