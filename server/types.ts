// Secret bindings set via `wrangler pages secret put` (remote) or `.dev.vars` (local).
// All AI provider keys are optional: with zero keys configured, Tier-5 Guided Fallback runs cleanly.
export interface SecretBindings {
  SESSION_PEPPER?: string;
  TURNSTILE_SECRET?: string;
  CEREBRAS_API_KEY?: string;
  GEMINI_API_KEY?: string;
  GROQ_API_KEY?: string;
  OPENROUTER_API_KEY?: string;
}

// Extends Wrangler-generated `Env` (DB, AI?, vars) without duplicating binding declarations.
export type AppBindings = Env & SecretBindings & { AI?: Ai };

export interface AuthUser {
  id: string;
  username: string | null;
  handle: string;
  email_optional: string | null;
  lang_ui: "id" | "en";
  current_jlpt: "N5" | "N4" | "N3" | "N2" | "N1";
  created_at: number;
  updated_at: number;
}

export interface AppVariables {
  requestId: string;
  user: AuthUser;
  body: unknown;
  sessionTokenHash?: string;
}

export type AppEnv = {
  Bindings: AppBindings;
  Variables: AppVariables;
};
