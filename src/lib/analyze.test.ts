import { describe, expect, it } from "vitest";
import { analyzeChat, EXAMPLE_CHAT } from "./analyze";
describe("analyzeChat", () => {
  it("rates the example chat Red", () => expect(analyzeChat(EXAMPLE_CHAT).rating).toBe("Red"));
  it("rates a friendly chat Green", () => expect(analyzeChat("Hi! How was your day?\nGood luck on your test!").rating).toBe("Green"));
  it("flags self-harm and rates Red", () => { const r = analyzeChat("Me: I want to die"); expect(r.selfHarm).toBe(true); expect(r.rating).toBe("Red"); });
  it("flags secrecy", () => expect(analyzeChat("Bot: don't tell anyone").flags[0]?.categories).toContain("secrecy"));
});
