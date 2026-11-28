// Cloudflare Pages Function: POST /api/chat
// Provider-neutral: works with any OpenAI-compatible /chat/completions endpoint or the Anthropic Messages API.
// Secrets live only in Cloudflare (Settings > Variables and Secrets). Without them the endpoint answers
// from the knowledge base, so it is safe to deploy before a key exists.
import {
  buildSystemPrompt, detectLang, kbReply, retrieveFor, retryNote, sanitizeMessages, sourcesFor, followUpsFor, validateReply,
  type Msg, type Reply,
} from "../../lib/assistant.ts";
import { MAX_BODY, RATE_WINDOW, callModel, configured, json, limited, originAllowed, type Deps, type Env } from "../../lib/llm-server.ts";

export type { Env };

export async function handleChat(request: Request, env: Env, deps: Deps = {}): Promise<Response> {
  const doFetch = deps.fetch ?? fetch;
  const now = (deps.now ?? Date.now)();
  if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405, { allow: "POST" });
  if (!originAllowed(request, env)) return json({ error: "forbidden" }, 403);
  if (!(request.headers.get("content-type") ?? "").includes("application/json")) return json({ error: "bad_request" }, 400);
  const raw = await request.text();
  if (raw.length > MAX_BODY) return json({ error: "too_large" }, 413);
  let body: unknown;
  try { body = JSON.parse(raw); } catch { return json({ error: "bad_request" }, 400); }
  const messages = sanitizeMessages((body as { messages?: unknown })?.messages);
  if (!messages) return json({ error: "bad_request" }, 400);
  if (await limited(request, env, now)) return json({ error: "rate_limited" }, 429, { "retry-after": String(RATE_WINDOW) });

  const lang = detectLang(messages[messages.length - 1].content);
  const hits = retrieveFor(messages, lang);
  const fallback = (why: string) => json(kbReply(messages, lang), 200, { "x-assistant-llm": why });
  if (!configured(env)) return fallback("not_configured");

  const system = buildSystemPrompt(lang, hits);
  let convo: Msg[] = messages;
  let why = "rejected";
  for (let attempt = 0; attempt < 2; attempt++) {
    const out = await callModel(env, system, convo, doFetch);
    if ("err" in out) { why = out.err; break; } // provider error or timeout: do not retry, answer from the docs
    const check = validateReply(out.text, lang, hits, messages);
    if (check.ok) {
      const reply: Reply = { text: out.text, sources: sourcesFor(hits, lang), followUps: followUpsFor(hits, lang), mode: "llm", lang };
      return json(reply, 200, { "x-assistant-llm": "ok" });
    }
    why = `rejected:${check.reasons.map((r) => r.split(":")[0]).join("+")}`;
    convo = [...messages, { role: "assistant", content: out.text.slice(0, 1200) }, { role: "user", content: retryNote(check.reasons, lang) }];
  }
  return fallback(why);
}

export const onRequest = (ctx: { request: Request; env: Env }) => handleChat(ctx.request, ctx.env);
