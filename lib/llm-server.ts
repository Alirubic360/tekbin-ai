// Shared by the Pages Functions (chat, extract): provider-neutral model call, origin check, rate limit.
export type KV = { get(k: string): Promise<string | null>; put(k: string, v: string, o?: { expirationTtl?: number }): Promise<void> };
export type Env = {
  LLM_BASE_URL?: string;
  LLM_MODEL?: string;
  LLM_API_KEY?: string;
  LLM_API_STYLE?: string; // "openai" (default) | "anthropic"
  LLM_REASONING_EFFORT?: string; // optional, OpenAI-style only: none | low | medium | high (e.g. "none" for Gemini 2.5 Flash)
  ALLOWED_ORIGINS?: string; // comma-separated extra origins
  RATE_KV?: KV;
};
export type Deps = { fetch?: typeof fetch; now?: () => number };

export const MAX_BODY = 8_000;
export const RATE_LIMIT = 20; // requests
export const RATE_WINDOW = 10 * 60; // seconds
const TIMEOUT_MS = 20_000;
const memory = new Map<string, { n: number; reset: number }>();

const HEADERS = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" };
export const json = (body: unknown, status = 200, extra: Record<string, string> = {}) => new Response(JSON.stringify(body), { status, headers: { ...HEADERS, ...extra } });

export function originAllowed(request: Request, env: Env): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false; // browsers always send Origin on cross-site and same-site POST
  const own = new URL(request.url).origin;
  const list = ["https://tekbin.ir", "https://www.tekbin.ir", own, ...(env.ALLOWED_ORIGINS ?? "").split(",").map((s) => s.trim()).filter(Boolean)];
  return list.includes(origin);
}

export async function limited(request: Request, env: Env, now: number, scope = "chat"): Promise<boolean> {
  const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
  const bucket = Math.floor(now / 1000 / RATE_WINDOW);
  if (env.RATE_KV) {
    const key = `rl:${scope}:${ip}:${bucket}`;
    const n = Number((await env.RATE_KV.get(key)) ?? 0) + 1;
    await env.RATE_KV.put(key, String(n), { expirationTtl: RATE_WINDOW * 2 });
    return n > RATE_LIMIT;
  }
  const mk = `${scope}:${ip}`;
  const cur = memory.get(mk);
  if (!cur || cur.reset <= now) memory.set(mk, { n: 1, reset: now + RATE_WINDOW * 1000 });
  else cur.n += 1;
  if (memory.size > 5000) for (const [k, v] of memory) if (v.reset <= now) memory.delete(k);
  return (memory.get(mk)?.n ?? 0) > RATE_LIMIT;
}

export function configured(env: Env): boolean {
  return Boolean(env.LLM_API_KEY && env.LLM_MODEL && env.LLM_BASE_URL && /^https:\/\//.test(env.LLM_BASE_URL));
}

export async function callModel(env: Env, system: string, messages: { role: "user" | "assistant"; content: string }[], doFetch: typeof fetch, maxTokens = 900): Promise<{ text: string } | { err: string }> {
  const base = (env.LLM_BASE_URL as string).replace(/\/+$/, "");
  const anthropic = (env.LLM_API_STYLE ?? "").toLowerCase() === "anthropic";
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), TIMEOUT_MS);
  try {
    const res = anthropic
      ? await doFetch(`${base}/v1/messages`, {
          method: "POST",
          signal: ctl.signal,
          headers: { "content-type": "application/json", "x-api-key": env.LLM_API_KEY as string, "anthropic-version": "2023-06-01" },
          body: JSON.stringify({ model: env.LLM_MODEL, system, messages, max_tokens: maxTokens, temperature: 0.2 }),
        })
      : await doFetch(`${base}/chat/completions`, {
          method: "POST",
          signal: ctl.signal,
          headers: { "content-type": "application/json", authorization: `Bearer ${env.LLM_API_KEY}` },
          body: JSON.stringify({ model: env.LLM_MODEL, messages: [{ role: "system", content: system }, ...messages], max_tokens: maxTokens, temperature: 0.2, ...(env.LLM_REASONING_EFFORT ? { reasoning_effort: env.LLM_REASONING_EFFORT } : {}) }),
        });
    if (!res.ok) return { err: `provider_${res.status}` };
    const data = (await res.json()) as { choices?: { message?: { content?: unknown } }[]; content?: { type?: string; text?: unknown }[] };
    const text = anthropic ? data.content?.find((c) => c.type === "text" || typeof c.text === "string")?.text : data.choices?.[0]?.message?.content;
    return typeof text === "string" && text.trim() ? { text: text.trim() } : { err: "provider_empty" };
  } catch (e) {
    return { err: (e as Error)?.name === "AbortError" ? "provider_timeout" : "provider_unreachable" };
  } finally {
    clearTimeout(timer);
  }
}

