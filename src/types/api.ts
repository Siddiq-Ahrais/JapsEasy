import type { z } from 'zod'
import type * as Schema from '../../server/schemas/api'

export type { ApiSuccess, JlptLevel, ActiveMvpJlpt, ByokProvider, LangUi, Register } from '../../server/schemas/api'
export type ApiError = z.infer<typeof Schema.ApiErrorSchema>
export type HealthResponse = z.infer<typeof Schema.HealthResponseSchema>
export type SessionBootstrapRequest = z.input<typeof Schema.SessionBootstrapRequestSchema>
export type UserProfile = z.infer<typeof Schema.UserProfileSchema>
export type SessionBootstrapResponse = z.infer<typeof Schema.SessionBootstrapResponseSchema>
export type MeResponse = z.infer<typeof Schema.MeResponseSchema>
export type UpdatePreferencesRequest = z.input<typeof Schema.UpdatePreferencesRequestSchema>
export type UpdatePreferencesResponse = z.infer<typeof Schema.UpdatePreferencesResponseSchema>
export type LessonProgressItem = z.infer<typeof Schema.LessonProgressItemSchema>
export type JlptMasterySummary = z.infer<typeof Schema.JlptMasterySummarySchema>
export type GetProgressResponse = z.infer<typeof Schema.GetProgressResponseSchema>
export type UpsertProgressRequest = z.input<typeof Schema.UpsertProgressRequestSchema>
export type UpsertProgressResponse = z.infer<typeof Schema.UpsertProgressResponseSchema>
export type QuotaResponse = z.infer<typeof Schema.QuotaResponseSchema>
