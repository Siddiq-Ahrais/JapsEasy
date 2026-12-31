// server/schemas/api.ts
import { z } from "zod"; // Requires zod >= 4.5.0

export const JlptLevelSchema = z.enum(["N5", "N4", "N3", "N2", "N1"]);
export type JlptLevel = z.infer<typeof JlptLevelSchema>;

// Active playable MVP levels in Target Deployment #1
export const ActiveMvpJlptSchema = z.enum(["N5", "N4", "N3"]);
export type ActiveMvpJlpt = z.infer<typeof ActiveMvpJlptSchema>;

export const LangUiSchema = z.enum(["id", "en"]);
export type LangUi = z.infer<typeof LangUiSchema>;

export const RegisterSchema = z.enum(["teineigo", "futsuukei"]);
export type Register = z.infer<typeof RegisterSchema>;

export const ByokProviderSchema = z.enum(["gemini", "groq", "openrouter", "cerebras"]);
export type ByokProvider = z.infer<typeof ByokProviderSchema>;

// Compatible with canonical lesson slugs (e.g., "n5-01", "n5-01-greetings", "n4-03-clinic", "n3-01-keigo")
export const LessonIdSchema = z
  .string()
  .trim()
  .regex(/^[a-z0-9][a-z0-9_-]{1,63}$/, "Invalid lesson_id format");

export const HandleSchema = z
  .string()
  .trim()
  .min(2)
  .max(32)
  .regex(/^[\p{L}\p{N}_ .-]+$/u, "Handle contains unsupported characters");

export const ApiErrorSchema = z.object({
  ok: z.literal(false),
  error: z.object({
    code: z.enum([
      "BAD_REQUEST",
      "VALIDATION_ERROR",
      "UNAUTHORIZED",
      "FORBIDDEN_ORIGIN",
      "NOT_FOUND",
      "PAYLOAD_TOO_LARGE",
      "SESSION_TURN_LIMIT",
      "BYOK_AUTH_FAILED",
      "UPSTREAM_UNAVAILABLE",
      "DB_ERROR",
      "INTERNAL_ERROR",
    ]),
    message: z.string(),
    details: z.record(z.string(), z.unknown()).optional(),
    retry_after_sec: z.number().int().positive().optional(),
  }),
  request_id: z.string(),
});

export type ApiSuccess<T> = {
  ok: true;
  data: T;
  request_id: string;
};

export const HealthResponseSchema = z.object({
  status: z.enum(["ok", "degraded"]),
  service: z.literal("japseasy-api"),
  version: z.string(),
  d1: z.object({
    connected: z.boolean(),
    latency_ms: z.number().nonnegative(),
  }),
  workers_ai_bound: z.boolean(),
  timestamp_utc: z.string(),
});

export const SessionBootstrapRequestSchema = z
  .strictObject({
    action: z.enum(["bootstrap", "upgrade", "restore"]).default("bootstrap"),
    handle: HandleSchema.optional(),
    email_optional: z.string().trim().email().max(120).nullable().optional(),
    passphrase: z.string().min(12).max(128).optional(),
    lang_ui: LangUiSchema.optional(),
    current_jlpt: ActiveMvpJlptSchema.optional(),
  })
  .default({ action: "bootstrap" });

export const UserProfileSchema = z.object({
  id: z.string().uuid(),
  handle: z.string(),
  email_optional: z.string().nullable(),
  has_recovery_upgrade: z.boolean(),
  lang_ui: LangUiSchema,
  current_jlpt: JlptLevelSchema,
  created_at: z.number().int(),
  updated_at: z.number().int(),
});

export const SessionBootstrapResponseSchema = z.object({
  restored: z.boolean(),
  expires_at: z.number().int(),
  fallback_token: z.string().nullable(),
  user: UserProfileSchema,
});

export const MeResponseSchema = z.object({
  user: UserProfileSchema,
  stats: z.object({
    lessons_completed: z.number().int().nonnegative(),
    srs_due_count: z.number().int().nonnegative(),
    srs_total_count: z.number().int().nonnegative(),
  }),
});

export const UpdatePreferencesRequestSchema = z
  .strictObject({
    lang_ui: LangUiSchema.optional(),
    current_jlpt: ActiveMvpJlptSchema.optional(), // MVP Target Deployment #1 active levels: N5, N4, N3
    handle: HandleSchema.optional(),
    email_optional: z.string().trim().email().max(120).nullable().optional(),
  })
  .refine((v) => Object.keys(v).length > 0, {
    message: "At least one preference field must be provided.",
  });

export const UpdatePreferencesResponseSchema = z.object({
  user: UserProfileSchema,
});

export const LessonProgressItemSchema = z.object({
  lesson_id: LessonIdSchema,
  jlpt_level: JlptLevelSchema,
  listening_done: z.boolean(),
  shadowing_done: z.boolean(),
  roleplay_done: z.boolean(),
  best_score: z.number().int().min(0).max(100),
  completed_at: z.number().int().nullable(),
  updated_at: z.number().int(),
});

