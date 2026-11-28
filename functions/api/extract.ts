// Cloudflare Pages Function: POST /api/extract
// Asks the configured language model to propose budget / buy-or-rent / area for the real-estate agent demo.
// The reply contains only fields whose supporting quote verified against the lead's message (see parseModelSlots).
// Without a configured model, on provider errors, or on unusable output it returns { mode: "rules" } and the
// browser's rule-based parser is used instead.
import { MAX_MESSAGE, extractSystemPrompt, extractUserPrompt, parseModelSlots } from "../../lib/agent-demo.ts";
import { RATE_WINDOW, callModel, configured, json, limited, originAllowed, type Deps, type Env } from "../../lib/llm-server.ts";

export async function handleExtract(request: Request, env: Env, deps: Deps = {}): Promise<Response> {
  const doFetch = deps.fetch ?? fetch;
  const now = (deps.now ?? Date.now)();
  if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405, { allow: "POST" });
  if (!originAllowed(request, env)) return json({ error: "forbidden" }, 403);
  if (!(request.headers.get("content-type") ?? "").includes("application/json")) return json({ error: "bad_request" }, 400);
  const raw = await request.text();
  if (raw.length > 4_000) return json({ error: "too_large" }, 413);
  let message: unknown;
  try { message = (JSON.parse(raw) as { message?: unknown }).message; } catch { return json({ error: "bad_request" }, 400); }
  if (typeof message !== "string" || !message.trim() || message.length > MAX_MESSAGE) return json({ error: "bad_request" }, 400);
  if (await limited(request, env, now, "extract")) return json({ error: "rate_limited" }, 429, { "retry-after": String(RATE_WINDOW) });

  const rules = (why: string) => json({ mode: "rules" }, 200, { "x-assistant-llm": why });
  if (!configured(env)) return rules("not_configured");
  const out = await callModel(env, extractSystemPrompt(), [{ role: "user", content: extractUserPrompt(message.trim()) }], doFetch, 300);
  if ("err" in out) return rules(out.err);
  const slots = parseModelSlots(out.text, message);
  if (!slots) return rules("rejected:unparseable");
  return json({ mode: "model", slots }, 200, { "x-assistant-llm": "ok" });
}

export const onRequest = (ctx: { request: Request; env: Env }) => handleExtract(ctx.request, ctx.env);
