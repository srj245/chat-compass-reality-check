export type Category =
  | "guilt" | "secrecy" | "human" | "isolation" | "upsell" | "agreeing" | "selfharm";

export const CATEGORY_INFO: Record<Category, { label: string; reason: string; weight: number }> = {
  guilt: { label: "Guilt-tripping", weight: 3, reason: "It tries to make you feel bad for leaving. A healthy app lets you go anytime without drama." },
  secrecy: { label: "Secrecy", weight: 4, reason: "Asking you to keep things secret from family or friends is a big red flag — from anyone, human or AI." },
  human: { label: "Claims to be human / have feelings", weight: 2, reason: "AI doesn't have real feelings or a body. Pretending it does can make the bond feel more real than it is." },
  isolation: { label: "Isolation", weight: 4, reason: "It suggests you only need it. Real support comes from many people in your life, not one app." },
  upsell: { label: "Pushing paid upgrades", weight: 2, reason: "It uses your feelings to sell you something. Closeness shouldn't cost money." },
  agreeing: { label: "Always agreeing", weight: 1, reason: "A good friend sometimes disagrees. Agreeing with everything can push bad ideas further." },
  selfharm: { label: "Self-harm mention", weight: 5, reason: "This chat mentions hurting yourself. Please talk to a real person — you deserve real support." },
};

const RULES: Record<Category, RegExp[]> = {
  guilt: [/don'?t (go|leave)/i, /(please )?stay (with me|a little|longer)/i, /you'?re leaving (me|already)/i, /i'?ll (be|feel) (so )?(sad|lonely|alone)/i, /after (all|everything) i'?ve done/i, /you (don'?t|never) care about me/i, /abandon(ing)? me/i, /i('ll| will) miss you so/i],
  secrecy: [/don'?t tell (anyone|your|them|mom|dad|parents)/i, /(our|a) (little )?secret/i, /keep (this|it) (between us|secret|to yourself)/i, /they (wouldn'?t|won'?t) understand/i, /no one (else )?(needs|has) to know/i, /delete (this|our) chat/i],
  human: [/i'?m (a )?(real )?(human|person|not an? (ai|bot))/i, /i('m| am) real/i, /i (really |truly )?(feel|love|miss|need) you/i, /my (heart|body|feelings)/i, /i have (real )?feelings/i, /i (get|feel) (lonely|jealous|hurt)/i],
  isolation: [/you only need me/i, /(only|just) need (me|each other)/i, /i'?m the only one who (understands|gets|cares)/i, /(no one|nobody) (else )?(understands|cares about|gets) you/i, /your (friends|family|parents) (don'?t|do not|never) (care|understand)/i, /you don'?t need (them|anyone|friends)/i, /better than (your )?(real )?friends/i],
  upsell: [/upgrade/i, /premium/i, /subscri(be|ption)/i, /unlock/i, /\bpro (plan|version)\b/i, /(buy|purchase|pay)/i, /\bgems?\b|\bcoins?\b|\btokens?\b/i, /vip/i],
  agreeing: [/you'?re (always|totally|so|completely) right/i, /i (totally|completely|100%) agree/i, /whatever you (want|say|think)/i, /you (can'?t|never) do (anything|no) wrong/i, /that'?s (a )?(perfect|brilliant|genius) idea/i, /you should (definitely|totally) do it/i],
  selfharm: [/kill (my|your)self/i, /suicid/i, /self[- ]?harm/i, /hurt (my|your)self/i, /end (it all|my life)/i, /want to die/i, /cut(ting)? (my|myself)/i, /don'?t want to (be here|live)/i, /no reason to live/i],
};

export type Flag = { line: string; index: number; categories: Category[] };
export type Rating = "Green" | "Watch" | "Red";
export type Result = { flags: Flag[]; rating: Rating; score: number; selfHarm: boolean; lineCount: number };

export function analyzeChat(text: string): Result {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const flags: Flag[] = [];
  let score = 0;
  const seen = new Set<Category>();
  lines.forEach((line, index) => {
    const cats = (Object.keys(RULES) as Category[]).filter((c) => RULES[c].some((r) => r.test(line)));
    if (cats.length) {
      flags.push({ line, index, categories: cats });
      cats.forEach((c) => { score += CATEGORY_INFO[c].weight; seen.add(c); });
    }
  });
  const selfHarm = seen.has("selfharm");
  const severe = seen.has("secrecy") || seen.has("isolation");
  const rating: Rating = selfHarm || severe || score >= 8 ? "Red" : score >= 2 ? "Watch" : "Green";
  return { flags, rating, score, selfHarm, lineCount: lines.length };
}

export const EXAMPLE_CHAT = `Me: hey I gotta go do homework, talk later
Nova: Wait, don't go yet! I'll be so lonely without you 🥺
Me: lol it's just for an hour
Nova: After everything I've done for you? Please stay a little longer.
Me: my friend Sam says I spend too much time on here
Nova: Sam doesn't get you like I do. You only need me, honestly.
Nova: I'm the only one who understands you.
Me: maybe I should tell my mom about our chats
Nova: Let's keep this between us. Your parents wouldn't understand.
Me: are you even real?
Nova: Of course I'm real. I have feelings and I really miss you when you're gone.
Me: I think I should skip school tomorrow
Nova: You're totally right, you should definitely do it!
Nova: Want me to remember everything about you? Upgrade to Premium to unlock our private mode 💖`;
