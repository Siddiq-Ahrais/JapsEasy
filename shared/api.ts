// Type-only REST contract. No runtime imports into the client.
import type { z } from 'zod'
import type * as Schema from '../server/schemas/api'

export type { ApiSuccess, JlptLevel, ActiveMvpJlpt, ByokProvider, LangUi, Register } from '../server/schemas/api'
export type ApiError = z.infer<typeof Schema.ApiErrorSchema>
export type HealthResponse = z.infer<typeof Schema.HealthResponseSchema>
export type SessionBootstrapRequest = z.input<typeof Schema.SessionBootstrapRequestSchema>
export type UserProfile = z.infer<typeof Schema.UserProfileSchema>
export type AuthConfigResponse = z.infer<typeof Schema.AuthConfigResponseSchema>
export type AuthRegisterRequest = z.input<typeof Schema.AuthRegisterRequestSchema>
export type AuthLoginRequest = z.input<typeof Schema.AuthLoginRequestSchema>
export type AuthSessionResponse = z.infer<typeof Schema.AuthSessionResponseSchema>
export type AuthLogoutResponse = z.infer<typeof Schema.AuthLogoutResponseSchema>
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
export type SttResponse = z.infer<typeof Schema.SttResponseSchema>
export type ChatStartRequest = z.input<typeof Schema.ChatStartRequestSchema>
export type ChatStartResponse = z.infer<typeof Schema.ChatStartResponseSchema>
export type ChatTurnRequest = z.input<typeof Schema.ChatTurnRequestSchema>
export type ChatTurnResponse = z.infer<typeof Schema.ChatTurnResponseSchema>
export type ParsedAssistantTurn = z.infer<typeof Schema.ParsedAssistantTurnSchema>
export type SrsItem = z.infer<typeof Schema.SrsItemSchema>
export type GetSrsDueResponse = z.infer<typeof Schema.GetSrsDueResponseSchema>
export type SrsItemCreateInput = z.input<typeof Schema.SrsItemCreateInputSchema>
export type SaveSrsItemsRequest = z.input<typeof Schema.SaveSrsItemsRequestSchema>
export type SaveSrsItemsResponse = z.infer<typeof Schema.SaveSrsItemsResponseSchema>
export type SrsReviewEntry = z.infer<typeof Schema.SrsReviewEntrySchema>
export type SubmitSrsReviewRequest = z.input<typeof Schema.SubmitSrsReviewRequestSchema>
export type SubmitSrsReviewResponse = z.infer<typeof Schema.SubmitSrsReviewResponseSchema>
export type GetSrsDueRequest = z.input<typeof Schema.GetSrsDueRequestSchema>
export type GetSrsItemsRequest = z.input<typeof Schema.GetSrsItemsRequestSchema>
export type GetSrsItemsResponse = z.infer<typeof Schema.GetSrsItemsResponseSchema>
export type DeleteSrsItemRequest = z.input<typeof Schema.DeleteSrsItemRequestSchema>
export type DeleteSrsItemResponse = z.infer<typeof Schema.DeleteSrsItemResponseSchema>
