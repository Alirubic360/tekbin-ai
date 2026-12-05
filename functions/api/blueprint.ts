// POST /api/blueprint: optional model step. Without LLM_* variables the browser uses keyword rules.
import { buildPrompt, parseModel } from "../../lib/blueprint.ts";
import { MAX_BODY, RATE_WINDOW, callModel, configured, json, limited, originAllowed, type Deps, type Env } from "../../lib/llm-server.ts";

export async function handleBlueprint(request: Request, env: Env, deps: Deps = {}): Promise<Response> {
  if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405, { allow: "POST" });
  if (!originAllowed(request, env)) return json({ error: "forbidden" }, 403);
  const raw = await request.text();
  if (raw.length > MAX_BODY) return json({ error: "too_large" }, 413);
  let text: unknown;
  try { text = (JSON.parse(raw) as { text?: unknown }).text; } catch { return json({ error: "bad_request" }, 400); }
  if (typeof text !== "string" || !text.trim() || text.length > 600) return json({ error: "bad_request" }, 400);
  if (await limited(request, env, (deps.now ?? Date.now)(), "blueprint")) return json({ error: "rate_limited" }, 429, { "retry-after": String(RATE_WINDOW) });
  if (!configured(env)) return json({ mode: "rules" });
  const out = await callModel(env, buildPrompt(), [{ role: "user", content: text }], deps.fetch ?? fetch, 600);
  if ("err" in out) return json({ mode: "rules" }, 200, { "x-assistant-llm": out.err });
  const detected = parseModel(out.text, text);
  return detected ? json({ mode: "llm", detected }, 200, { "x-assistant-llm": "ok" }) : json({ mode: "rules" }, 200, { "x-assistant-llm": "rejected" });
}

export const onRequest = (ctx: { request: Request; env: Env }) => handleBlueprint(ctx.request, ctx.env);
