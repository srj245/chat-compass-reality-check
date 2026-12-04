import { createFileRoute } from "@tanstack/react-router";
import { AuthForm } from "@/components/AuthForm";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Sign up — AI Companion Reality Check" },
      { name: "description", content: "Sign up to save and review your AI chat checks." },
      { property: "og:title", content: "Sign up — AI Companion Reality Check" },
      { property: "og:description", content: "Sign up to save and review your AI chat checks." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <AuthForm mode="signup" />,
});
