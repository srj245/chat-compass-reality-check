import { createFileRoute } from "@tanstack/react-router";
import { AuthForm } from "@/components/AuthForm";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Log in — AI Companion Reality Check" },
      { name: "description", content: "Log in to save and review your AI chat checks." },
      { property: "og:title", content: "Log in — AI Companion Reality Check" },
      { property: "og:description", content: "Log in to save and review your AI chat checks." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <AuthForm mode="login" />,
});