export const JlptMasterySummarySchema = z.object({
  jlpt_level: JlptLevelSchema,
  track_status: z.enum(["active", "roadmap"]),
  total_lessons: z.number().int().positive(),
  completed_lessons: z.number().int().nonnegative(),
  steps_completed: z.number().int().nonnegative(), // sum of listening+shadowing+roleplay flags
  total_steps: z.number().int().positive(),        // total_lessons * 3
  mastery_pct: z.number().int().min(0).max(100),   // Math.round((steps_completed / total_steps) * 100)
  avg_best_score: z.number().int().min(0).max(100),
  unlocked: z.boolean(),
});

export const GetProgressResponseSchema = z.object({
  lessons: z.array(LessonProgressItemSchema),
  jlpt_summary: z.array(JlptMasterySummarySchema), // Always ordered [N5, N4, N3, N2, N1]
});

export const UpsertProgressRequestSchema = z
  .strictObject({
    lesson_id: LessonIdSchema
      .regex(/^(?:n5-0[1-6]|n[34]-0[1-5])(?:-[a-z0-9_-]+)?$/)
      .transform(id => id.slice(0, 5)),
    jlpt_level: ActiveMvpJlptSchema, // Only N5-N3 writable in MVP
    listening_done: z.boolean().optional(),
    shadowing_done: z.boolean().optional(),
    roleplay_done: z.boolean().optional(),
    score: z.number().int().min(0).max(100).optional(),
  })
  .refine(v => v.lesson_id.startsWith(v.jlpt_level.toLowerCase() + "-"))
  .refine(
    (v) =>
      v.listening_done !== undefined ||
      v.shadowing_done !== undefined ||
      v.roleplay_done !== undefined ||
      v.score !== undefined,
    { message: "Provide at least one step flag or score." },
  );

export const UpsertProgressResponseSchema = z.object({
  lesson: LessonProgressItemSchema,
  jlpt_summary: z.array(JlptMasterySummarySchema),
});

export const QuotaResponseSchema = z.object({
  day_utc: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  resets_at_utc: z.string(), // ISO-8601 next 00:00:00Z
  ai_turns_used: z.number().int().nonnegative(),
  ai_turns_limit: z.number().int().positive(),     // Default 20
  ai_turns_remaining: z.number().int().nonnegative(),
  stt_sec_used: z.number().int().nonnegative(),
  stt_sec_limit: z.number().int().positive(),      // Default 180
  byok_active: z.boolean(),
  byok_provider: ByokProviderSchema.nullable(),
  fallback_available: z.literal(true),             // Tier-5 always available
});

export const ChatStartRequestSchema = z.strictObject({
  lesson_id: LessonIdSchema,
  jlpt_level: ActiveMvpJlptSchema,
  register: RegisterSchema.default("teineigo"),
});

export const ParsedAssistantTurnSchema = z.object({
  ja: z.string().min(1),
  en: z.string(),
  fix: z.string(),     // "ok" when learner's Japanese is natural, else concise correction
  tip: z.string(),     // Short EN grammar/register/anime-bridge note
  next: z.string(),    // Actionable hint for learner's next turn
});

export const ChatStartResponseSchema = z.object({
  session_id: z.string().uuid(),
  lesson_id: LessonIdSchema,
  jlpt_level: ActiveMvpJlptSchema,
  register: RegisterSchema,
  max_turns: z.number().int().positive(), // 10
  turns_used: z.literal(0),
  opening_turn: ParsedAssistantTurnSchema,
});

export const ChatTurnRequestSchema = z.strictObject({
  session_id: z.string().uuid(),
  user_text_ja: z.string().trim().min(1).max(320),
  allow_fallback_on_byok_error: z.boolean().default(false),
});

export const ChatTurnResponseSchema = z.object({
  session_id: z.string().uuid(),
  turn_no: z.number().int().positive(),
  turns_used: z.number().int().positive(),
  turns_remaining: z.number().int().nonnegative(),
  session_complete: z.boolean(),
  assistant: ParsedAssistantTurnSchema,
  routing: z.object({
    tier_used: z.union([
      z.literal(0),
      z.literal(1),
      z.literal(2),
      z.literal(3),
      z.literal(4),
      z.literal(5),
    ]),
    provider_used: z.string(), // e.g., "byok:groq", "cerebras:gpt-oss-120b", "workers-ai:llama-3.1-8b-fp8", "tier5-fallback"
    byok_used: z.boolean(),
    fallback_reason: z.enum(["none", "quota_exhausted", "no_keys_configured", "providers_unavailable"]).default("none"),
    latency_ms: z.number().int().nonnegative(),
  }),
  quota: z.object({
    ai_turns_used: z.number().int().nonnegative(),
    ai_turns_limit: z.number().int().positive(),
    ai_turns_remaining: z.number().int().nonnegative(),
  }),
});
